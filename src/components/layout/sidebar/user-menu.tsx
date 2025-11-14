"use client";

import {
  ExitToAppOutlined,
  FeedbackOutlined,
  PersonOutline,
  SettingsOutlined,
} from "@mui/icons-material";
import {
  Avatar,
  Button,
  Divider,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { useState } from "react";
import ThemeModeSwitcher from "@/components/theme-mode/theme-mode-switcher";
import type { FullUser } from "@/lib/types/user";
import { getInitials } from "@/lib/utils/text-transform";
import { signoutAction } from "@/server/actions/auth";

const SidebarNavBottom = styled(Box)(({ theme }) => ({
  marginBlock: theme.spacing(1),
  paddingInline: theme.spacing(1),
}));

const AvatarWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  flexGrow: 1,
  overflow: "hidden",
  whiteSpace: "initial",
  overflowWrap: "break-word",
}));

const ItemWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
  alignItems: "center",
  minWidth: 200,

  // icon color direct children
  "& > svg": {
    color: "rgba(0, 0, 0, 0.37)",
  },

  ...theme.applyStyles("dark", {
    "& > svg": {
      color: "rgba(255, 255, 255, 0.54)",
    },
  }),
}));

const LinkWrapper = styled(Link)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
  alignItems: "center",
  minWidth: 200,
  textDecoration: "none",

  // icon color
  "& svg": {
    color: "rgba(0, 0, 0, 0.37)",
  },

  ...theme.applyStyles("dark", {
    "& > svg": {
      color: "rgba(255, 255, 255, 0.54)",
    },
  }),
}));

const AnchorWrapper = styled("a")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
  alignItems: "center",
  minWidth: 200,
  textDecoration: "none",

  // icon color
  "& svg": {
    color: "rgba(0, 0, 0, 0.37)",
  },

  ...theme.applyStyles("dark", {
    "& > svg": {
      color: "rgba(255, 255, 255, 0.54)",
    },
  }),
}));

type Props = {
  user: FullUser | null;
  onClose: (e: React.MouseEvent) => void;
};

const UserMenu = ({ user, onClose }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClickListItem = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (e: React.MouseEvent) => {
    setAnchorEl(null);
    onClose(e);
  };

  return (
    <SidebarNavBottom>
      <Button
        fullWidth
        id="user-button"
        data-tour="user-menu"
        aria-haspopup="listbox"
        aria-controls="user-menu"
        aria-label="when user is logged in"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClickListItem}
      >
        <AvatarWrapper>
          <Avatar src={user?.picture || ""}>
            {getInitials(user?.name) ?? <PersonOutline />}
          </Avatar>
          <Box sx={{ textAlign: "left" }}>
            <Typography variant="body2" color="text.primary">
              {user?.name}
            </Typography>
            <Typography variant="body2" fontSize={12} color="text.secondary">
              {user?.email}
            </Typography>
          </Box>
        </AvatarWrapper>
      </Button>

      <Menu
        id="user-menu"
        aria-label="User menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <MenuItem
          disableRipple
          onClick={handleClose}
          sx={{
            "&:hover": { backgroundColor: "transparent", cursor: "default" },
          }}
        >
          <ItemWrapper>
            <Typography color="text.primary">Theme</Typography>
            <ThemeModeSwitcher type="icons" iconSize="small" />
          </ItemWrapper>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleClose}>
          <AnchorWrapper
            href="https://buymeacoffee.com/panoscool"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Typography color="text.primary">Buy me a coffee</Typography>
            <Image
              alt="Buy me a coffee"
              src="/images/bmc-logo-no-background.png"
              priority={true}
              width={20}
              height={20}
            />
          </AnchorWrapper>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <AnchorWrapper
            href="https://forms.gle/Bf8edtDmT2WDWX1T7"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Typography color="text.primary">Feedback</Typography>
            <FeedbackOutlined fontSize="small" />
          </AnchorWrapper>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <LinkWrapper href="/settings">
            <Typography color="text.primary">Settings</Typography>
            <SettingsOutlined fontSize="small" />
          </LinkWrapper>
        </MenuItem>
        <MenuItem
          onClick={async (e) => {
            handleClose(e);
            await signoutAction();
          }}
        >
          <ItemWrapper>
            <Typography color="text.primary">Logout</Typography>
            <ExitToAppOutlined fontSize="small" />
          </ItemWrapper>
        </MenuItem>
      </Menu>
    </SidebarNavBottom>
  );
};

export default UserMenu;
