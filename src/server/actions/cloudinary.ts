"use server";

import Cloudinary from "@/config/cloudinary";
import { getCurrentUser } from "@/lib/auth/current-user";
import { updateUser } from "@/server/services/user";

export async function uploadImageAction(base64: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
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
  } catch (error) {
    throw error;
  }
}

export async function deleteImageAction() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await Cloudinary.uploader.destroy(`user_images/${user.id}`);

    await updateUser(user.id, { picture: null });

    return { success: "Image deleted successfully" };
  } catch (error) {
    throw error;
  }
}
