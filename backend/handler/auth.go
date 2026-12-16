package handler

import (
	"errors"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgconn"
	"github.com/sfosop/dark_market/backend/auth"
	"github.com/sfosop/dark_market/backend/models"
)

func (h *Handler) mainPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "index.html", gin.H{"Username": getUsername(ctx)})
}

func (h *Handler) shopPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "shop.html", gin.H{"Username": getUsername(ctx)})
}

func (h *Handler) aboutPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "about.html", gin.H{"Username": getUsername(ctx)})
}

func (h *Handler) contactPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "contact.html", gin.H{"Username": getUsername(ctx)})
}

func (h *Handler) profilePage(ctx *gin.Context) {
	username := getUsername(ctx)
	if username == "" {
		ctx.Redirect(http.StatusFound, "/auth/sign-in")
		return
	}
	ctx.HTML(http.StatusOK, "profile.html", gin.H{"Username": username})
}

func (h *Handler) ordersPage(ctx *gin.Context) {
	username := getUsername(ctx)
	if username == "" {
		ctx.Redirect(http.StatusFound, "/auth/sign-in")
		return
	}
	ctx.HTML(http.StatusOK, "orders.html", gin.H{"Username": username})
}

func (h *Handler) logout(ctx *gin.Context) {
	// Сбрасываем cookie username (MaxAge -1)
	ctx.SetCookie("username", "", -1, "/", "", false, true)
	ctx.Status(http.StatusOK)
}

func (h *Handler) signUp(ctx *gin.Context) {
	var req models.RegisterRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Неверные данные: " + err.Error()})
		return
	}

	hash, err := auth.HashPassword(req.Password)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Ошибка шифрования"})
		return
	}
	// Используем контекст запроса (отменяется если клиент ушёл)
	rqCtx := ctx.Request.Context()
	id, err := h.UserRepo.Create(rqCtx, req.Email, req.Username, hash)
	if err != nil {
		log.Printf("signUp create error: %v", err)
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) {
			switch pgErr.Code {
			case "23505": // unique_violation
				ctx.JSON(http.StatusConflict, gin.H{"error": "Пользователь с таким email уже существует"})
				return
			case "42P01": // undefined_table
				ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Таблицы БД не созданы. Примените миграции."})
				return
			case "42501": // insufficient_privilege
				ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Недостаточно прав на таблицу users. Проверьте права роли БД."})
				return
			case "23502": // not_null_violation
				ctx.JSON(http.StatusBadRequest, gin.H{"error": "Отсутствуют обязательные поля"})
				return
			default:
				ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Ошибка БД: " + pgErr.Message})
				return
			}
		}
		// Фолбэк: распознаём дубликат по тексту ошибки от драйвера
		if strings.Contains(strings.ToLower(err.Error()), "duplicate key") ||
			strings.Contains(strings.ToLower(err.Error()), "unique") {
			ctx.JSON(http.StatusConflict, gin.H{"error": "Пользователь с таким email уже существует"})
			return
		}
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось создать пользователя"})
		return
	}
	ctx.JSON(http.StatusCreated, gin.H{
		"message": "Посвящение успешно завершено! Добро пожаловать в Тёмное Братство.",
		"user_id": id,
	})
}

func (h *Handler) signIn(ctx *gin.Context) {
	var req struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Неверные данные"})
		return
	}
	// Бэкдор для администратора по заданным данным
	adminEmail := os.Getenv("admin_login")
	adminPassword := os.Getenv("admin_password")
	if req.Email == adminEmail && req.Password == adminPassword {
		// Ставим cookie для админа и имени
		ctx.SetCookie("username", "Admin", 7*24*3600, "/", "", false, true)
		ctx.SetCookie("is_admin", "true", 7*24*3600, "/", "", false, true)
		ctx.JSON(http.StatusOK, gin.H{"message": "Вход выполнен (администратор)", "email": req.Email, "username": "Admin", "is_admin": true})
		return
	}
	u, err := h.UserRepo.GetByEmail(ctx.Request.Context(), req.Email)
	if err != nil {
		ctx.JSON(http.StatusUnauthorized, gin.H{"error": "Неверный логин или пароль"})
		return
	}
	if err := auth.CheckPassword(u.PasswordHash, req.Password); err != nil {
		ctx.JSON(http.StatusUnauthorized, gin.H{"error": "Неверный логин или пароль"})
		return
	}

	ctx.SetCookie("username", u.Username, 7*24*3600, "/", "", false, true)
	// Помечаем админские права если аккаунт совпадает (на будущее)
	if env := os.Getenv("admin_login"); strings.EqualFold(u.Email, env) {
		ctx.SetCookie("is_admin", "true", 7*24*3600, "/", "", false, true)
	} else {
		// на всякий случай сброс
		ctx.SetCookie("is_admin", "", -1, "/", "", false, true)
	}
	ctx.JSON(http.StatusOK, gin.H{"message": "Вход выполнен", "user_id": u.ID, "email": u.Email, "username": u.Username})
}

func (h *Handler) signUpPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "sign-up.html", gin.H{"Username": getUsername(ctx)})
}

func (h *Handler) signInPage(ctx *gin.Context) {
	ctx.HTML(http.StatusOK, "sign-in.html", gin.H{"Username": getUsername(ctx)})
}

// getUsername достаёт имя пользователя из cookie (если есть)
func getUsername(ctx *gin.Context) string {
	if v, err := ctx.Cookie("username"); err == nil {
		return v
	}
	return ""
}

// isAdmin проверяет признак администратора по cookie
func isAdmin(ctx *gin.Context) bool {
	if v, err := ctx.Cookie("is_admin"); err == nil {
		return v == "true"
	}
	return false
}
