"use client";

import { Empty } from "@/components/empty";
import { useAppContext } from "@/context/app-context";
import useIsDesktop from "@/hooks/use-is-desktop";
import { useGroups } from "@/hooks/use-service";
import { SETTINGS } from "@/lib/constants";
import { EDialogs } from "@/lib/types/common";
import { getInitials } from "@/lib/utils/text-transform";
import { logOutAction } from "@/server/actions/auth";
import {
  ExitToAppOutlined,
  PersonOutline,
  QueryStatsOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import { Avatar, Button, Typography } from "@mui/material";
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

const SidebarNavBottom = styled(Box)(({ theme }) => ({
  marginBlock: theme.spacing(1),
  paddingInline: theme.spacing(2),

  "& > div": {
    marginBottom: theme.spacing(1),
  },
}));

const Wrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  overflow: "hidden",
  whiteSpace: "initial",
  overflowWrap: "break-word",
  //   textOverflow: "ellipsis",
}));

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
              <QueryStatsOutlined />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton onClick={() => handleOpen("groups")}>
            <ListItemIcon>
              <WorkspacesOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Groups" />
            {isOpen("groups") ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={isOpen("groups")} timeout="auto" unmountOnExit>
            <Empty
              loading={isLoading}
              hasData={Boolean(groups?.length)}
              action={
                <Button component={Link} href={`/settings/groups?${EDialogs.Group}`}>
                  Add group
                </Button>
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

          <ListItemButton onClick={() => handleOpen("settings")}>
            <ListItemIcon>
              <SettingsOutlined />
            </ListItemIcon>
            <ListItemText primary="Settings" />
            {isOpen("settings") ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={isOpen("settings")} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {SETTINGS.map((setting) => (
                <ListItemButton
                  key={setting.value}
                  sx={{ pl: 7 }}
                  component={Link}
                  href={`/settings/${setting.value}`}
                  onClick={handleDrawerClose}
                  selected={isActive(`/settings/${setting.value}`)}
                >
                  <ListItemText primary={setting.label} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        </List>
      </SidebarNavMiddle>

      <SidebarNavBottom>
        <Wrapper>
          <Avatar src={user?.image || ""}>{getInitials(user?.name) ?? <PersonOutline />}</Avatar>
          <Box>
            <Typography variant="body2">{user?.name}</Typography>
            <Typography variant="body2" fontSize={12}>
              {user?.email}
            </Typography>
          </Box>
        </Wrapper>
        <Button
          fullWidth
          onClick={() => logOutAction()}
          sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
        >
          <Typography color="text.primary">Logout</Typography>
          <ExitToAppOutlined sx={{ color: (theme) => theme.palette.text.secondary }} />
        </Button>
      </SidebarNavBottom>
    </SidebarNavWrapper>
  );
}
