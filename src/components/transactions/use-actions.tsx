"use client";

import {
  createTransactionAction,
  deleteTransactionAction,
  updateTransactionAction,
} from "@/server/actions/transaction";
import { useAppContext } from "@/context/app-context";
import { useQs } from "@/hooks/use-qs";
import { TransactionSchemaType } from "@/lib/schema/transaction";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions(transactionId?: string) {
  const { qs } = useQs();
  const router = useRouter();
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: { success?: string; error?: string }) => {
    if (data.success) {
      mutate(`/api/transactions`);
      router.push(qs({ transaction: undefined }), { scroll: false });

      enqueueNotification({
        message: data.success,
        options: { variant: "success" },
      });
    }
    if (data.error) {
      enqueueNotification({
        message: data.error,
        options: { variant: "error" },
      });
    }
  };

  const onDeleteTransaction = () => {
    if (!transactionId) return;

    const userConfirmed = confirm(`Are you sure you want to delete this transaction?`);

    if (!userConfirmed) return;

    startTransition(() => {
      deleteTransactionAction(transactionId)
        .then((res) => {
          handleResponse(res);
        })
        .catch((error) => {
          console.error(error);
          enqueueNotification({
            message: "Something went wrong. Please try again.",
            options: { variant: "error" },
          });
        });
    });
  };

  const onSubmitUpdate = (data: TransactionSchemaType) => {
    if (!transactionId) return;

    updateTransactionAction(transactionId, data)
      .then((res) => {
        handleResponse(res);
      })
      .catch((error) => {
        console.error(error);
        enqueueNotification({
          message: "Something went wrong. Please try again.",
          options: { variant: "error" },
        });
      });
  };

  const onSubmitCreate = (data: TransactionSchemaType) => {
    createTransactionAction(data)
      .then((res) => {
        handleResponse(res);
      })
      .catch((error) => {
        console.error(error);
        enqueueNotification({
          message: "Something went wrong. Please try again.",
          options: { variant: "error" },
        });
      });
  };

  return { isPending, onSubmitCreate, onSubmitUpdate, onDeleteTransaction };
}
