package handler

import (
	"net/http"
	"sync"

	"github.com/gin-gonic/gin"
)

var (
	subsMu sync.Mutex
	subs   = map[chan struct{}]struct{}{}
)

func subscribe() chan struct{} {
	ch := make(chan struct{}, 1)
	subsMu.Lock()
	subs[ch] = struct{}{}
	subsMu.Unlock()
	return ch
}

func unsubscribe(ch chan struct{}) {
	subsMu.Lock()
	if _, ok := subs[ch]; ok {
		delete(subs, ch)
		close(ch)
	}
	subsMu.Unlock()
}

func broadcastProductCreated() {
	subsMu.Lock()
	for ch := range subs {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
	subsMu.Unlock()
}

// streamProducts отдает Server-Sent Events при добавлении товаров
func (h *Handler) streamProducts(ctx *gin.Context) {
	w := ctx.Writer
	// Проверим, что умеем Flush
	flusher, ok := w.(http.Flusher)
	if !ok {
		ctx.Status(http.StatusInternalServerError)
		return
	}
	// Заголовки SSE
	w.Header().Set("Content-Type", "text/event-stream")
	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("Connection", "keep-alive")
	w.Header().Set("X-Accel-Buffering", "no")

	ch := subscribe()
	defer unsubscribe(ch)

	// Начальный ping, чтобы установить соединение
	_, _ = w.Write([]byte(": connected\n\n"))
	flusher.Flush()

	notify := ctx.Request.Context().Done()
	for {
		select {
		case <-notify:
			return
		case <-ch:
			_, _ = w.Write([]byte("event: product_created\n"))
			_, _ = w.Write([]byte("data: {}\n\n"))
			flusher.Flush()
		}
	}
}
