import { NextResponse, type NextRequest } from "next/server";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "eu-north-1",
  credentials: {
    accessKeyId: process.env.AWS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

// Create all PutObjectCommands at once
const createCommands = (
  files: { fileName: string; contentType: string }[],
  bucketName: string,
) => {
  return files.map(({ fileName, contentType }) => ({
    command: new PutObjectCommand({
      Bucket: bucketName,
      Key: fileName,
      ContentType: contentType,
    }),
    fileName,
  }));
};

export async function POST(request: NextRequest) {
  if (!process.env.AWS_S3_BUCKET_NAME) {
    return NextResponse.json(
      {
        success: false,
        msg: "AWS S3 bucket name not found in environment variables",
      },
      { status: 500 },
    );
  }

  try {
    const { files } = await request.json();

    if (!Array.isArray(files)) {
      return NextResponse.json(
        {
          success: false,
          msg: "Files must be an array of { fileName, contentType }",
        },
        { status: 400 },
      );
    }

    // Validate all files first
    const invalidFile = files.find(
      ({ fileName, contentType }) => !fileName || !contentType,
    );
    if (invalidFile) {
      return NextResponse.json(
        {
          success: false,
          msg: "fileName and contentType are required for each file",
        },
        { status: 400 },
      );
    }

    // Create all commands at once
    const commands = createCommands(files, process.env.AWS_S3_BUCKET_NAME);

    // Generate all signed URLs concurrently
    const signedUrls = await Promise.all(
      commands.map(async ({ command, fileName }) => {
        const signedUrl = await getSignedUrl(s3Client, command, {
          expiresIn: 3600,
        });

        return {
          fileName,
          signedUrl,
          url: signedUrl.split("?")[0],
        };
      }),
    );

    return NextResponse.json({ success: true, signedUrls });
  } catch (error) {
    console.error("Error generating signed URLs:", error);
    return NextResponse.json(
      { success: false, msg: "Failed to generate signed URLs" },
      { status: 500 },
    );
  }
}
