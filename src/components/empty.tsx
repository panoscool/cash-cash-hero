"use client";

import { ErrorOutline } from "@mui/icons-material";
import { Box, CircularProgress, Typography } from "@mui/material";
import { styled, SxProps, Theme } from "@mui/material/styles";

type Props = {
  loading: boolean;
  hasData: boolean;
  title?: string;
  subtitle?: string;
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
  gap: theme.spacing(1),
}));

const ErrorIcon = styled(ErrorOutline)(({ theme }) => ({
  fontSize: 64,
  borderRadius: "50%",
  padding: theme.spacing(1),
  color: theme.palette.grey[600],
  backgroundColor: theme.palette.grey[200],

  ...theme.applyStyles("dark", {
    color: theme.palette.grey[400],
    backgroundColor: theme.palette.grey[800],
  }),
}));

export function Empty({ loading, hasData, title, subtitle, action, children, sx }: Props) {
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
      {title && <ErrorIcon />}
      {title && <Typography variant="h6">{title}</Typography>}
      {subtitle && (
        <Typography variant="body2" textAlign="center">
          {subtitle}
        </Typography>
      )}
      {action}
    </EmptyBox>
  );
}
