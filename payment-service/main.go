package main

import (
	"fmt"
	"net/http"
	"os"
	"github.com/gin-gonic/gin"
)

type PaymentRequest struct {
	OrderID string  `json:"order_id" binding:"required"`
	Amount  float64 `json:"amount" binding:"required"`
}

func main() {
	r := gin.Default()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8082"
	}

	r.POST("/api/pay", func(c *gin.Context) {
		var req PaymentRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// Mock payment logic
		// We use in-memory state: just returning success structure.
		successMsg := fmt.Sprintf("Payment of %.2f for order %s processed successfully.", req.Amount, req.OrderID)

		c.JSON(http.StatusOK, gin.H{
			"status":  "success",
			"message": successMsg,
			"transaction_id": "tx_" + req.OrderID + "_12345",
		})
	})

	r.Run(":" + port)
}
