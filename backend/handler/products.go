package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func (h *Handler) listProducts(ctx *gin.Context) {
	limit, _ := strconv.Atoi(ctx.DefaultQuery("limit", "12"))
	offset, _ := strconv.Atoi(ctx.DefaultQuery("offset", "0"))
	items, err := h.ProductRepo.List(ctx, limit, offset)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "db error"})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"items": items})
}
