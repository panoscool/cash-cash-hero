"use client";

import {
  ClearRounded,
  CloudUploadRounded,
  FileUploadRounded,
  PersonRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";
import { useRef } from "react";
import type { FullUser } from "@/lib/types/user";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

type Props = {
  user: FullUser;
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
  isPending?: boolean;
  onUpload: () => Promise<void>;
  onDelete: () => Promise<void>;
};

const MAX_FILE_SIZE_MB = 5; // in MB

export function ProfileImageUpload({
  user,
  file,
  setFile,
  onUpload,
  onDelete,
  isPending,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const showBadge = Boolean(file) || Boolean(user.picture);
  const imageSrc =
    (file ? URL.createObjectURL(file) : user.picture) || undefined;

  const handleClear = () => {
    if (!file) {
      // Delete the existing picture
      if (confirm("Are you sure you want to delete your profile picture?")) {
        onDelete();
      }
      return;
    }

    // Clear the file input
    setFile(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      const fileSizeMB = file.size / 1024 / 1024;

      if (fileSizeMB > MAX_FILE_SIZE_MB) {
        alert(`File is too large! Max size is ${MAX_FILE_SIZE_MB} MB.`);

        if (inputRef.current) {
          inputRef.current.value = "";
        }
        return;
      }

      setFile(file);
    }
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
      <Badge
        overlap="rectangular"
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        badgeContent={
          showBadge && (
            <Tooltip title="Remove picture" placement="right">
              <Card sx={{ borderRadius: "50%" }}>
                <IconButton
                  color="error"
                  loading={isPending}
                  onClick={handleClear}
                >
                  <ClearRounded />
                </IconButton>
              </Card>
            </Tooltip>
          )
        }
      >
        <Avatar alt={user.name} src={imageSrc} sx={{ width: 120, height: 120 }}>
          <PersonRounded sx={{ fontSize: 48 }} />
        </Avatar>
      </Badge>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2 }}>
        <div>
          {file ? (
            <Button
              variant="contained"
              loading={isPending}
              onClick={onUpload}
              startIcon={<CloudUploadRounded />}
            >
              Upload
            </Button>
          ) : (
            <Button
              component="label"
              role={undefined}
              variant="outlined"
              tabIndex={-1}
              startIcon={<FileUploadRounded />}
            >
              Import
              <VisuallyHiddenInput
                ref={inputRef}
                id="file"
                name="file"
                type="file"
                multiple={false}
                accept="image/png, image/jpeg"
                onChange={handleChange}
              />
            </Button>
          )}
        </div>
        <Typography variant="caption" color="text.secondary">
          Supported formats: JPG, JPEG, PNG. Max size: 5MB.
        </Typography>
      </Box>
    </Box>
  );
}
