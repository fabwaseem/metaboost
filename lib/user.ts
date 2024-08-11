import { LOGIN_REWARD } from "@/config/user";
import prisma from "@/lib/prisma";

export async function awardFreeCreditsToUser(
  userId: string,
  freeCreditsAmount: number = LOGIN_REWARD,
) {
  try {
    // Check if the user already has a Credits record
    const existingCredits = await prisma.credits.findUnique({
      where: { userId },
    });

    if (!existingCredits) {
      // If no Credits record exists, create one with the free credits
      await prisma.credits.create({
        data: {
          userId,
          balance: freeCreditsAmount,
        },
      });

      // Create a CreditTransaction record for the free credits
      await prisma.creditTransaction.create({
        data: {
          userId,
          amount: freeCreditsAmount,
          type: "REWARD", // or create a new type like "FREE_CREDIT" if needed
        },
      });

      console.log(`Added ${freeCreditsAmount} free credits to user ${userId}`);
    } else {
      console.log(`User ${userId} already has a Credits record`);
    }
  } catch (error) {
    console.error("Error adding free credits:", error);
  }
}
