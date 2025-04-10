"use client";

import { useQs } from "@/hooks/use-qs";
import { CategorySchemaType } from "@/lib/schema/category";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/server/actions/category";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions() {
  const { qs } = useQs();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: { success?: string; error?: string }) => {
    if (data.success) {
      mutate(`/api/categories`);
      router.push(qs({ form: undefined }), { scroll: false });
      enqueueSnackbar(data.success, { variant: "success" });
    }
    if (data.error) {
      enqueueSnackbar(data.error, { variant: "error" });
    }
  };

  const onDeleteCategory = (categoryId: string) => {
    if (!categoryId) return;

    const userConfirm = confirm("Are you sure you want to delete this category?");

    if (!userConfirm) return;

    startTransition(() => {
      deleteCategoryAction(categoryId)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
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
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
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
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  return { isPending, onSubmitUpdate, onSubmitCreate, onDeleteCategory };
}
