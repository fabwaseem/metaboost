"use client";
import { Paypal } from "@/components/common/icons";
import PayPalButton from "@/components/PayPalButton";
import TabSwitch from "@/components/TabSwitch";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
  CREDITS_PER_FILE_WITH_USER_VISION_API,
  CREDITS_PER_FILE_WITH_VISION_API,
  MIN_CREDIT_ALLOWED_TO_PURCHASE,
  paymentDetails,
} from "@/config/api";
import {
  calculateCreditPrice,
  calculateCustomPackageData,
  cn,
} from "@/lib/utils";
import {
  ArrowUpRight,
  CheckCheck,
  Copy,
  CopyCheck,
  InfoIcon,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

type CreditPackage = {
  credits: number;
  price: number;
};

type SelectedPackage = CreditPackage | null;

type CreditPackageProps = {
  credits: number;
  onSelect: (credits: number, price: number) => void;
  section: "our" | "own";
  description: string;
};

type CustomPackageProps = {
  onSelect: (credits: number, price: number) => void;
  section: "our" | "own";
};

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Copied to clipboard");
    } catch (err) {
      console.error("Failed to copy text: ", err);
      toast.error("Failed to copy text");
    }
  };

  return (
    <Button onClick={handleCopy} variant="outline" size="sm" className="ml-2">
      {copied ? <CopyCheck size={16} /> : <Copy size={16} />}
    </Button>
  );
};

