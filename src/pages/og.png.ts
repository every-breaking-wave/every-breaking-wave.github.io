import type { APIRoute } from "astro";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const GET: APIRoute = async () => {
  const ogPath = path.resolve(process.cwd(), "public/default-og.jpg");
  const buffer = await fs.readFile(ogPath);
  const pngBuffer = await sharp(buffer).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
