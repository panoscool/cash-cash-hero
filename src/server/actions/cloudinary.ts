"use server";

import { requireUser } from "@/lib/data/require-user";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as CloudinaryService from "@/server/services/cloudinary";

export async function uploadImageAction(
  base64: string,
): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    await CloudinaryService.uploadImage(user.id, base64);

    return { status: "SUCCESS", message: "Image uploaded successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteImageAction(): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    await CloudinaryService.deleteImage(user.id);

    return { status: "SUCCESS", message: "Image deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
