import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import paypalClient from "@/lib/paypalClient";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    // const { orderId, userId, credits } = await req.json();

    // const request = new checkoutNodeJssdk.orders.OrdersCaptureRequest(orderId);
    // const response = await paypalClient.execute(request);

    // if (response.result.status === "COMPLETED") {
    //   const amount = parseFloat(
    //     response.result.purchase_units[0].payments.captures[0].amount.value,
    //   );

    //   // Update user's credits and create a payment record
    //   await prisma.user.update({
    //     where: { id: userId },
    //     data: {
    //       credits: { increment: credits },
    //       payments: {
    //         create: {
    //           amount,
    //           creditsBought: credits,
    //           paypalOrderId: orderId,
    //         },
    //       },
    //     },
    //   });

      return NextResponse.json({ success: true });
    // } else {
    //   return NextResponse.json(
    //     { error: "Payment not completed" },
    //     { status: 400 },
    //   );
    // }
  } catch (error) {
    console.error("Error capturing PayPal order:", error);
    return NextResponse.json(
      { error: "Failed to capture order" },
      { status: 500 },
    );
  }
}
