"use client";

import { useGroup } from "@/hooks/use-service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MembersForm } from "./members-form";
import { EDialogs } from "@/lib/types/common";
import { FormDialog } from "@/components/form-dialog";

export function MembersDialog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data: group } = useGroup(searchParams.get(EDialogs.Member));

  const handleClose = () => {
    router.push(pathname);
  };

  return (
    <FormDialog title="Members" form="members" onClose={handleClose}>
      <MembersForm group={group} />
    </FormDialog>
  );
}
