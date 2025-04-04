"use client";

import { Backdrop, Box, CircularProgress, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const LoadingBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backdropFilter: "blur(10px)",
  backgroundColor: "rgba(255, 255, 255, 0.7)",
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  }),
}));

const LoadingBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(2),
  minWidth: "240px",
}));

type WithBackdrop = {
  withBackdrop: true;
  loading: boolean;
  title?: string;
};

type WithoutBackdrop = {
  withBackdrop?: false;
  loading?: boolean;
  title?: string;
};

type Props = WithBackdrop | WithoutBackdrop;

function Loading({ loading, title = "Loading...", withBackdrop }: Props) {
  if (withBackdrop) {
    return (
      <LoadingBackdrop open={loading}>
        <LoadingBox>
          <CircularProgress />

          <Typography variant="h6" component="div">
            {title}
          </Typography>
        </LoadingBox>
      </LoadingBackdrop>
    );
  }

  return (
    <LoadingBox>
      <CircularProgress sx={{ color: "text.secondary" }} />

      <Typography component="div" color="text.secondary">
        {title}
      </Typography>
    </LoadingBox>
  );
}

export default Loading;
