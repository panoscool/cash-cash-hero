"use client";

import { useAppContext } from "@/context/app-context";
import { update } from "@/hooks/use-service";
import { TransactionSchemaType } from "@/lib/schema/transaction";
import { ServerActionResponse } from "@/lib/types/common";
import {
  createTransactionAction,
  deleteTransactionAction,
  updateTransactionAction,
} from "@/server/actions/transaction";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions(transactionId?: string, cb?: () => void) {
  const { setDialogOpen } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: ServerActionResponse) => {
    if (data.status === "SUCCESS") {
      cb?.();
      setDialogOpen(false);
      mutate((key) => update(key, ["groups", "transactions", "statistics", "settlement"]));
      enqueueSnackbar(data.message, { variant: "success" });
    }
    if (data.status === "ERROR") {
      enqueueSnackbar(data.message, { variant: "error" });
    }
  };

  const onDeleteTransaction = () => {
    if (!transactionId) return;

    if (!confirm(`Are you sure you want to delete this transaction?`)) return;

    startTransition(() => {
      deleteTransactionAction(transactionId)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  const onSubmitUpdate = (data: TransactionSchemaType) => {
    if (!transactionId) return;

    startTransition(() => {
      updateTransactionAction(transactionId, data)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  const onSubmitCreate = (data: TransactionSchemaType) => {
    startTransition(() => {
      createTransactionAction(data)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  return { isPending, onSubmitCreate, onSubmitUpdate, onDeleteTransaction };
}
