import {
  CREDITS_PER_FILE_WITH_USER_API,
  CREDITS_PER_FILE_WITH_USER_VISION_API,
} from "./../config/api";
import {
  BASE_DISCOUNT_PERCENTAGE,
  CREDIT_VALUE,
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_VISION_API,
  MAX_DISCOUNT_PERCENTAGE,
  MIN_CREDITS_FOR_DISCOUNT,
} from "@/config/api";
import { ExtendedFile, Generator } from "@/types";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { AiApi } from "@prisma/client";
import { APICallError, generateText } from "ai";
import axios from "axios";
import imageCompression from "browser-image-compression";
import { type ClassValue, clsx } from "clsx";
import { Parser } from "json2csv";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

export const trimFileName = (name: string, length: number) => {
  const [fileName, fileExt] = name.split(".");
  if (fileName.length > length) {
    return `${fileName.slice(0, length)}...${fileExt}`;
  }
  return name;
};

export async function checkApiKeyValidity(
  apiType: AiApi,
  apiKey: string,
): Promise<{ success: boolean; msg: string }> {
  try {
    const provider =
      apiType === "OPENAI"
        ? createOpenAI({ apiKey })
        : createGoogleGenerativeAI({ apiKey });

    const { text } = await generateText({
      model: provider(
        apiType === "OPENAI" ? "gpt-3.5-turbo" : "models/gemini-1.5-pro-latest",
      ),
      prompt: ` Reply with only  "hi"  `,
    });
    return { success: true, msg: "API key is valid" };
  } catch (error: any) {
    console.error("API key validation error:", error);
    return {
      success: false,
      msg: "Failed to validate API key. Please check your key and try again.",
    };
  }
}

export const saveAs = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
};

export const formUrlQuery = (type: string, value: string | number) => {
  const newParams = new URLSearchParams(window.location.search);
  if (value === "all") {
    newParams.delete(type);
  } else {
    newParams.set(type, value.toString());
  }
  // get the current url with pathname
  const currentPath = window.location.pathname;
  return `${currentPath}?${newParams.toString()}`;
};

export const truncateString = (str: string, num: number) => {
  if (str.length <= num) {
    return str;
  }
  return str.slice(0, num) + "...";
};

export function calculateCreditPrice(numberOfCredits: number): {
  price: number;
  discount: number;
} {
  if (numberOfCredits <= 0) return { price: 0, discount: 0 };

  let finalPrice = numberOfCredits * CREDIT_VALUE;
  const discountAmount = calculateDiscount(numberOfCredits);
  finalPrice -= discountAmount;

  return {
    price: parseFloat(finalPrice.toFixed(2)),
    discount: parseFloat(discountAmount.toFixed(2)),
  };
}

export function calculateDiscount(numberOfCredits: number): number {
  if (numberOfCredits <= MIN_CREDITS_FOR_DISCOUNT) return 0;

  const basePrice = numberOfCredits * CREDIT_VALUE;
  let discountPercentage = BASE_DISCOUNT_PERCENTAGE;

  // Increase discount percentage for larger purchases
  const additionalDiscount =
    Math.floor((numberOfCredits - MIN_CREDITS_FOR_DISCOUNT) / 15000) * 5;
  discountPercentage = Math.min(
    discountPercentage + additionalDiscount,
    MAX_DISCOUNT_PERCENTAGE,
  );

  const discountAmount = (basePrice * discountPercentage) / 100;
  return parseFloat(discountAmount.toFixed(2));
}

