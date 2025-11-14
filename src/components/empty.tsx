"use client";

import { ErrorOutline } from "@mui/icons-material";
import { Box, CircularProgress } from "@mui/material";
import { type SxProps, styled, type Theme } from "@mui/material/styles";

type Props = {
  loading: boolean;
  hasData: boolean;
  sx?: SxProps<Theme>;
  iconSx?: SxProps<Theme>;
  loadingSize?: number;
  showIcon?: boolean;
  emptyState: React.ReactNode;
  children: React.ReactNode;
};

const EmptyBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const ErrorIcon = styled(ErrorOutline)(({ theme }) => ({
  fontSize: 58,
  borderRadius: "50%",
  padding: theme.spacing(1),
  color: theme.palette.grey[600],
  backgroundColor: theme.palette.grey[200],

  ...theme.applyStyles("dark", {
    color: theme.palette.grey[400],
    backgroundColor: theme.palette.grey[800],
  }),
}));

export function Empty(props: Props) {
  const {
    loading,
    hasData,
    emptyState,
    children,
    sx,
    iconSx,
    showIcon,
    loadingSize,
  } = props;

  if (loading) {
    return (
      <EmptyBox sx={sx}>
        <CircularProgress size={loadingSize} />
      </EmptyBox>
    );
  }

  if (hasData) {
    return children;
  }

  return (
    <EmptyBox sx={sx}>
      {showIcon && <ErrorIcon sx={iconSx} />}
      {emptyState}
    </EmptyBox>
  );
}
