import { Box, Container } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { useState } from "react";
import { TabPanel, TabPanelContent } from "../tab-panel";
import { MAX_WIDTH, SECTION_PADDING_Y } from "./common";
import { HowItWorksPanel } from "./how-it-works-panel";

const Section = styled("section")(({ theme }) => ({
  paddingBlock: theme.spacing(SECTION_PADDING_Y),
  backgroundColor: theme.palette.background.default,

  [theme.breakpoints.up("md")]: {
    paddingBlock: theme.spacing(SECTION_PADDING_Y * 2),
  },
}));

const TabsBg = styled(Box)(({ theme }) => ({
  paddingBlock: "2px",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.main, 0.03),
}));

const tabs = [
  { value: 0, label: "Track Expenses" },
  { value: 1, label: "Split Costs" },
  { value: 2, label: "Set Budgets" },
  { value: 3, label: "Analyze" },
];

export const HowItWorksSection = () => {
  const [value, setValue] = useState(0);

  return (
    <Section id="how-it-works">
      <Container maxWidth={MAX_WIDTH}>
        <TabsBg>
          <TabPanel
            variant="scrollable"
            scrollButtons="auto"
            tabs={tabs}
            value={value}
            setValue={setValue}
          />
        </TabsBg>

        <TabPanelContent value={value} index={0}>
          <HowItWorksPanel
            title="Effortlessly track your expenses"
            subtitle="Add expenses on the go with our web-based app. Categorize and keep
              everything organized in one place."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={1}>
          <HowItWorksPanel
            title="Split expenses fairly with anyone"
            subtitle="Share expenses with roommates, family, or friends and split costs based on
                percentages."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={2}>
          <HowItWorksPanel
            title="Smart budgeting that adapts to you"
            subtitle="Create budgets based on your income and expenses, or set manual limits for different
              groups."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={3}>
          <HowItWorksPanel
            title="Gain insights with analytics"
            subtitle="Visualize your spending patterns and identify areas for improvement."
          />
        </TabPanelContent>
      </Container>
    </Section>
  );
};
