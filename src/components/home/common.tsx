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

export const faqs = [
  {
    question: "How does expense splitting work?",
    answer:
      "You can assign a percentage split to each member in a group, and the app will automatically calculate who owes what.",
  },
  {
    question: "Can I use the app for both personal and group expenses?",
    answer:
      "Absolutely! The app is designed to manage both personal finances and shared group expenses. You can keep some transactions private while sharing others with specific groups.",
  },
  {
    question: "Can I use the app on multiple devices?",
    answer: "Yes, your data stays in sync across all your devices—phone, tablet, or computer.",
  },
  {
    question: "How does the vehicle service tracking feature work?",
    answer:
      "You can log and track vehicle maintenance activities, including oil changes, tire rotations, inspections, and more. Each entry lets you record dates, costs, and notes for future reference.",
  },
  {
    question: "How is this service funded if it's free?",
    answer:
      "The app is free to use and supported by optional donations from users who want to contribute. There are no premium features right now, but any future upgrades will not compromise access to core tools, which will always remain free.",
  },
  {
    question: "Is my data shared with third parties?",
    answer:
      "No. Your data is not shared with third parties and is only used to provide and improve features within the app.",
  },
  {
    question: "How does this app compare to other financial tools?",
    answer:
      "Unlike many financial apps, this one focuses on simplicity and privacy. There’s no need to connect a bank account or share sensitive information—just a lightweight way to track spending and shared costs.",
  },
];
