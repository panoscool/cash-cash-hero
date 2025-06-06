"use client";

import { useAppContext } from "@/context/app-context";
import useIsDesktop from "@/hooks/use-is-desktop";
import { fetchGroups } from "@/services/group";
import { DashboardOutlined } from "@mui/icons-material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import MuiListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { styled } from "@mui/material/styles";
import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { preload } from "swr";
import GroupsMenu from "./groups-menu";
import UserMenu from "./user-menu";

const SidebarNavWrapper = styled(Box)(({}) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",

  "& > ul:first-child": {
    flexGrow: 1,
  },
}));

const SidebarNavMiddle = styled(Box)`
  flex-grow: 1;
  overflow-y: overlay;
  overflow-x: hidden;
`;

const ListItemIcon = styled(MuiListItemIcon)`
  min-width: 40px;
`;

type TCollapsible = "groups";

preload(["groups", undefined], fetchGroups).catch((err) => Sentry.captureException(err)); // Preload groups data

export function SidebarNav() {
  const pathname = usePathname();
  const isDesktop = useIsDesktop();
  const { toggleDrawer, user } = useAppContext();
  const [open, setOpen] = useState<TCollapsible | null>("groups");

  const handleOpen = (menu: TCollapsible) => {
    if (open === menu) {
      setOpen(null);
    } else {
      setOpen(menu);
    }
  };

  const handleDrawerClose = (e: React.MouseEvent) => {
    toggleDrawer(e, isDesktop ? true : false);
  };

  const isActive = (path: string) => pathname === path;
  const isOpen = (menu: TCollapsible) => open === menu;

  return (
    <SidebarNavWrapper>
      <SidebarNavMiddle>
        <List component="nav" aria-labelledby="groups-menu">
          <ListItemButton
            component={Link}
            href="/dashboard"
            onClick={handleDrawerClose}
            selected={isActive("/dashboard")}
          >
            <ListItemIcon>
              <DashboardOutlined fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton onClick={() => handleOpen("groups")}>
            <ListItemIcon>
              <WorkspacesOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Groups" />
            {isOpen("groups") ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <GroupsMenu isOpen={isOpen} isActive={isActive} onClose={handleDrawerClose} />
        </List>
      </SidebarNavMiddle>

      <UserMenu user={user} onClose={handleDrawerClose} />
    </SidebarNavWrapper>
  );
}
