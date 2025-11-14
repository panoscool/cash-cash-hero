import type { Metadata } from "next";
import Transactions from "@/components/transactions/transactions";

export const metadata: Metadata = {
  title: "Transactions",
};

const GroupPage = (props: PageProps<"/groups/[group_id]">) => {
  return <Transactions params={props.params} />;
};

export default GroupPage;
