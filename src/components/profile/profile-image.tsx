"use client";

import { deleteImageAction } from "@/server/actions/cloudinary";
import { useAppContext } from "@/context/app-context";
import { IMAGE_HEIGHT, IMAGE_RATIO, IMAGE_WIDTH } from "@/lib/constants";
import { DeleteRounded } from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import Image from "next/image";
import { useState, useTransition } from "react";
import { ProfileImageUpload } from "./profile-image-upload";

export function ProfileImage() {
  const { enqueueNotification, user: currentUser } = useAppContext();
  const [ratio, setRatio] = useState(IMAGE_RATIO);
  const [file, setFile] = useState<File | null>(null);
  const [showUpload, setShowUpload] = useState(!currentUser?.image);
  const [isPending, startTransition] = useTransition();

  const toggleUpload = () => setShowUpload((prev) => !prev);

  const handleDeleteImage = () => {
    startTransition(() => {
      deleteImageAction()
        .then((res) => {
          if (res.success) {
            setFile(null);
            setShowUpload(true);
            enqueueNotification({
              message: res.success,
              options: { variant: "success" },
            });
          }
          if (res.error) {
            enqueueNotification({
              message: res.error,
              options: { variant: "error" },
            });
          }
        })
        .catch((error) => {
          console.error(error);
          enqueueNotification({
            message: "Something went wrong",
            options: { variant: "error" },
          });
        });
    });
  };

  return (
    <Box mt={4}>
      {showUpload && <ProfileImageUpload file={file} setFile={setFile} onUpload={setShowUpload} />}

      {!file && currentUser?.image && (
        <Box>
          {!showUpload && (
            <figure>
              <Image
                src={currentUser.image}
                alt="user photo"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT / ratio}
                onLoad={(e) =>
                  setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)
                }
              />
              <figcaption>Current profile picture</figcaption>
            </figure>
          )}

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Button fullWidth variant="outlined" onClick={toggleUpload}>
              {showUpload ? "Cancel" : "Change"}
            </Button>

            {!showUpload && (
              <Button
                fullWidth
                variant="outlined"
                color="error"
                disabled={isPending}
                startIcon={<DeleteRounded />}
                onClick={() => handleDeleteImage()}
              >
                Remove
              </Button>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
