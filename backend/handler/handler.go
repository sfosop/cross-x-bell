package handler

import (
	"github.com/gin-gonic/gin"
	"github.com/sfosop/dark_market/backend/repo"
)

// Handler holds repositories
type Handler struct {
	UserRepo    *repo.UserRepo
	ProductRepo *repo.ProductRepo
}

// New constructs handler with dependencies
func New(userRepo *repo.UserRepo, productRepo *repo.ProductRepo) *Handler {
	return &Handler{UserRepo: userRepo, ProductRepo: productRepo}
}

func (h *Handler) InitRoutes() *gin.Engine {
	router := gin.New()
	router.Use(gin.Logger())

	router.Static("/static", "./static")
	// Фавикон по корню, чтобы браузеры автоматически находили /favicon.ico
	router.StaticFile("/favicon.ico", "./static/favicon.ico")

	// Serve HTML templates
	router.LoadHTMLGlob("templates/*")

	router.GET("/", h.mainPage)
	router.GET("/shop", h.shopPage)
	router.GET("/about", h.aboutPage)
	router.GET("/contact", h.contactPage)
	// admin
	router.GET("/admin", h.adminPage)

	// user pages
	router.GET("/profile", h.profilePage)
	router.GET("/cart", h.ordersPage)
	router.POST("/logout", h.logout)

	auth := router.Group("/auth")
	{
		auth.GET("/sign-up", h.signUpPage)
		auth.GET("/sign-in", h.signInPage)
		auth.POST("/sign-in", h.signIn)
		auth.POST("/sign-up", h.signUp)

	}

	// API (минимальный пример для товаров)
	api := router.Group("/api")
	{
		api.GET("/products", h.listProducts)
		api.GET("/products/stream", h.streamProducts)
	}

	// admin API
	router.POST("/admin/products", h.createProduct)

	return router
}
