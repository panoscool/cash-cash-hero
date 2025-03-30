"use client";

import { ProfilePreferences } from "./preferences";
import { ProfileImage } from "./profile/profile-image/profile-image";
import { ProfileForm } from "./profile/profile-name-email/profile-name-email";
import { TabPanel, TabPanelContent } from "@/components/tab-panel";
import { Box } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useState } from "react";
import { ProfilePasswordForm } from "./profile/profile-password/profile-password";
import { Groups } from "./group/groups";
import { Categories } from "./category/categories";

const TabsBg = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(4),
  marginBottom: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.main, 0.03),

  ...theme.applyStyles("dark", {
    backgroundColor: alpha(theme.palette.primary.main, 0.5),
  }),
}));

const tabs = [
  { value: 0, label: "Profile" },
  { value: 1, label: "Preferences" },
  { value: 2, label: "Groups" },
  { value: 3, label: "Categories" },
];

export default function Settings() {
  const [value, setValue] = useState(0);

  return (
    <Box>
      <TabsBg>
        <TabPanel
          variant="scrollable"
          scrollButtons="auto"
          tabs={tabs}
          value={value}
          setValue={setValue}
        />
      </TabsBg>

      <TabPanelContent index={0} value={value}>
        <ProfileImage />
        <ProfileForm />
        <ProfilePasswordForm />
      </TabPanelContent>
      <TabPanelContent index={1} value={value}>
        <ProfilePreferences />
      </TabPanelContent>
      <TabPanelContent index={2} value={value}>
        <Groups />
      </TabPanelContent>
      <TabPanelContent index={3} value={value}>
        <Categories />
      </TabPanelContent>
    </Box>
  );
}
