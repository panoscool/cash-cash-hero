"use client";

import { useQs } from "@/hooks/use-qs";
import { TransactionSchemaType } from "@/lib/schema/transaction";
import { ServerActionResponse } from "@/lib/types/common";
import {
  createTransactionAction,
  deleteTransactionAction,
  updateTransactionAction,
} from "@/server/actions/transaction";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions(transactionId?: string) {
  const { qs } = useQs();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: ServerActionResponse) => {
    if (data.status === "SUCCESS") {
      router.replace(qs({ form: undefined }), { scroll: false });
      mutate(
        (key) => Array.isArray(key) && ["transactions", "statistics"].some((k) => key.includes(k))
      );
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

    updateTransactionAction(transactionId, data)
      .then((res) => {
        handleResponse(res);
      })
      .catch((err) => {
        console.error(err);
        enqueueSnackbar(err.message, { variant: "error" });
      });
  };

  const onSubmitCreate = (data: TransactionSchemaType) => {
    createTransactionAction(data)
      .then((res) => {
        handleResponse(res);
      })
      .catch((err) => {
        console.error(err);
        enqueueSnackbar(err.message, { variant: "error" });
      });
  };

  return { isPending, onSubmitCreate, onSubmitUpdate, onDeleteTransaction };
}
