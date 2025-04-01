"use client";

import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/server/actions/category";
import { useAppContext } from "@/context/app-context";
import { useQs } from "@/hooks/use-qs";
import { CategorySchemaType } from "@/lib/schema/category";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions() {
  const { qs } = useQs();
  const router = useRouter();
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: { success?: string; error?: string }) => {
    if (data.success) {
      mutate(`/api/categories`);
      router.push(qs({ category: undefined }), { scroll: false });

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

  const onDeleteCategory = (categoryId: string) => {
    if (!categoryId) return;

    const userConfirm = confirm("Are you sure you want to delete this category?");

    if (!userConfirm) return;

    startTransition(() => {
      deleteCategoryAction(categoryId)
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

  const onSubmitUpdate = (categoryId: string, data: CategorySchemaType) => {
    if (!categoryId) return;

    startTransition(() => {
      updateCategoryAction(categoryId, data)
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

  const onSubmitCreate = (data: CategorySchemaType) => {
    startTransition(() => {
      createCategoryAction(data)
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

  return { isPending, onSubmitUpdate, onSubmitCreate, onDeleteCategory };
}
