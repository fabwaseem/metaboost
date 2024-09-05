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
  CREDIT_VALUE,
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
} from "@/config/api";
import {
  calculateCreditPrice,
  calculateCreditsFromPrice,
  cn,
} from "@/lib/utils";
import toast from "react-hot-toast";
import {
  ArrowUpRight,
  CheckCheck,
  Copy,
  CopyCheck,
  InfoIcon,
  Phone,
} from "lucide-react";
import Link from "next/link";
import PayPalButton from "@/components/PayPalButton";
import { Paypal } from "@/components/icons";
import { Switch } from "@/components/ui/switch";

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
      {copied ? <CopyCheck size={16} /> : <Copy size={16} />}
    </Button>
  );
};

const BankDetails: React.FC<BankDetailsProps> = ({
  bankName,
  accountNumber,
  iban,
  whatsappNumber,
}) => (
  <div className="mx-auto mt-4 max-w-2xl rounded-lg bg-muted p-6 shadow-md">
    <h2 className="mb-4 text-2xl font-bold text-primary">Payment Details</h2>

    <div className="mb-6">
      <h3 className="mb-3 text-lg font-semibold">Bank Transfer</h3>
      <div className="space-y-2">
        {[
          { label: "Bank Name", value: bankName },
          { label: "Account Title", value: "Muhammad" },
          { label: "Account Number", value: accountNumber },
          { label: "IBAN Code", value: iban },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="font-medium">{label}:</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">{value}</span>
              <CopyButton text={value} />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mb-6">
      <h3 className="mb-3 text-lg font-semibold">JazzCash</h3>
      <div className="space-y-2">
        {[
          {
            label: "Name",
            value: "Waseem Anjum",
          },
          {
            label: "Number",
            value: "03019222435",
          },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="font-medium">{label}:</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">{value}</span>
              <CopyButton text={value} />
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* <div className="mb-6">
      <h3 className="mb-3 text-lg font-semibold">Cryptocurrency</h3>
      <div className="space-y-2">
        {[
          {
            label: "Wallet Address",
            value: "0x90008a64e57438ad8ae3c8bee9cfeb70b8eee74d",
          },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="font-medium">{label}:</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">{value}</span>
              <CopyButton text={value} />
            </div>
          </div>
        ))}
      </div>
    </div> */}

    <div className="rounded-md bg-blue-50 p-4">
      <div className="flex">
        <div className="flex-shrink-0">
          <InfoIcon className="h-5 w-5 text-blue-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-blue-800">
            Payment Confirmation
          </h3>
          <div className="mt-2 flex items-center text-sm text-blue-700">
            <p>After payment, please send a screenshot to our WhatsApp: </p>
            <Link
              href={"https://wa.link/m5rrem"}
              target="_blank"
              className="flex items-center font-bold"
            >
              {whatsappNumber} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
);

interface CreditPackageProps {
  credits: number;
  onSelect: (credits: number, price: number) => void;
  section: "our" | "own";
  description: string;
}

const CreditPackage: React.FC<CreditPackageProps> = ({
  credits,
  onSelect,
  section,
  description,
}) => {
  const { price, discount } = calculateCreditPrice(credits);
  const value = Math.floor(
    credits /
      (section === "our"
        ? CREDITS_PER_FILE_WITH_OUR_API
        : CREDITS_PER_FILE_WITH_USER_API),
  );
  return (
    <Card className="flex w-full flex-col rounded-3xl lg:h-[600px]">
      <CardHeader>
        <CardTitle>{credits.toLocaleString()} Credits</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mt-5 text-5xl font-semibold">
          ${price}
          {discount > 0 && (
            <span className="ml-2 text-2xl text-gray-500 line-through">
              ${price + discount}
            </span>
          )}
        </p>
        <div className="mt-9 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">~{value} images</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">
            {section === "our"
              ? "Don't Need a API Key"
              : "Your OpenAI/Gemini API Key"}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">
            {section === "our"
              ? "Fast Processing"
              : "Speed Depends on your API"}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">AI Vision Included</span>
        </div>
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

interface CustomPackageProps {
  onSelect: (credits: number, price: number) => void;
  section: "our" | "own";
}

const CustomPackage: React.FC<CustomPackageProps> = ({ onSelect, section }) => {
  const [inputValue, setInputValue] = useState("");
  const [data, setData] = useState({ price: 0, discount: 0 });
  const [value, setValue] = useState(0);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setInputValue(value);
      setData(calculateCreditPrice(Number(value)));
      setValue(
        Math.floor(
          Number(value) /
            (section === "our"
              ? CREDITS_PER_FILE_WITH_OUR_API
              : CREDITS_PER_FILE_WITH_USER_API),
        ),
      );
    }
  };

  const handleSubmit = () => {
    const numberValue = Number(inputValue);
    if (numberValue < 20000) {
      toast.error("Minimum amount is 20000 credits");
      return;
    }
    if (numberValue <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    onSelect(numberValue, data.price);
  };

  return (
    <Card className="flex w-full flex-col rounded-3xl lg:h-[600px]">
      <CardHeader>
        <CardTitle>Custom Package</CardTitle>
        <CardDescription>Choose your own amount</CardDescription>
      </CardHeader>
      <CardContent>
        <Input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder={"Enter credits amount (min 20000)"}
        />
        <div className="mt-4">
          <p>
            Estimated price: ${calculateCreditPrice(Number(inputValue)).price}
          </p>
          <p>
            {data.discount > 0 && (
              <span className="text-sm text-gray-500 line-through">
                Discount: ${data.price + data.discount}
              </span>
            )}
          </p>
        </div>
        <div className="mt-9 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">~{value} images</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">Customizable amount</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CheckCheck size={18} className="text-green-500" />
          <span className="block text-lg">
            {section === "our"
              ? "Don't Need an API Key"
              : "Your OpenAI/Gemini API Key"}
          </span>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button onClick={handleSubmit} size="lg" className="w-full">
          Continue
        </Button>
      </CardFooter>
    </Card>
  );
};

const BuyCreditsPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<SelectedPackage>(null);
  const [section, setSection] = useState<"our" | "own">("our");
  const [paymentMethod, setPaymentMethod] = useState<"paypal" | "bank" | null>(
    null,
  );

  const handlePackageSelect = (credits: number, price: number): void => {
    setSelectedPackage({ credits, price });
  };

  const bankDetails: BankDetailsProps = {
    bankName: "Habib Bank Limited",
    accountNumber: "25747000060599",
    iban: "PK96HABB0025747000060599",
    whatsappNumber: "+923019222435",
  };

  return (
    <div className="container mx-auto px-4">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="mb-4 text-5xl font-semibold">Buy Credits</h1>
        {!selectedPackage && (
          <div
            className="relative h-14 cursor-pointer grid-cols-2 whitespace-nowrap rounded-full bg-black/10 px-4 text-sm"
            onClick={() => setSection(section === "our" ? "own" : "our")}
          >
            <div className="relative z-10 flex h-full items-center gap-2">
              <div className="flex h-full w-40 items-center justify-center">
                I don&apos;t have API Key
              </div>
              <div className="flex h-full w-40 items-center justify-center">
                I have API Key
              </div>
            </div>
            <div
              className={cn(
                "pointer-events-none absolute top-1/2 h-[calc(100%-8px)] w-[calc(50%+4px)] -translate-y-1/2 rounded-full bg-white",
                section === "our" ? "left-1" : "right-1",
              )}
            ></div>
          </div>
        )}
      </div>

      {!selectedPackage ? (
        <div className="mx-auto mt-20 grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-5">
          <CreditPackage
            credits={10000}
            onSelect={handlePackageSelect}
            section={section}
            description="Starter: Great for beginners."
          />
          {/* <CreditPackage
            credits={50000}
            onSelect={handlePackageSelect}
            section={section}
            description="Pro: Ideal for growing users. More power."
          /> */}
          <CreditPackage
            credits={100000}
            onSelect={handlePackageSelect}
            section={section}
            description="Pro: Best value for high-volume users."
          />
          <CustomPackage onSelect={handlePackageSelect} section={section} />
        </div>
      ) : (
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-2xl font-semibold">
            Selected Package: {selectedPackage.credits.toLocaleString()} Credits
            for ${selectedPackage.price}
          </h2>
          {!paymentMethod ? (
            <div className="mx-auto mt-20 flex min-h-96 flex-col justify-center gap-3">
              <h3 className="mb-5 text-4xl">Select Payment Method</h3>
              <Button
                onClick={() => setPaymentMethod("paypal")}
                size="lg"
                variant={"ghost"}
                className="bg-gray-200"
              >
                <Paypal />
                Pay with PayPal/Card
              </Button>
              <Button onClick={() => setPaymentMethod("bank")} size="lg">
                Direct Bank, JazzCash
              </Button>
            </div>
          ) : paymentMethod === "paypal" ? (
            <div className="mt-10">
              <PayPalButton credits={selectedPackage.credits} />
            </div>
          ) : (
            <BankDetails {...bankDetails} />
          )}
          <Button
            onClick={() => {
              setSelectedPackage(null);
              setPaymentMethod(null);
            }}
            className="ml-auto mt-4 block"
            size={"lg"}
            variant={"destructive"}
          >
            Choose Different Package
          </Button>
        </div>
      )}
    </div>
  );
};

export default BuyCreditsPage;
