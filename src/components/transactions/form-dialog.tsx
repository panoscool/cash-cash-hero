import { TransactionForm } from "@/components/transactions/form";
import { useQs } from "@/hooks/use-qs";
import { useTransaction } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { FormDialog } from "../form-dialog";
import Loading from "../loading";

export function TransactionFormDialog() {
  const { query } = useQs();
  const transactionId = parseFormQuery(query).id;

  const { data: transaction, isLoading } = useTransaction(transactionId);

  return (
    <FormDialog form="transaction" title="Add transaction">
      {isLoading ? <Loading /> : <TransactionForm transaction={transaction} />}
    </FormDialog>
  );
}
