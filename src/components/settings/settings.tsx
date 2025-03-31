"use client";

import { TabPanel, TabPanelContent } from "@/components/tab-panel";
import { useQs } from "@/hooks/use-qs";
import { Box } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { Categories } from "./category/categories";
import { Groups } from "./group/groups";
import { ProfilePreferences } from "./preferences/preferences";
import { ProfileImage } from "./profile/profile-image/profile-image";
import { ProfileForm } from "./profile/profile-name-email/profile-name-email";
import { ProfilePasswordForm } from "./profile/profile-password/profile-password";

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
  { key: "profile", value: 0, label: "Profile" },
  { key: "preferences", value: 1, label: "Preferences" },
  { key: "groups", value: 2, label: "Groups" },
  { key: "categories", value: 3, label: "Categories" },
];

export default function Settings() {
  const router = useRouter();
  const { query, qs } = useQs();

  const value = tabs.find((tab) => tab.key === query.tab)?.value ?? 0;

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    const newTab = tabs.find((tab) => tab.value === newValue)?.key;
    router.push(qs({ tab: newTab }));
  };

  return (
    <Box>
      <TabsBg>
        <TabPanel
          variant="scrollable"
          scrollButtons="auto"
          tabs={tabs}
          value={value}
          onChange={handleChange}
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
