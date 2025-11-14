import { Container, Typography } from "@mui/material";
import type { Metadata } from "next";
import Settings from "@/components/settings/settings";

export const metadata: Metadata = {
  title: "Settings",
};

const SettingsPage = () => {
  return (
    <Container>
      <Typography variant="h5" fontWeight="bold">
        Settings
      </Typography>
      <Typography>Manage your account settings and preferences.</Typography>

      <Settings />
    </Container>
  );
};

export default SettingsPage;
