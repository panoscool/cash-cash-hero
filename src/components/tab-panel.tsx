import { Box, Tab, Tabs } from "@mui/material";
import type { SxProps, TabsProps } from "@mui/material";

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
  setValue: React.Dispatch<React.SetStateAction<number>>;
  tabs: { value: number; label: string }[];
};

export function a11yProps(index: number) {
  return {
    id: `tab-${index}`,
    "aria-controls": `tabpanel-${index}`,
  };
}

export function TabPanel({ value, setValue, tabs, ...rest }: TabPanelProps & TabsProps) {
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="content with tabs" {...rest}>
      {tabs.map((tab) => (
        <Tab
          key={`tab-${tab.value}`}
          label={tab.label}
          {...a11yProps(tab.value)}
          sx={{ textTransform: "none" }}
        />
      ))}
    </Tabs>
  );
}
