"use server";

import Cloudinary from "@/config/cloudinary";
import { requireUser } from "@/lib/data/require-user";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { updateUser } from "@/server/services/user";

export async function uploadImageAction(base64: string): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();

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
      return { status: "ERROR", message: "Failed to upload image" };
    }

    await updateUser(user.id, { picture: uploaded.eager[0]?.secure_url || uploaded.secure_url });

    return { status: "SUCCESS", message: "Image uploaded successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteImageAction(): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    await Cloudinary.uploader.destroy(`user_images/${user.id}`);

    await updateUser(user.id, { picture: null });

    return { status: "SUCCESS", message: "Image deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
