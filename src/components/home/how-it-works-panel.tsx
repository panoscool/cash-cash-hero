import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Image from "next/image";

type Props = {
  title: string;
  subtitle: string;
  image?: string;
};

export const HowItWorksPanel = ({ title, subtitle, image }: Props) => {
  return (
    <Grid container spacing={4} sx={{ pt: 4 }}>
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography gutterBottom variant="h5" fontWeight="bold">
          {title}
        </Typography>
        <Typography color="text.secondary">{subtitle}</Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Image alt="window" src={image || "/window.svg"} width={200} height={100} />
      </Grid>
    </Grid>
  );
};
