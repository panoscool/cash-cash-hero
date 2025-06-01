"use client";

import { useQs } from "@/hooks/use-qs";
import { GroupSchemaType } from "@/lib/schema/group";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { createGroupAction, deleteGroupAction, updateGroupAction } from "@/server/actions/group";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { mutate } from "swr";

export function useActions() {
  const { qs } = useQs();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleResponse = (data: ServerActionResponse) => {
    if (data.status === "SUCCESS") {
      router.replace(qs({ form: undefined }), { scroll: false });
      mutate((key) => Array.isArray(key) && key.includes("groups"));
      enqueueSnackbar(data.message, { variant: "success" });
    }
    if (data.status === "ERROR") {
      enqueueSnackbar(data.message, { variant: "error" });
    }
  };

  const onDeleteGroup = (groupId: string) => {
    if (!groupId) return;

    if (
      !confirm("Are you sure you want to delete this group and all the associated transactions?")
    ) {
      return;
    }

    startTransition(() => {
      deleteGroupAction(groupId)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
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
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const onSubmitCreate = (data: GroupSchemaType) => {
    startTransition(() => {
      createGroupAction(data)
        .then((res) => {
          handleResponse(res);
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  return { isPending, onDeleteGroup, onSubmitUpdate, onSubmitCreate };
}
