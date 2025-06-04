"use client";

import { update } from "@/hooks/use-service";
import { CategorySchemaType } from "@/lib/schema/category";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/server/actions/category";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions(cb?: () => void) {
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: ServerActionResponse) => {
    if (data.status === "SUCCESS") {
      cb?.();
      mutate((key) => update(key, ["categories"]));
      enqueueSnackbar(data.message, { variant: "success" });
    }
    if (data.status === "ERROR") {
      enqueueSnackbar(data.message, { variant: "error" });
    }
  };

  const onDeleteCategory = (categoryId: string) => {
    if (!categoryId) return;

    if (!confirm("Are you sure you want to delete this category?")) return;

    startTransition(() => {
      deleteCategoryAction(categoryId)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const onSubmitUpdate = (categoryId: string, data: CategorySchemaType) => {
    if (!categoryId) return;

    startTransition(() => {
      updateCategoryAction(categoryId, data)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const onSubmitCreate = (data: CategorySchemaType) => {
    startTransition(() => {
      createCategoryAction(data)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  return { isPending, onSubmitUpdate, onSubmitCreate, onDeleteCategory };
}
