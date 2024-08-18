// components/PayPalButton.tsx

import { useMemo, useCallback } from "react";
import { PayPalButtons } from "@paypal/react-paypal-js";

interface PayPalButtonProps {
  amount: number;
  credits: number;
  userId: string;
  onSuccess: () => void;
}

export default function PayPalButton({
  amount,
  credits,
  userId,
  onSuccess,
}: PayPalButtonProps) {
  const createOrder = useCallback(async () => {
    try {
      const response = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount, credits }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const order = await response.json();
      console.log("Order created:", order);
      return order.orderId;
    } catch (error) {
      console.error("Error creating PayPal order:", error);
      throw error;
    }
  }, [amount, credits]);

  const onApprove = useCallback(
    async (data: any, actions: any) => {
      try {
        console.log("Payment approved:", data);
        const response = await fetch("/api/paypal/capture-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ orderId: data.orderID, userId, credits }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Capture result:", result);
        if (result.success) {
          onSuccess();
        } else {
          throw new Error("Failed to capture payment");
        }
      } catch (error) {
        console.error("Error capturing PayPal order:", error);
        throw error;
      }
    },
    [userId, credits, onSuccess],
  );

  const onError = (err: any) => {
    console.error("PayPal Buttons error:", err);
  };

  return useMemo(
    () => (
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={createOrder}
        onApprove={onApprove}
        onError={onError}
      />
    ),
    [createOrder, onApprove],
  );
}
