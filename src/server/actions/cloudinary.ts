"use server";

import Cloudinary from "@/config/cloudinary";
import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { updateUser } from "@/server/services/user";

export async function uploadImageAction(base64: string) {
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    const uploaded = await Cloudinary.uploader.upload(base64, {
      resource_type: "image",
      format: "webp",
      folder: "user_images",
      public_id: `${user.id}`,
      overwrite: true,
      // crop the image to 640x640 pixels
      eager: [
        {
          width: 640,
          height: 640,
          crop: "thumb",
          gravity: "face",
        },
      ],
    });

    if (!uploaded) {
      return { error: "Failed to upload image" };
    }

    await updateUser(user.id, { picture: uploaded.eager[0]?.secure_url || uploaded.secure_url });

    return { success: "Image uploaded successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteImageAction() {
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await Cloudinary.uploader.destroy(`user_images/${user.id}`);

    await updateUser(user.id, { picture: null });

    return { success: "Image deleted successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
