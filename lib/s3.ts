import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import path from "node:path";

const endpoint = process.env.AWS_ENDPOINT_URL_S3;
const bucket = process.env.S3_BUCKET || "garitonneconstruction";

const s3 = endpoint
  ? new S3Client({
      region: process.env.AWS_REGION || "us-east-2",
      endpoint,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
      forcePathStyle: true,
    })
  : null;

export function isStorageConfigured(): boolean {
  return Boolean(s3);
}

export function publicUrlFor(key: string): string {
  return `${endpoint}/${bucket}/${key}`;
}

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif",
  ".svg",
]);

const EXT_TO_TYPE: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

/**
 * Upload an image File to Neon object storage.
 * Returns the public URL, or null if storage isn't configured.
 */
export async function uploadImage(file: File): Promise<string | null> {
  if (!s3 || !endpoint) return null;
  if (file.size === 0) return null;
  if (file.size > 15 * 1024 * 1024) {
    throw new Error("Image is too large (max 15 MB)");
  }

  const ext = path.extname(file.name).toLowerCase() || ".webp";
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(`Unsupported file type: ${ext}`);
  }

  const key = `uploads/${Date.now()}-${randomUUID().slice(0, 8)}${ext}`;
  const body = Buffer.from(await file.arrayBuffer());

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: file.type || EXT_TO_TYPE[ext] || "application/octet-stream",
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  return publicUrlFor(key);
}
