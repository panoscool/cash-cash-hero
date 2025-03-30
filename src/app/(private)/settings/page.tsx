import Settings from "@/components/settings/settings";
import { Container, Typography } from "@mui/material";

const SettingsPage = () => {
  return (
    <Container sx={{ pt: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Settings
      </Typography>
      <Typography>Manage your account settings and preferences.</Typography>

      <Settings />
    </Container>
  );
};

export default SettingsPage;
