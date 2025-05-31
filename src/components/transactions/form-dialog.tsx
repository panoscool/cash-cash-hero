import { TransactionForm } from "@/components/transactions/form";
import { useQs } from "@/hooks/use-qs";
import { useTransaction } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { FormDialog } from "../form-dialog";
import Loading from "../loading";

export function TransactionFormDialog() {
  const { query } = useQs<{ form?: string }>();
  const { id, fm } = parseFormQuery(query);
  const isTransactionForm = fm === "transaction";

  const { data: transaction, isLoading } = useTransaction(isTransactionForm ? id : null);

  return (
    <FormDialog form="transaction" title={id ? "Edit transaction" : "Add transaction"}>
      {isLoading ? <Loading /> : <TransactionForm transaction={transaction} />}
    </FormDialog>
  );
}
