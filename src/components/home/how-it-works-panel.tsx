import { Grid, Typography } from "@mui/material";
import Image from "next/image";

type Props = {
  title: string;
  subtitle: string;
  imageSrc?: string;
};

export const HowItWorksPanel = ({ title, subtitle, imageSrc }: Props) => {
  return (
    <Grid container spacing={4} sx={{ pt: 4 }}>
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography gutterBottom variant="h5" fontWeight="bold">
          {title}
        </Typography>
        <Typography color="text.secondary">{subtitle}</Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Image alt="window" src={imageSrc || "/window.svg"} width={200} height={100} />
      </Grid>
    </Grid>
  );
};
