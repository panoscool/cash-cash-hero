import type { SxProps, TabsProps } from "@mui/material";
import { Box, Tab, Tabs } from "@mui/material";

type TabPanelContentProps = {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
  sx?: SxProps;
};

export function TabPanelContent(props: TabPanelContentProps) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      id={`tabpanel-${index}`}
      hidden={value !== index}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && children}
    </Box>
  );
}

type TabPanelProps = {
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
  tabs: {
    value: number;
    label: string | React.ReactNode;
    icon?: React.JSX.Element;
  }[];
};

export function a11yProps(index: number) {
  return {
    id: `tab-${index}`,
    "aria-controls": `tabpanel-${index}`,
  };
}

export function TabPanel({
  value,
  onChange,
  tabs,
  ...rest
}: TabPanelProps & TabsProps) {
  return (
    <Tabs
      value={value}
      onChange={onChange}
      aria-label="content with tabs"
      {...rest}
    >
      {tabs.map((tab) => (
        <Tab
          key={`tab-${tab.value}`}
          label={tab.label}
          icon={tab.icon}
          iconPosition="start"
          {...a11yProps(tab.value)}
          sx={{ textTransform: "none" }}
        />
      ))}
    </Tabs>
  );
}