export function calculateCustomPackageData(
  input: number,
  inputType: "credits" | "price" | "images",
  ourKey: boolean,
): {
  price: number;
  discount: number;
  credits: number;
  images: number;
  visionImages: number;
} {
  let credits = 0;
  let images = 0;
  let visionImages = 0;

  if (inputType === "credits") {
    credits = input;
  } else if (inputType === "price") {
    credits = Math.floor(input / CREDIT_VALUE);
  } else if (inputType === "images") {
    images = input;
    credits =
      images *
      (ourKey ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API);
    visionImages = Math.floor(
      credits /
        (ourKey
          ? CREDITS_PER_FILE_WITH_VISION_API
          : CREDITS_PER_FILE_WITH_USER_VISION_API),
    );
  }

  if (credits <= 0) {
    return { price: 0, discount: 0, credits: 0, images: 0, visionImages: 0 };
  }

  let finalPrice = credits * CREDIT_VALUE;
  const discountAmount = calculateDiscount(credits);
  finalPrice -= discountAmount;

  images = Math.floor(
    credits /
      (ourKey ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API),
  );
  visionImages = Math.floor(
    credits /
      (ourKey
        ? CREDITS_PER_FILE_WITH_VISION_API
        : CREDITS_PER_FILE_WITH_USER_VISION_API),
  );

  return {
    price: parseFloat(finalPrice.toFixed(2)),
    discount: parseFloat(discountAmount.toFixed(2)),
    credits: credits,
    images: images,
    visionImages: visionImages,
  };
}

export const handleDownload = async ({
  metadata,
  generator,
}: {
  metadata: any;
  generator: Generator;
}) => {
  if (!generator) {
    toast.error("Something went wrong, please try again");
    return;
  }

  const processedMetadata = metadata.map((m: any) => {
    const processedItem: { [key: string]: any } = {};

    generator.csvRequirements.structure.forEach((field) => {
      if (field === "Categories") {
        processedItem[field] = m[field]
          ? m[field]
              .map(
                (catId: number) =>
                  generator.categories?.find((c) => c.id === catId)?.name,
              )
              .filter(Boolean)
              .join(", ")
          : "";
      } else if (field === "Keywords") {
        // Join keywords with commas, without quotes
        processedItem[field] = Array.isArray(m[field])
          ? m[field].join(", ")
          : m[field];
      } else {
        processedItem[field] = m[field] || "";
      }
    });

    return processedItem;
  });

  const fields = generator.csvRequirements.structure;
  const opts = {
    fields,
    delimiter: generator.csvRequirements.delimiter,
    quote: "",
  };

  try {
    const parser = new Parser(opts);
    const csv = parser.parse(processedMetadata);

    const escapedCsv = csv
      .split("\n")
      .map((row) =>
        row
          .split(generator.csvRequirements.delimiter)
          .map((field) =>
            field.includes(generator.csvRequirements.delimiter)
              ? `"${field}"`
              : field,
          )
          .join(generator.csvRequirements.delimiter),
      )
      .join("\n");

    const blob = new Blob([escapedCsv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${generator.title}_MetaBoost.csv`);
    toast.success("Download Started");
  } catch (err) {
    console.error(err);
    toast.error("Error generating CSV");
  }
};

async function resizeImage(file: File): Promise<File> {
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: Math.max(512, 512),
    useWebWorker: true,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return new File([compressedFile], file.name, {
      type: compressedFile.type,
    });
  } catch (error) {
    console.error("Error compressing image:", error);
    return file; // Return original file if compression fails
  }
}

export async function uploadMultipleImages(
  files: ExtendedFile[],
): Promise<ExtendedFile[]> {
  try {
    // First, resize all images in parallel
    const resizedFiles = await Promise.all(
      files.map(async (file) => ({
        ...file,
        resizedFile: await resizeImage(file.file),
      })),
    );

    // Get presigned URLs for all files in a single request
    const presignedUrlResponse = await axios.post("/api/presigned", {
      files: resizedFiles.map((file) => ({
        fileName: file.filename,
        contentType: file.file.type,
      })),
    });

    if (!presignedUrlResponse.data.success) {
      throw new Error("Failed to get presigned URLs");
    }

    // Upload all files to S3 in parallel
    const uploadedFiles = await Promise.all(
      resizedFiles.map(async (file, index) => {
        const { signedUrl, url } = presignedUrlResponse.data.signedUrls[index];

        await axios.put(signedUrl, file.resizedFile, {
          headers: {
            "Content-Type": file.file.type,
          },
        });

        return {
          ...file,
          url,
        };
      }),
    );

    return uploadedFiles;
  } catch (error) {
    console.error("Error uploading files:", error);
    throw error;
  }
}
