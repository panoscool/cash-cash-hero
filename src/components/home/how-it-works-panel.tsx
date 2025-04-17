import { Box, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { styled } from "@mui/material/styles";

const Picture = styled(Image)(({ theme }) => ({
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.short,
    easing: theme.transitions.easing.easeInOut,
  }),
  "&:hover": {
    transform: "scale(1.05)",
  },
}));

type Props = {
  title: string;
  subtitle: string;
  imageSrc?: string;
};

export const HowItWorksPanel = ({ title, subtitle, imageSrc }: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: { xs: "column", md: "row" },
        gap: 4,
        pt: 4,
      }}
    >
      <Stack spacing={4}>
        <Typography gutterBottom variant="h5" fontWeight="bold">
          {title}
        </Typography>
        <Typography color="text.secondary">{subtitle}</Typography>
      </Stack>
      <Box
        sx={{
          position: "relative",
          height: 200,
          aspectRatio: "2 / 1",
          overflow: "hidden",
        }}
      >
        <Picture
          alt="window"
          src={imageSrc || "/window.svg"}
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>
    </Box>
  );
};
