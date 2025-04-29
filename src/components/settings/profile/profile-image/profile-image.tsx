"use client";

import { useAppContext } from "@/context/app-context";
import { readFile } from "@/lib/utils/file-reader";
import { deleteImageAction, uploadImageAction } from "@/server/actions/cloudinary";
import { Card, Typography } from "@mui/material";
import { useState, useTransition } from "react";
import { ProfileImageUpload } from "./image-upload";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { handleError } from "@/lib/utils/errors/handle-error";

export function ProfileImage() {
  const router = useRouter();
  const { user: currentUser } = useAppContext();
  const [file, setFile] = useState<File | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleUploadImage = async () => {
    if (!file) return;

    try {
      const base64 = await readFile(file);

      startTransition(() => {
        uploadImageAction(base64)
          .then((res) => {
            if (res.status === "SUCCESS") {
              setFile(null);
              router.refresh();
              enqueueSnackbar(res.message, { variant: "success" });
            }
            if (res.status === "ERROR") {
              enqueueSnackbar(res.message, { variant: "error" });
            }
          })
          .catch((err) => {
            const { message } = handleError(err);
            enqueueSnackbar(message, { variant: "error" });
          });
      });
    } catch (error) {
      console.error("handleUploadImage", error);
      enqueueSnackbar({
        message: "Failed to read the file. Please try again.",
        variant: "error",
      });
    }
  };

  const handleDeleteImage = async () => {
    startTransition(() => {
      deleteImageAction()
        .then((res) => {
          if (res.status === "SUCCESS") {
            setFile(null);
            enqueueSnackbar(res.message, { variant: "success" });
          }
          if (res.status === "ERROR") {
            enqueueSnackbar(res.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Profile picture
      </Typography>
      <Typography mb={5}>This will be displayed on your profile.</Typography>

      <ProfileImageUpload
        file={file}
        setFile={setFile}
        onUpload={handleUploadImage}
        onDelete={handleDeleteImage}
        isPending={isPending}
        user={currentUser}
      />
    </Card>
  );
}
