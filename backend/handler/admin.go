package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// adminPage рендерит панель администратора
func (h *Handler) adminPage(ctx *gin.Context) {
	if !isAdmin(ctx) {
		ctx.AbortWithStatus(http.StatusForbidden)
		return
	}
	ctx.HTML(http.StatusOK, "admin.html", gin.H{"Username": getUsername(ctx)})
}

// createProduct создаёт товар (для администратора)
func (h *Handler) createProduct(ctx *gin.Context) {
	if !isAdmin(ctx) {
		ctx.AbortWithStatus(http.StatusForbidden)
		return
	}
	var req struct {
		Title       string `json:"title"`
		PriceCents  int    `json:"price_cents"`
		ImageURL    string `json:"image_url"`
		Description string `json:"description"`
	}
	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Неверные данные"})
		return
	}
	if req.Title == "" || req.PriceCents <= 0 {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Название и положительная цена обязательны"})
		return
	}
	id, err := h.ProductRepo.Create(ctx.Request.Context(), req.Title, req.PriceCents, req.ImageURL, req.Description)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Ошибка БД при создании товара"})
		return
	}
	// Оповещаем подписчиков, что появился новый товар
	broadcastProductCreated()
	ctx.JSON(http.StatusCreated, gin.H{"id": id})
}
