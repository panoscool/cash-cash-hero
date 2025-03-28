"use client";

import { DoNotDisturbOutlined } from "@mui/icons-material";
import { Box, CircularProgress, Typography } from "@mui/material";
import { styled, SxProps, Theme } from "@mui/material/styles";

type Props = {
  loading: boolean;
  hasData: boolean;
  message?: string;
  sx?: SxProps<Theme>;
  size?: number;
  action?: React.ReactNode;
  children?: React.ReactNode;
};

const EmptyBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(2),
}));

export function Empty({ loading, hasData, message, action, children, sx, size = 64 }: Props) {
  if (loading) {
    return (
      <EmptyBox sx={sx}>
        <CircularProgress />
      </EmptyBox>
    );
  }

  if (hasData) {
    return children;
  }

  return (
    <EmptyBox sx={sx}>
      {message && <DoNotDisturbOutlined sx={{ color: "text.secondary", fontSize: size }} />}
      {message && <Typography variant="body2">{message}</Typography>}
      {action}
    </EmptyBox>
  );
}
