import { CREDIT_VALUE } from "@/config/api";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { AiApi } from "@prisma/client";
import {
  APICallError,
  generateText,
  JSONParseError,
  TypeValidationError,
} from "ai";
import { type ClassValue, clsx } from "clsx";
import Resizer from "react-image-file-resizer";
import { twMerge } from "tailwind-merge";
import { metadataPrompt } from "./prompt";
import toast from "react-hot-toast";
import { Generator } from "@/types";
import { Parser } from "json2csv";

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
    console.log({ text });
    return { success: true, msg: "API key is valid" };
  } catch (error: any) {
    console.error("API key validation error:", error);
    if (error instanceof APICallError) {
      return { success: false, msg: error.message };
    }
    return {
      success: false,
      msg: "Failed to validate API key. Please check your key and try again.",
    };
  }
}

export const getMetadadataByFilename = async ({
  openAiApiKey,
  geminiApiKey,
  filename,
  metadataPrompt,
}: {
  filename: string;
  openAiApiKey?: string;
  geminiApiKey?: string;
  metadataPrompt: string;
}) => {
  let provider = null;
  let selectedProvider = null;
  if (openAiApiKey) {
    provider = createOpenAI({
      apiKey: openAiApiKey,
    });
    selectedProvider = "OpenAI";
  } else if (geminiApiKey) {
    provider = createGoogleGenerativeAI({
      apiKey: geminiApiKey,
    });
    selectedProvider = "Google";
  }
  if (!provider) {
    throw new Error("No API key provided");
  }
  try {
    const { text } = await generateText({
      model: provider(
        selectedProvider === "Google"
          ? "models/gemini-1.5-pro-latest"
          : "gpt-3.5-turbo",
      ),

      system: metadataPrompt,
      prompt: ` ${
        selectedProvider === "Google" ? metadataPrompt : ""
      }. Generate a metadata for ${filename} `,
    });

    const parsedJson = JSON.parse(text);
    return { success: true, data: parsedJson };
  } catch (error: any) {
    if (error instanceof APICallError) {
      return { success: false, msg: error.message };
    }

    if (error instanceof SyntaxError) {
      return {
        success: false,
        msg: "Failed to parse the generated metadata. Please try again.",
      };
    }

    return {
      success: false,
      msg: "An unexpected error occurred. Please check your API key and try again.",
    };
  }
};
export const getMetadadataByImage = async ({
  openAiApiKey,
  geminiApiKey,
  image,
  filename,
}: {
  image: string;
  openAiApiKey: string;
  geminiApiKey: string;
  filename: string;
}) => {
  let provider = null;
  let selectedProvider = null;
  if (openAiApiKey) {
    provider = createOpenAI({
      apiKey: openAiApiKey,
    });
    selectedProvider = "OpenAI";
  } else if (geminiApiKey) {
    provider = createGoogleGenerativeAI({
      apiKey: geminiApiKey,
    });
    selectedProvider = "Google";
  }
  if (!provider) {
    throw new Error("No API key provided");
  }
  try {
    const { text } = await generateText({
      model: provider(
        selectedProvider === "Google"
          ? "models/gemini-1.5-pro-latest"
          : "gpt-4o",
      ),
      messages: [
        {
          role: "system",
          content: metadataPrompt,
        },
        {
          role: "user",
          content: [
            {
              type: "image",
              image: image,
            },
            {
              type: "text",
              text: ` ${
                selectedProvider === "Google" ? metadataPrompt : ""
              }.Generate a metadata for this image `,
            },
          ],
        },
      ],
    });
    const parsedJson = JSON.parse(text);
    const { title, keywords } = parsedJson;
    if (!title || !keywords) {
      throw null;
    }
    return { title, keywords };
  } catch (error) {
    console.log(error);
    if (TypeValidationError.isTypeValidationError(error)) {
      console.log(error.value);
    } else if (JSONParseError.isJSONParseError(error)) {
      console.log(error.text);
    } else {
      console.log("Something went wrong, please check your keys and try again");
    }
    return null;
  }
};

export const resizeAndConvertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    Resizer.imageFileResizer(
      file,
      200,
      200,
      "JPEG",
      100,
      0,
      (uri) => {
        resolve(uri as string);
      },
      "base64",
    );
  });
};

export const saveAs = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
};

export const formUrlQuery = (type: string, value: string | number) => {
  console.log(`Filter changed: ${type} -> ${value}`);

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

export function calculateCreditPrice(numberOfCredits: number): number {
  if (numberOfCredits <= 0) return 0;
  const finalPrice = numberOfCredits * CREDIT_VALUE;
  return parseFloat(finalPrice.toFixed(2));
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
      } else if (field === "Category") {
        processedItem[field] =
          generator.categories?.find((c) => c.id === m[field])?.name || "";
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
