"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
} from "@/config/api";
import { calculateCreditPrice } from "@/lib/utils";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import PayPalButton from "@/components/PayPalButton";

type CreditPackage = {
  credits: number;
  price: number;
};

type SelectedPackage = CreditPackage | null;

interface BankDetailsProps {
  bankName: string;
  accountNumber: string;
  iban: string;
  whatsappNumber: string;
}
const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <Button onClick={handleCopy} variant="outline" size="sm" className="ml-2">
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
};
const BankDetails: React.FC<BankDetailsProps> = ({
  bankName,
  accountNumber,
  iban,
  whatsappNumber,
}) => (
  <div className="mt-4 rounded-lg bg-muted p-4">
    <h3 className="mb-2 font-semibold">Bank Details</h3>
    <div className="mb-2 flex items-center justify-between">
      <p>Bank Name: {bankName}</p>
      <CopyButton text={bankName} />
    </div>
    <div className="mb-2 flex items-center justify-between">
      <p>Account Number: {accountNumber}</p>
      <CopyButton text={accountNumber} />
    </div>
    <div className="mb-2 flex items-center justify-between">
      <p>IBAN Code: {iban}</p>
      <CopyButton text={iban} />
    </div>
    <div className="mt-2 flex items-center justify-between">
      <p>WhatsApp: {whatsappNumber}</p>
      <CopyButton text={whatsappNumber} />
    </div>
    <p className="mt-2">
      After payment, please send a screenshot to our WhatsApp.
    </p>
  </div>
);

interface CreditPackageProps {
  credits: number;
  onSelect: (credits: number, price: number) => void;
}

const CreditPackage: React.FC<CreditPackageProps> = ({ credits, onSelect }) => {
  const price = calculateCreditPrice(credits);
  return (
    <Card className="flex w-full flex-col">
      <CardHeader>
        <CardTitle>{credits.toLocaleString()} Credits</CardTitle>
        <CardDescription>
          Our Key: {CREDITS_PER_FILE_WITH_OUR_API} credits per file <br />
          Your Key: {CREDITS_PER_FILE_WITH_USER_API} credits per file
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">${price}</p>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button
          onClick={() => onSelect(credits, price)}
          size={"lg"}
          className="w-full"
        >
          Continue
        </Button>
      </CardFooter>
    </Card>
  );
};

const BuyCreditsPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<SelectedPackage>(null);
  const [customCredits, setCustomCredits] = useState<string>("");

  const handlePackageSelect = (credits: number, price: number): void => {
    setSelectedPackage({ credits, price: 10 });
  };

  const handleCustomCredits = (): void => {
    const credits = parseInt(customCredits);
    if (credits > 0) {
      const price = calculateCreditPrice(credits);
      setSelectedPackage({ credits, price });
    }
  };

  const bankDetails: BankDetailsProps = {
    bankName: "Habib Bank Limited",
    accountNumber: "25747000060599",
    iban: "PK96HABB0025747000060599",
    whatsappNumber: "+923019222435",
  };

  return (
    // <PayPalScriptProvider
    //   options={{
    //     clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
    //     components: "buttons",
    //     currency: "USD",
    //     intent: "capture",
    //   }}
    // >
      <div className="container mx-auto px-4">
        <h1 className="mb-4 text-5xl font-semibold">Buy Credits</h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Running out of credits? Buy more now to keep generating.
        </p>

        {!selectedPackage ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <CreditPackage credits={1000} onSelect={handlePackageSelect} />
            <CreditPackage credits={5000} onSelect={handlePackageSelect} />
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Custom Credits</CardTitle>
                <CardDescription>
                  Our Key: {CREDITS_PER_FILE_WITH_OUR_API} credits per file{" "}
                  <br />
                  Your Key: {CREDITS_PER_FILE_WITH_USER_API} credits per file
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="number"
                  placeholder="Enter number of credits"
                  value={customCredits}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setCustomCredits(e.target.value)
                  }
                />
              </CardContent>
              <CardFooter className="mt-auto">
                <Button
                  onClick={handleCustomCredits}
                  className="w-full"
                  size={"lg"}
                >
                  Continue
                </Button>
              </CardFooter>
            </Card>
          </div>
        ) : (
          <div>
            <h2 className="mb-4 text-2xl font-semibold">
              Selected Package: {selectedPackage.credits.toLocaleString()}{" "}
              Credits for ${selectedPackage.price}
            </h2>
            <BankDetails {...bankDetails} />
            <Button
              onClick={() => setSelectedPackage(null)}
              className="ml-auto mt-4 block"
              size={"lg"}
              variant={"destructive"}
            >
              Choose Different Package
            </Button>
          </div>
        )}
      </div>
      // <PayPalButton
      //   amount={1}
      //   credits={1}
      //   userId={"12"}
      //   onSuccess={() => console.log("Payment successful!")}
      // />
    // </PayPalScriptProvider>
  );
};

export default BuyCreditsPage;
