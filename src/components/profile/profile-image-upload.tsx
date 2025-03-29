"use client";

import { uploadImageAction } from "@/server/actions/cloudinary";
import { useAppContext } from "@/context/app-context";
import { IMAGE_HEIGHT, IMAGE_RATIO, IMAGE_WIDTH } from "@/lib/constants";
import { readFile } from "@/lib/utils/file-reader";
import { CloudUploadRounded, DeleteRounded } from "@mui/icons-material";
import { Box, Card, IconButton, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import React, { useState, useTransition } from "react";
import { useDropzone } from "react-dropzone";

const Dropzone = styled(Box)(({ theme }) => ({
  padding: theme.spacing(9),
  textAlign: "center",
  borderWidth: 1,
  borderColor: "divider",
  borderStyle: "dashed",
  borderRadius: theme.shape.borderRadius,
  transition: "border .24s ease-in-out",

  "&:hover": { cursor: "pointer" },
}));

type ProfileImageProp = {
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
  onUpload: React.Dispatch<React.SetStateAction<boolean>>;
};

export function ProfileImageUpload({ file, setFile, onUpload }: ProfileImageProp) {
  const { enqueueNotification } = useAppContext();
  const [ratio, setRatio] = useState(IMAGE_RATIO);
  const [isPending, startTransition] = useTransition();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => setFile(acceptedFiles[0]),
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpeg"],
    },
  });

  const handleUploadImage = async () => {
    if (!file) return;

    try {
      const base64 = await readFile(file);

      startTransition(() => {
        uploadImageAction(base64)
          .then((res) => {
            if (res.success) {
              setFile(null);
              onUpload(false);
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
              message: "Something went wrong. Please try again.",
              options: { variant: "error" },
            });
          });
      });
    } catch (error) {
      console.error("handleUploadImage", error);
      enqueueNotification({
        message: "Failed to read the file. Please try again.",
        options: { variant: "error" },
      });
    }
  };

  return (
    <Box mt={4}>
      {file && (
        <Card sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1 }}>
          <Typography>{file?.name}</Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton
              type="submit"
              color="primary"
              disabled={isPending}
              onClick={() => handleUploadImage()}
            >
              <CloudUploadRounded />
            </IconButton>
            <IconButton color="error" onClick={() => setFile(null)}>
              <DeleteRounded />
            </IconButton>
          </Box>
        </Card>
      )}

      {/* image preview */}
      {file && (
        <Box mt={3}>
          <Image
            src={URL.createObjectURL(file)}
            alt="profile image"
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT / ratio}
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            style={{ borderRadius: "0.375rem", objectFit: "cover", width: "auto", height: "400px" }}
          />
        </Box>
      )}

      {!file && (
        <Dropzone sx={{ ...(isDragActive && { borderColor: "primary.main" }) }} {...getRootProps()}>
          <input {...getInputProps()} />

          {isDragActive ? (
            <Typography variant="body2">Drop the file here...</Typography>
          ) : (
            <Typography variant="body2">
              Drag &apos;n&apos; drop your file here, or click to select a file.
            </Typography>
          )}
        </Dropzone>
      )}
    </Box>
  );
}
