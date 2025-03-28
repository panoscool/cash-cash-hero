import { useAppContext } from "@/context/app-context";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";

export function useNotification() {
  const { enqueueSnackbar } = useSnackbar();
  const [displayed, setDisplayed] = useState<number[]>([]);
  const { notifications, removeNotification } = useAppContext();

  useEffect(() => {
    let timer: NodeJS.Timeout;

    for (const notification of notifications) {
      timer = setTimeout(() => {
        // If notification already displayed, abort
        if (displayed.indexOf(notification.options.key) >= 0) return;

        // Display notification using notistack
        enqueueSnackbar(notification.message, notification.options);

        // Add notification's key to the local state
        setDisplayed([...displayed, notification.options.key]);

        // Dispatch action to remove the notification from the global state
        removeNotification(notification.options.key);
      }, 5);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [displayed, enqueueSnackbar, notifications, removeNotification]);
}
