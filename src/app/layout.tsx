import { NotificationProvider } from "@/context/notification-provider";
import { CssBaseline } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import theme from "../theme";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Cash Cash Hero",
  description: "A simple and effective financial management app.",
  keywords: ["cash", "hero", "finance management", "expenses", "income", "budget"],
  icons: [
    {
      rel: "icon",
      type: "image/svg+xml",
      url: "/favicon.svg",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider>
          <InitColorSchemeScript attribute="class" />
          <ThemeProvider theme={theme} defaultMode="system">
            <CssBaseline enableColorScheme />
            <NotificationProvider>{children}</NotificationProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>

        <Analytics />
        <GoogleAnalytics gaId="G-62X7QWCRJE" />
      </body>
    </html>
  );
}
