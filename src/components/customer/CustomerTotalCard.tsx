import { useCustomer } from "@/context/CustomerContext";

export const CustomerTotalCard = () => {
  const { customerOverview } = useCustomer();

  return (
    <div className="px-4 py-3 bg-white rounded-2xl flex flex-col justify-between gap-2 shadow  border-l-4 border-l-surface-text-variant/20">
      <div className="flex flex-col">
        <span className="uppercase text-xs font-bold text-surface-text-variant">
          Total Customers
        </span>
        <span className="text-xs text-surface-text-variant">{`${customerOverview.active} active`}</span>
      </div>

      <div className="flex">
        <span className="text-xl font-bold text-surface-text">
          {customerOverview.total}
        </span>
      </div>
    </div>
  );
};
