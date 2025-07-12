import { TGroupExtended } from "@/lib/types/group";
import { stringToColorRGBA } from "@/lib/utils/colors";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { SettingsRounded, WorkspacesRounded } from "@mui/icons-material";
import { Avatar, Box, Card, CircularProgress, IconButton, Typography } from "@mui/material";
import { styled, Theme } from "@mui/material/styles";
import Link from "next/link";

const CardWrapper = styled(Card)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backdropFilter: "blur(10px)",
  backgroundColor: "rgba(255, 255, 255, 0.9)",
  filter: "drop-shadow(0px 0px 4px rgba(25, 118, 210, 0.3))",
  paddingBlock: theme.spacing(1),
  paddingInline: theme.spacing(2),
  marginBottom: theme.spacing(2),
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    filter: `drop-shadow(0px 0px 4px rgba(144, 202, 249, 0.3))`,
  }),
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: "flex",

  // icon color direct children
  "& > svg": {
    color: "rgba(0, 0, 0, 0.37)",
  },

  ...theme.applyStyles("dark", {
    "& > svg": {
      color: "rgba(255, 255, 255, 0.54)",
    },
  }),
}));

export function GroupHeader({ loading, group }: { loading: boolean; group: TGroupExtended }) {
  const getAvatarStyles = (theme: Theme) => {
    const bgColor = stringToColorRGBA(group?.name ?? "");
    const textColor = theme.palette.getContrastText(bgColor);

    return { bgcolor: bgColor, color: textColor };
  };

  return (
    <CardWrapper>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar sx={(theme) => getAvatarStyles(theme)}>
          {loading ? <CircularProgress /> : <WorkspacesRounded />}
        </Avatar>
        <Box>
          <Typography>{capitalizeFirstLetter(group?.name)}</Typography>
          <Typography variant="caption" color="text.secondary">
            {group?.currency}
          </Typography>
        </Box>
      </Box>

      <IconButton component={Link} href="/settings?tab=groups">
        <IconWrapper>
          <SettingsRounded />
        </IconWrapper>
      </IconButton>
    </CardWrapper>
  );
}
