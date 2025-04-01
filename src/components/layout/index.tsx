"use client";

import Box from "@mui/material/Box";
import { MainContent } from "./main-content";
import { SideDrawer } from "./sidebar/drawer";
import { SidebarNav } from "./sidebar/sidebar-nav";
import { TopBar } from "./top-bar";
import { TransactionFormDialog } from "../transactions/form-dialog";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box>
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
