package repo

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/sfosop/dark_market/backend/domain"
)

type ProductRepo struct{ pool *pgxpool.Pool }

func NewProductRepo(pool *pgxpool.Pool) *ProductRepo { return &ProductRepo{pool: pool} }

func (r *ProductRepo) Create(ctx context.Context, title string, priceCents int, imageURL, description string) (string, error) {
	var id string
	err := r.pool.QueryRow(ctx,
		`INSERT INTO products(title, price_cents, image_url, description) VALUES ($1,$2,$3,$4) RETURNING id`,
		title, priceCents, imageURL, description,
	).Scan(&id)
	return id, err
}

func (r *ProductRepo) List(ctx context.Context, limit, offset int) ([]domain.Product, error) {
	rows, err := r.pool.Query(ctx,
		`SELECT id, title, price_cents, image_url, description, created_at FROM products ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
		limit, offset,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var items []domain.Product
	for rows.Next() {
		var p domain.Product
		var createdAt time.Time
		if err := rows.Scan(&p.ID, &p.Title, &p.PriceCents, &p.ImageURL, &p.Description, &createdAt); err != nil {
			return nil, err
		}
		p.CreatedAt = createdAt
		items = append(items, p)
	}
	return items, rows.Err()
}
