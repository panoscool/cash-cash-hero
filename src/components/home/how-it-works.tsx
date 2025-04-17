import { Box, Container } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useState } from "react";
import { TabPanel, TabPanelContent } from "../tab-panel";
import { MAX_WIDTH, Section } from "./common";
import { HowItWorksPanel } from "./how-it-works-panel";

const TabsBg = styled(Box)(({ theme }) => ({
  paddingBlock: "2px",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.main, 0.03),
}));

const tabs = [
  { value: 0, label: "Track Expenses" },
  { value: 1, label: "Split Costs" },
  { value: 2, label: "Choose Currency" },
  { value: 3, label: "Analyze" },
];

export const HowItWorksSection = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Section id="how-it-works" sx={{ bgcolor: "background.paper" }}>
      <Container maxWidth={MAX_WIDTH} component="section">
        <TabsBg>
          <TabPanel
            variant="scrollable"
            scrollButtons="auto"
            tabs={tabs}
            value={value}
            onChange={handleChange}
          />
        </TabsBg>

        <TabPanelContent value={value} index={0}>
          <HowItWorksPanel
            imageSrc="/tab-1.png"
            title="Effortlessly track your expenses"
            subtitle="Add expenses on the go with our web-based app. Categorize and keep
              everything organized in one place."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={1}>
          <HowItWorksPanel
            imageSrc="/tab-2.png"
            title="Split expenses fairly with anyone"
            subtitle="Share expenses with roommates, family, or friends and split costs based on
                percentages."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={2}>
          <HowItWorksPanel
            imageSrc="/tab-3.png"
            title="Convert across different currencies"
            subtitle="Handle income and expenses in multiple currencies, with simple conversion options."
          />
        </TabPanelContent>
        <TabPanelContent value={value} index={3}>
          <HowItWorksPanel
            imageSrc="/tab-4.png"
            title="Gain insights with analytics"
            subtitle="Visualize your spending patterns and identify areas for improvement."
          />
        </TabPanelContent>
      </Container>
    </Section>
  );
};
