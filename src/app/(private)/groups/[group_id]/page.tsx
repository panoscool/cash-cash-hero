import Transactions from "@/components/transactions/transactions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transactions",
};

const GroupPage = ({ params }: { params: Promise<{ group_id: string }> }) => {
  return <Transactions params={params} />;
};

export default GroupPage;
