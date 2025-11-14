"use client";

import { styled } from "@mui/material/styles";
import { useAppContext } from "@/context/app-context";
import { FormDialog } from "../form-dialog";
import OnboardingTour from "../onboarding/tour";
import { TransactionForm } from "../transactions/form/form";
import { MainContent } from "./main-content";
import { SideDrawer } from "./sidebar/drawer";
import { SidebarNav } from "./sidebar/sidebar-nav";
import { TopBar } from "./top-bar";

const Content = styled("div")(({ theme }) => ({
  paddingTop: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { dialogOpen, setDialogOpen } = useAppContext();

  return (
    <Content>
      <TopBar />

      <SideDrawer>
        <SidebarNav />
      </SideDrawer>

      <MainContent>{children}</MainContent>

      {/* Onboarding tour mounts globally for private area */}
      <OnboardingTour />

      <FormDialog
        open={dialogOpen}
        title="Add transaction"
        onClose={() => setDialogOpen(false)}
      >
        <TransactionForm />
      </FormDialog>
    </Content>
  );
};

export default Layout;
