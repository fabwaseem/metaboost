import { NextResponse } from "next/server";
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import paypalClient from "@/lib/paypalClient";

export async function POST(req: Request) {
  try {
    const { amount, credits } = await req.json();

    const request = new checkoutNodeJssdk.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: amount.toFixed(2),
          },
          description: `${credits} credits`,
        },
      ],
    });

    const response = await paypalClient.execute(request);

    return NextResponse.json({ orderId: response.result.id });
  } catch (error) {
    console.error("Error creating PayPal order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 },
    );
  }
}
