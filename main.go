package main

import (
	"context"
	"log"
	"os"

	"github.com/joho/godotenv"
	"github.com/sfosop/dark_market/backend/handler"
	"github.com/sfosop/dark_market/backend/repo"
	"github.com/sfosop/dark_market/backend/server"
	"github.com/sfosop/dark_market/backend/storage"
)

func main() {
	// Локальная загрузка .env
	if err := godotenv.Load(); err != nil {
		log.Println(".env не найден или не загружен (это ок, если переменные передаются через окружение/compose)")
	}
	// Init DB pool
	ctx := context.Background()
	pool, err := storage.NewPostgresPool(ctx)
	if err != nil {
		log.Fatalf("db connection error: %v", err)
	}
	defer pool.Close()

	// Repos
	userRepo := repo.NewUserRepo(pool)
	productRepo := repo.NewProductRepo(pool)

	// Handlers with deps
	handlers := handler.New(userRepo, productRepo)
	srv := new(server.Server)

	port := os.Getenv("port")

	if err := srv.Run(port, handlers.InitRoutes()); err != nil {
		log.Fatalf("error occured while running http server %s", err)
	}
}
