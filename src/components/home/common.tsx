import {
  AirportShuttleOutlined,
  AttachMoneyOutlined,
  BarChartOutlined,
  CallSplitOutlined,
  PaymentOutlined,
  ShareOutlined,
} from "@mui/icons-material";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

export const MAX_WIDTH = "lg";
export const SECTION_PADDING_Y = 6;

export const Section = styled(Box)(({ theme }) => ({
  paddingBlock: theme.spacing(SECTION_PADDING_Y),

  [theme.breakpoints.up("md")]: {
    paddingBlock: theme.spacing(SECTION_PADDING_Y * 2),
  },
}));

export const links: { text: string; href: string; variant: "text" | "contained" }[] = [
  { text: "Sign In", href: "/sign-in", variant: "text" },
  { text: "Get Started", href: "/sign-up", variant: "contained" },
];

export const features = [
  {
    icon: <PaymentOutlined />,
    title: "Expense Tracking",
    description:
      "Create, edit, update, and delete expenses with ease. Categorize and tag for better organization.",
  },
  {
    icon: <AttachMoneyOutlined />,
    title: "Income Management",
    description: "Track multiple income sources and get a clear picture of your cash flow.",
  },
  {
    icon: <ShareOutlined />,
    title: "Group Sharing",
    description: "Share expenses with group members for household, trips, or projects.",
  },
  {
    icon: <CallSplitOutlined />,
    title: "Split Expenses",
    description: "Split costs based on percentages or custom amounts among group members.",
  },
  {
    icon: <BarChartOutlined />,
    title: "Advanced Analytics",
    description: "Visualize spending patterns and track progress toward financial goals.",
  },
  {
    icon: <AirportShuttleOutlined />,
    title: "Vehicle Tracking",
    description: "Track maintenance, fuel costs, and service history for your vehicles.",
  },
];

export const faq = [
  {
    title: "Is my data shared with third parties?",
    content:
      "Your data isn’t shared with third-party services and is only used to support the features of the app.",
  },
  {
    title: "How is this service funded if it's free?",
    content:
      "The app is free to use. Some users choose to support it through optional donations. While there are no premium features at the moment, additional options may be introduced in the future. The core tools will remain free.",
  },
  {
    title: "Can I use the app on multiple devices?",
    content:
      "Yes, the app works across multiple devices. Your data stays in sync whether you're using a phone, tablet, or computer.",
  },
  {
    title: "How does this app compare to other financial tools?",
    content:
      "Many financial apps offer similar features, but this one focuses on simplicity and ease of use. It’s a lightweight tool for tracking spending—without the complexity, and without needing to connect a bank account or share sensitive information.",
  },
];
