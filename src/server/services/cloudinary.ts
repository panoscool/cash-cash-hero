import Cloudinary from "@/config/cloudinary";
import { badRequestError } from "@/lib/utils/errors/type-error";
import * as UserService from "@/server/services/user";

export async function uploadImage(userId: string, base64: string) {
  const uploaded = await Cloudinary.uploader.upload(base64, {
    resource_type: "image",
    format: "webp",
    folder: "user_images",
    public_id: userId,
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
    throw badRequestError("Image upload failed");
  }

  await UserService.updateUser(userId, {
    picture: uploaded.eager[0]?.secure_url || uploaded.secure_url,
  });
}

export async function deleteImage(userId: string) {
  await Cloudinary.uploader.destroy(`user_images/${userId}`);
  await UserService.updateUser(userId, { picture: null });
}
