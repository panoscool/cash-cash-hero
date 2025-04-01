"use client";

import { createGroupAction, deleteGroupAction, updateGroupAction } from "@/server/actions/group";
import { useAppContext } from "@/context/app-context";
import { useQs } from "@/hooks/use-qs";
import { GroupSchemaType } from "@/lib/schema/group";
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
      mutate(`/api/groups`);
      router.push(qs({ form: undefined }), { scroll: false });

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

  const onDeleteGroup = (groupId: string) => {
    if (!groupId) return;

    const userConfirm = confirm(
      "Are you sure you want to delete this group and all the associated transactions?"
    );

    if (!userConfirm) return;

    startTransition(() => {
      deleteGroupAction(groupId)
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

  const onSubmitUpdate = (groupId: string, data: GroupSchemaType) => {
    if (!groupId) return;

    startTransition(() => {
      updateGroupAction(groupId, data)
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

  const onSubmitCreate = (data: GroupSchemaType) => {
    startTransition(() => {
      createGroupAction(data)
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

  return { isPending, onDeleteGroup, onSubmitUpdate, onSubmitCreate };
}
