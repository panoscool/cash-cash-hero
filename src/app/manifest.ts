import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cash Cash Hero",
    short_name: "CC Hero",
    description:
      "Manage income and expenses, monitor your balance, split costs with others, share spending, and keep budgets in check.",
    start_url: "/dashboard",
    scope: "/",
    id: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    orientation: "portrait",
    theme_color: "#ffffff",
    background_color: "#ffffff",
    lang: "en-US",
    dir: "ltr",
    categories: ["finance", "productivity", "utilities"],
    shortcuts: [
      {
        name: "Dashboard",
        short_name: "Dashboard",
        description: "Go to your dashboard",
        url: "/dashboard",
        icons: [{ src: "/shortcut-dashboard.png", sizes: "96x96", type: "image/png" }],
      },
      {
        name: "Groups",
        short_name: "Groups",
        description: "View your groups",
        url: "/groups",
        icons: [{ src: "/shortcut-workspaces.png", sizes: "96x96", type: "image/png" }],
      },
      {
        name: "Preferences",
        short_name: "Preferences",
        description: "Update your preferences",
        url: "/settings",
        icons: [{ src: "/shortcut-account.png", sizes: "96x96", type: "image/png" }],
      },
    ],
    prefer_related_applications: false,
  };
}
