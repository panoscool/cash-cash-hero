import { TransactionForm } from "@/components/transactions/form";
import { useTransaction } from "@/hooks/use-service";
import { EDialogs } from "@/lib/types/common";
import { useSearchParams } from "next/navigation";
import { FormDialog } from "../form-dialog";

export function TransactionFormDialog() {
  const searchParams = useSearchParams();
  const { data: transaction } = useTransaction(searchParams.get(EDialogs.Transaction));

  return (
    <FormDialog form="transaction" title="Add transaction">
      <TransactionForm transaction={transaction} />
    </FormDialog>
  );
}
