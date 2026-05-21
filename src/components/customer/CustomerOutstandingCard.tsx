import { useCustomer } from "@/context/CustomerContext";
import { currencyFormatter } from "@/lib/utils";

export const CustomerOutstandingCard = () => {
  const { totalDebtOverview } = useCustomer();

  return (
    <div className="px-4 py-3 bg-tertiary/60 rounded-2xl flex flex-col justify-between gap-2 shadow border-l-4 border-l-primary">
      <div className="flex flex-col">
        <span className="uppercase text-xs font-bold text-surface-text-variant">
          Utang
        </span>
        <span className="text-xs text-surface-text-variant">{`${totalDebtOverview.customerCount} customer${totalDebtOverview.customerCount === 1 ? "" : "s"}`}</span>
      </div>

      <div className="flex">
        <span className="text-xl font-bold text-primary">
          {currencyFormatter.format(totalDebtOverview.total)}
        </span>
      </div>
    </div>
  );
};
