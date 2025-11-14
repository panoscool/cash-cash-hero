import { CssBaseline } from "@mui/material";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { NotificationProvider } from "@/context/notification-provider";
import theme from "../theme";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Cash Cash Hero",
  description:
    "Manage income and expenses, monitor your balance, split costs with others, share spending, and keep budgets in check.",
  keywords: [
    "transactions",
    "expenses",
    "income",
    "budget",
    "balance",
    "spending",
    "cost splitting",
    "personal finance",
    "finance management",
    "cash cash hero",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#0d1117"
          media="(prefers-color-scheme: dark)"
        />
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <InitColorSchemeScript attribute="class" />
          <ThemeProvider theme={theme} defaultMode="system">
            <CssBaseline enableColorScheme />
            <NotificationProvider>{children}</NotificationProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>

        <GoogleAnalytics gaId="G-1M6Q9MHK17" />
      </body>
    </html>
  );
}
