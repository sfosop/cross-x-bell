package repo

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/sfosop/dark_market/backend/domain"
)

// UserRepo предоставляет доступ к данным пользователей в базе данных.
type UserRepo struct{ pool *pgxpool.Pool }

// NewUserRepo создаёт новый экземпляр UserRepo с переданным пулом соединений.
func NewUserRepo(pool *pgxpool.Pool) *UserRepo { return &UserRepo{pool: pool} }

// Create сохраняет нового пользователя в базе данных и возвращает его ID.
func (r *UserRepo) Create(ctx context.Context, email, username, passwordHash string) (string, error) {
	var id string
	err := r.pool.QueryRow(ctx,
		`INSERT INTO users(email, username, password_hash) VALUES ($1,$2,$3) RETURNING id`,
		email, username, passwordHash,
	).Scan(&id)
	return id, err
}

// GetByEmail ищет пользователя по адресу электронной почты.
// Возвращает nil и ошибку, если пользователь не найден.
func (r *UserRepo) GetByEmail(ctx context.Context, email string) (*domain.User, error) {
	var u domain.User
	var createdAt time.Time
	err := r.pool.QueryRow(ctx,
		`SELECT id, email, username, password_hash, created_at FROM users WHERE email=$1`,
		email,
	).Scan(&u.ID, &u.Email, &u.Username, &u.PasswordHash, &createdAt)
	if err != nil {
		return nil, err
	}
	u.CreatedAt = createdAt
	return &u, nil
}
