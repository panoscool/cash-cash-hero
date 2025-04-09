import Dashboard from "@/components/dashboard/dashboard";
import { Container } from "@mui/material";

const DashboardPage = () => {
  return (
    <Container maxWidth="xl" sx={{ pt: 2 }}>
      <Dashboard />
    </Container>
  );
};

export default DashboardPage;
