"use client";

import { Empty } from "@/components/empty";
import { useAppContext } from "@/context/app-context";
import useIsDesktop from "@/hooks/use-is-desktop";
import { useGroups } from "@/hooks/use-service";
import { EDialogs } from "@/lib/types/common";
import { DashboardOutlined } from "@mui/icons-material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import MuiListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { styled } from "@mui/material/styles";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

type TCollapsible = "groups" | "settings";

export function SidebarNav() {
  const pathname = usePathname();
  const isDesktop = useIsDesktop();
  const { toggleDrawer, user } = useAppContext();
  const [open, setOpen] = useState<TCollapsible | null>("groups");

  const { data: groups, isLoading } = useGroups();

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

  const isActive = (href: string) => pathname === href;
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
              <DashboardOutlined
                fontSize="small"
                sx={{ color: (theme) => theme.palette.text.secondary }}
              />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton onClick={() => handleOpen("groups")}>
            <ListItemIcon>
              <WorkspacesOutlinedIcon
                fontSize="small"
                sx={{ color: (theme) => theme.palette.text.secondary }}
              />
            </ListItemIcon>
            <ListItemText primary="Groups" />
            {isOpen("groups") ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={isOpen("groups")} timeout="auto" unmountOnExit>
            <Empty
              loading={isLoading}
              hasData={Boolean(groups?.length)}
              action={
                <Typography variant="caption">
                  No groups found,{" "}
                  <Typography
                    variant="caption"
                    component={Link}
                    href={`/settings/groups?${EDialogs.Group}`}
                  >
                    create one
                  </Typography>
                </Typography>
              }
            >
              <List component="div" disablePadding>
                {groups?.map((group) => (
                  <ListItemButton
                    key={group.id}
                    sx={{ pl: 7 }}
                    component={Link}
                    href={`/groups/${group.id}`}
                    onClick={handleDrawerClose}
                    selected={isActive(`/groups/${group.id}`)}
                  >
                    <ListItemText primary={group.name} />
                  </ListItemButton>
                ))}
              </List>
            </Empty>
          </Collapse>
        </List>
      </SidebarNavMiddle>

      <UserMenu user={user} />
    </SidebarNavWrapper>
  );
}
