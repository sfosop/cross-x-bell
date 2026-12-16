package storage

import (
	"context"
	"errors"
	"fmt"
	"os"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/sirupsen/logrus"
)

// NewPostgresPool initializes a pgx pool using DB_DSN from env.
func NewPostgresPool(ctx context.Context) (*pgxpool.Pool, error) {
	dsn := os.Getenv("DB_DSN")
	if dsn == "" {
		logrus.Info("DB_DSN not set, assembling from components")
		host := os.Getenv("DB_HOST")
		port := os.Getenv("DB_PORT")
		user := os.Getenv("DB_USER")
		pass := os.Getenv("DB_PASS")
		name := os.Getenv("DB_NAME")
		if host == "" || port == "" || user == "" || pass == "" || name == "" {
			logrus.WithFields(logrus.Fields{
				"host": host,
				"port": port,
				"user": user,
				"db":   name,
			}).Error("database env variables missing (password hidden)")
			return nil, errors.New("database configuration is missing: set DB_DSN or DB_HOST/DB_PORT/DB_USER/DB_PASS/DB_NAME")
		}
		dsn = fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=disable", user, pass, host, port, name)
	}
	logrus.Info("try to create pool")
	cfg, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		return nil, err
	}
	cfg.MaxConns = 8
	cfg.MaxConnLifetime = time.Hour

	pool, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		return nil, err
	}
	logrus.Info("try to ping pool")
	if err := pool.Ping(ctx); err != nil {
		pool.Close()
		return nil, err
	}
	logrus.Info("ping is good")
	return pool, nil
}
