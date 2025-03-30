"use client";

import { ModalDialog } from "@/components/modal-dialog";
import { useGroup } from "@/hooks/use-service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MembersForm } from "./members-form";
import { EDialogs } from "@/lib/types/common";

export function MembersDialog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data: group } = useGroup(searchParams.get(EDialogs.Member));

  const handleClose = () => {
    router.push(pathname);
  };
  const open = searchParams.has(EDialogs.Member);

  return (
    <ModalDialog title="Members" open={open} onClose={handleClose}>
      <MembersForm group={group} />
    </ModalDialog>
  );
}
