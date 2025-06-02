"use client";

import Box from "@mui/material/Box";
import { TransactionFormDialog } from "../transactions/form-dialog";
import { MainContent } from "./main-content";
import { SideDrawer } from "./sidebar/drawer";
import { SidebarNav } from "./sidebar/sidebar-nav";
import { TopBar } from "./top-bar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box sx={{ pt: 2, mb: 3 }}>
      <TopBar />

      <SideDrawer>
        <SidebarNav />
      </SideDrawer>

      <MainContent>{children}</MainContent>

      <TransactionFormDialog />
    </Box>
  );
};

export default Layout;
