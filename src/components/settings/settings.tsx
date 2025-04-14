"use client";

import { TabPanel, TabPanelContent } from "@/components/tab-panel";
import { useQs } from "@/hooks/use-qs";
import { Box } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { Categories } from "./category/categories";
import { Groups } from "./group/groups";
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
  {
    key: "profile",
    value: 0,
    label: "Profile",
    content: (
      <>
        <ProfileImage />
        <ProfileForm />
        <ProfilePasswordForm />
      </>
    ),
  },
  { key: "groups", value: 1, label: "Groups", content: <Groups /> },
  { key: "categories", value: 2, label: "Categories", content: <Categories /> },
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

      {tabs.map((tab) => (
        <TabPanelContent key={tab.key} index={tab.value} value={value}>
          {tab.content}
        </TabPanelContent>
      ))}
    </Box>
  );
}
