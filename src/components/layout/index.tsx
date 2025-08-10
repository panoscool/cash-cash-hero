"use client";

import { useAppContext } from "@/context/app-context";
import Box from "@mui/material/Box";
import { FormDialog } from "../form-dialog";
import { TransactionForm } from "../transactions/form";
import { MainContent } from "./main-content";
import { SideDrawer } from "./sidebar/drawer";
import { SidebarNav } from "./sidebar/sidebar-nav";
import { TopBar } from "./top-bar";
import OnboardingTour from "../onboarding/tour";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { dialogOpen, setDialogOpen } = useAppContext();

  return (
    <Box sx={{ pt: 2, mb: 3 }}>
      <TopBar />

      <SideDrawer>
        <SidebarNav />
      </SideDrawer>

      <MainContent>{children}</MainContent>

      {/* Onboarding tour mounts globally for private area */}
      <OnboardingTour />

      <FormDialog open={dialogOpen} title="Add transaction" onClose={() => setDialogOpen(false)}>
        <TransactionForm />
      </FormDialog>
    </Box>
  );
};

export default Layout;
