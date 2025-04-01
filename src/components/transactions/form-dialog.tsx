import { TransactionForm } from "@/components/transactions/form";
import { useQs } from "@/hooks/use-qs";
import { useTransaction } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { FormDialog } from "../form-dialog";

export function TransactionFormDialog() {
  const { query } = useQs();
  const transactionId = parseFormQuery(query).id;

  const { data: transaction } = useTransaction(transactionId);

  return (
    <FormDialog form="transaction" title="Add transaction">
      <TransactionForm transaction={transaction} />
    </FormDialog>
  );
}
