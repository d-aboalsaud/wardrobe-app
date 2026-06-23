"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma.js";

export async function createItem(formData) {
  const type = formData.get("type")?.trim();
  const photo = formData.get("photo");

  if (!type || !photo || photo.size === 0) {
    throw new Error("Type and photo are required.");
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const ext = path.extname(photo.name) || ".jpg";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const buffer = Buffer.from(await photo.arrayBuffer());
  await writeFile(path.join(uploadsDir, filename), buffer);

  const warmthLevelRaw = formData.get("warmthLevel");

  await prisma.clothingItem.create({
    data: {
      type,
      photo: `/uploads/${filename}`,
      color: formData.get("color")?.trim() || null,
      brand: formData.get("brand")?.trim() || null,
      occasionTags: formData.get("occasionTags")?.trim() || null,
      status: formData.get("status") || "AVAILABLE",
      warmthLevel: warmthLevelRaw ? parseInt(warmthLevelRaw, 10) : null,
      standalone: formData.get("standalone") === "on",
    },
  });

  redirect("/wardrobe");
}
