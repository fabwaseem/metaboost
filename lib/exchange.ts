"use server";

import {
  EXCHANGE_RATE_API_KEY,
  EXCHANGE_RATE_API_BASE,
} from "@/config/exchange";
import prisma from "@/lib/prisma";

export async function getPKRtoUSDRate(): Promise<number> {
  try {
    // Get the settings record (create if doesn't exist)
    let settings = await prisma.settings.findFirst();
    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          pkrToUsdRate: 0.0036,
          rateUpdatedAt: new Date(0), // Set to past date to force update
        },
      });
    }

    const now = new Date();
    const rateAge = now.getTime() - settings.rateUpdatedAt.getTime();
    const oneDay = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    // If rate is less than 24 hours old, use it
    if (rateAge < oneDay) {
      console.log("Using cached rate:", settings.pkrToUsdRate);
      return settings.pkrToUsdRate;
    }

    console.log("Fetching new rate...");
    // If rate is older than 24 hours, fetch new rate
    const response = await fetch(
      `${EXCHANGE_RATE_API_BASE}/${EXCHANGE_RATE_API_KEY}/latest/PKR`,
    );

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    if (!data.conversion_rates?.USD) {
      throw new Error("Invalid API response format");
    }

    const newRate = data.conversion_rates.USD;
    console.log("New rate fetched:", newRate);

    // Update the rate in database
    const updatedSettings = await prisma.settings.update({
      where: { id: settings.id },
      data: {
        pkrToUsdRate: newRate,
        rateUpdatedAt: now,
      },
    });

    console.log("Rate updated in database:", updatedSettings.pkrToUsdRate);
    return updatedSettings.pkrToUsdRate;
  } catch (error) {
    console.error("Error fetching/updating exchange rate:", error);
    // Get the latest rate from database as fallback
    const settings = await prisma.settings.findFirst();
    return settings?.pkrToUsdRate ?? 0.0036; // Use default rate if no settings exist
  }
}