const BankDetails = () => (
  <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
    <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
    <div className="relative">
      <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-2xl font-bold text-transparent">
        Payment Details
      </h2>

      <div className="mt-6 space-y-6">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white">JazzCash</h3>
          <div className="space-y-2">
            {[
              {
                label: "Name",
                value: paymentDetails.jazzCash.accountTitle,
              },
              {
                label: "Number",
                value: paymentDetails.jazzCash.number,
              },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3"
              >
                <span className="font-medium text-white/60">{label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white">{value}</span>
                  <CopyButton text={value} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white">Crypto</h3>
          <div className="space-y-2">
            {[
              {
                label: "Binance Id",
                value: paymentDetails.binanceId,
              },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3"
              >
                <span className="font-medium text-white/60">{label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white">{value}</span>
                  <CopyButton text={value} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-[#4355ff]/20 bg-[#4355ff]/10 p-4">
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative flex gap-3">
            <div className="flex-shrink-0">
              <InfoIcon className="h-5 w-5 text-[#4355ff]" />
            </div>
            <div>
              <h3 className="font-medium text-white">Payment Confirmation</h3>
              <div className="mt-1 flex items-center gap-1 text-sm text-white/60">
                <p>After payment, please send a screenshot to our WhatsApp:</p>
                <Link
                  href={"https://wa.link/m5rrem"}
                  target="_blank"
                  className="flex items-center font-bold text-white hover:text-[#4355ff]"
                >
                  {paymentDetails.whatsappNumber}
                  <ArrowUpRight size={16} className="ml-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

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
  const valueWithVision = Math.floor(
    credits /
      (section === "our"
        ? CREDITS_PER_FILE_WITH_VISION_API
        : CREDITS_PER_FILE_WITH_USER_VISION_API),
  );
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#4355ff] to-[#ff3d79] opacity-20 blur transition group-hover:opacity-30" />
      <Card className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-bold text-transparent">
            {credits.toLocaleString()} Credits
          </CardTitle>
          <CardDescription className="text-white/60">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="mt-5 flex items-baseline text-5xl font-bold text-white">
            ${price.toFixed(2)}
            {discount > 0 && (
              <span className="ml-2 text-2xl text-white/60 line-through">
                ${price + discount}
              </span>
            )}
          </p>
          <ul className="mt-9 space-y-4">
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">~{value} images</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">
                ~{valueWithVision} images with Vision API
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">
                {section === "our"
                  ? "Don't Need a API Key"
                  : "Your OpenAI/Gemini API Key"}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">
                {section === "our"
                  ? "Fast Processing"
                  : "Speed Depends on your API"}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">AI Vision</span>
            </li>
          </ul>
        </CardContent>
        <CardFooter className="mt-auto">
          <Button
            onClick={() => onSelect(credits, price)}
            size="lg"
            className="w-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
          >
            Continue
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

const CustomPackage: React.FC<CustomPackageProps> = ({ onSelect, section }) => {
  const [inputValue, setInputValue] = useState("");
  const [data, setData] = useState({
    price: 0,
    discount: 0,
    credits: 0,
    images: 0,
    visionImages: 0,
  });
  const [selectedTab, setSelectedTab] = useState<
    "credits" | "price" | "images"
  >("credits");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setInputValue(value);
      const data = calculateCustomPackageData(
        Number(value),
        selectedTab,
        section === "our",
      );
      console.log(data);
      setData(data);
    }
  };

  const handleSubmit = () => {
    // min check for all tabs
    const numberValue = Number(inputValue);
    if (numberValue <= 0) {
      return toast.error("Please enter a valid amount");
    }

    if (selectedTab === "credits") {
      if (numberValue < MIN_CREDIT_ALLOWED_TO_PURCHASE) {
        return toast.error(
          `Minimum credits allowed to purchase is ${MIN_CREDIT_ALLOWED_TO_PURCHASE}`,
        );
      }
    } else if (selectedTab === "price") {
      if (
        numberValue <
        calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).price +
          calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).discount
      ) {
        return toast.error(
          `Minimum price allowed to purchase is $${calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).price + calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).discount}`,
        );
      }
    } else if (selectedTab === "images") {
      if (
        numberValue <
        Math.ceil(
          MIN_CREDIT_ALLOWED_TO_PURCHASE /
            (section === "our"
              ? CREDITS_PER_FILE_WITH_OUR_API
              : CREDITS_PER_FILE_WITH_USER_API),
        )
      ) {
        return toast.error(
          `Minimum images allowed to purchase is ${Math.ceil(MIN_CREDIT_ALLOWED_TO_PURCHASE / (section === "our" ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API))}`,
        );
      }
    }
    onSelect(data.credits, data.price);
  };

  const getPlaceholder = () => {
    switch (selectedTab) {
      case "credits":
        return `Enter credits amount (min ${MIN_CREDIT_ALLOWED_TO_PURCHASE})`;
      case "price":
        return `Enter price amount (min $${calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).price + calculateCreditPrice(MIN_CREDIT_ALLOWED_TO_PURCHASE).discount})`;
      case "images":
        return `Enter number of images (min ${Math.ceil(MIN_CREDIT_ALLOWED_TO_PURCHASE / (section === "our" ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API))})`;
    }
  };

  useEffect(() => {
    const data = calculateCustomPackageData(
      Number(inputValue),
      selectedTab,
      section === "our",
    );
    console.log(data);
    setData(data);
  }, [section]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-[#4355ff] to-[#ff3d79] opacity-20 blur transition group-hover:opacity-30" />
      <Card className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-bold text-transparent">
            Custom Package
          </CardTitle>
          <CardDescription className="text-white/60">
            Choose your own amount
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <TabSwitch
            options={[
              { label: "Credits", value: "credits" },
              { label: "Price", value: "price" },
              { label: "Images", value: "images" },
            ]}
            onChange={(value) => {
              setInputValue("");
              setData({
                price: 0,
                discount: 0,
                credits: 0,
                images: 0,
                visionImages: 0,
              });
              setSelectedTab(value as "credits" | "price" | "images");
            }}
            defaultValue={selectedTab}
          />
          <Input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder={getPlaceholder()}
            className="mt-4 border-white/10 bg-white/5 text-lg text-white placeholder:text-white/40"
          />
          <div className="mt-4">
            <p className="flex items-baseline text-5xl font-bold text-white">
              ${data.price}
              {data.discount > 0 && (
                <span className="ml-2 text-2xl text-white/60 line-through">
                  ${(data.price + data.discount).toFixed(2)}
                </span>
              )}
            </p>
          </div>
          <ul className="mt-9 space-y-4">
            {selectedTab === "price" || selectedTab === "images" ? (
              <li className="flex items-center gap-2">
                <CheckCheck size={18} className="text-[#4355ff]" />
                <span className="text-lg text-white">
                  ~{data.credits} credits
                </span>
              </li>
            ) : null}
            {selectedTab !== "images" ? (
              <li className="flex items-center gap-2">
                <CheckCheck size={18} className="text-[#4355ff]" />
                <span className="text-lg text-white">
                  ~{data.images} images
                </span>
              </li>
            ) : null}
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">
                ~{data.visionImages} images with Vision API
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">Customizable amount</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCheck size={18} className="text-[#4355ff]" />
              <span className="text-lg text-white">All Starter Features</span>
            </li>
          </ul>
        </CardContent>
        <CardFooter className="mt-auto">
          <Button
            onClick={handleSubmit}
            size="lg"
            className="w-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
          >
            Continue
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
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

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
            <Wallet className="h-6 w-6 text-[#4355ff]" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
              Buy Credits
            </h1>
            <p className="mt-2 text-white/60">
              Purchase credits to generate more metadata
            </p>
          </div>
        </div>
      </motion.div>

      {!selectedPackage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <TabSwitch
            options={[
              { label: "I don't have API Key", value: "our" },
              { label: "I'll use my API key", value: "own" },
            ]}
            onChange={(value) => setSection(value as "our" | "own")}
            defaultValue={section}
          />
        </motion.div>
      )}

      {!selectedPackage ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-6"
        >
          <CreditPackage
            credits={20000}
            onSelect={handlePackageSelect}
            section={section}
            description="Starter: Great for beginners."
          />
          <CreditPackage
            credits={50000}
            onSelect={handlePackageSelect}
            section={section}
            description="Pro: Best value for high-volume users."
          />
          <CustomPackage onSelect={handlePackageSelect} section={section} />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl"
        >
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
            <div className="relative">
              <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-2xl font-bold text-transparent">
                Selected Package
              </h2>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-4xl font-bold text-white">
                  {selectedPackage.credits.toLocaleString()}
                </span>
                <span className="text-lg text-white/60">Credits</span>
                <span className="ml-auto text-2xl font-semibold text-white">
                  ${selectedPackage.price}
                </span>
              </div>

              {!paymentMethod ? (
                <div className="mt-8 space-y-4">
                  <h3 className="text-xl font-semibold text-white">
                    Select Payment Method
                  </h3>
                  <div className="grid gap-3">
                    <Button
                      onClick={() => setPaymentMethod("paypal")}
                      size="lg"
                      variant="secondary"
                      className="relative h-14 border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10"
                    >
                      <Paypal className="h-6 w-auto" />
                      <span className="ml-2">Pay with PayPal/Card</span>
                    </Button>
                    <Button
                      onClick={() => setPaymentMethod("bank")}
                      size="lg"
                      className="h-14 bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
                    >
                      Direct Bank, JazzCash
                    </Button>
                  </div>
                </div>
              ) : paymentMethod === "paypal" ? (
                <div className="mt-8">
                  <PayPalButton credits={selectedPackage.credits} />
                </div>
              ) : (
                <BankDetails />
              )}

              <Button
                onClick={() => {
                  setSelectedPackage(null);
                  setPaymentMethod(null);
                }}
                className="mt-6 w-full"
                size="lg"
                variant="secondary"
              >
                Choose Different Package
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default BuyCreditsPage;
