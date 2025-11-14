import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { refreshData } from "./use-service";

type ActionOptions = {
  onSuccess?: () => void;
  onError?: () => void;
  refreshKeys?: string[];
};

function runOnStatus(
  status: ServerActionResponse["status"],
  message: string,
  cb?: ActionOptions,
) {
  switch (status) {
    case "SUCCESS":
      cb?.onSuccess?.();
      if (cb?.refreshKeys?.length) {
        refreshData(cb.refreshKeys);
      }
      enqueueSnackbar(message, { variant: "success" });
      break;
    case "ERROR":
      cb?.onError?.();
      enqueueSnackbar(message, { variant: "error" });
      break;
    default:
      break;
  }
}

export const useAction = () => {
  const [isPending, startTransition] = useTransition();

  function runAction<T extends unknown[]>(
    action: (...args: T) => Promise<ServerActionResponse>,
    args: [...T],
    options?: ActionOptions,
  ) {
    startTransition(() => {
      action(...args)
        .then((res) => runOnStatus(res.status, res.message, options))
        .catch((err) => {
          const { message } = handleError(err) ?? {
            message: "Unexpected error",
          };
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  }

  return [isPending, runAction] as const;
};
