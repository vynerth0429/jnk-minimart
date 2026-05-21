import { CustomerEdit } from "@/components/customer/CustomerEdit";
import { cn, currencyFormatter, getInitials } from "@/lib/utils";
import { Customer } from "@/types/collection";

export const CustomerItem = ({ customer }: { customer: Customer }) => {
  return (
    <>
      <div
        className={cn(
          "px-4 py-3 flex flex-col gap-4 bg-white shadow rounded-lg",
          {
            "border-l-4 border-l-primary": customer.totalDebt > 0,
          },
        )}
      >
        <section className="flex items-center gap-2">
          <div className="flex-none w-12 h-12 rounder-md flex items-center justify-center bg-tertiary/40 border rounded">
            <span className="text-lg font-medium text-surface-text-variant">
              {getInitials(customer.name)}
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-0.5">
            <span className="text-md font-bold text-surface-text-variant">
              {customer.name}
            </span>

            {customer.phoneNumber ? (
              <span className="text-xs text-surface-text-variant">
                {customer.phoneNumber}
              </span>
            ) : (
              <span className="text-xs text-surface-text-variant italic">
                {"(No phone number)"}
              </span>
            )}
          </div>

          <div className="flex-none">
            <button
              type="button"
              className="btn  btn-primary btn-sm"
              data-overlay={`#overlay-edit-customer-${customer.id}`}
            >
              <span className="icon-[material-symbols--edit-outline] size-4 "></span>
            </button>
          </div>
        </section>

        <div className="divider"></div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <span className="text-sm font-bold">Balance:</span>
            <span
              className={cn(
                "text-sm font-bold ",
                customer.totalDebt > 0
                  ? "text-primary"
                  : "text-surface-text-variant",
              )}
            >
              {currencyFormatter.format(customer.totalDebt)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-xs font-medium text-surface-text-variant">
              View history
            </span>
            <span className="icon-[material-symbols--keyboard-arrow-right]"></span>
          </div>
        </div>

        <CustomerEdit customer={customer} />
      </div>
    </>
  );
};

export const CustomerItemOption = ({
  customer,
  onRemove,
}: {
  customer: Customer;
  onRemove?: (id?: string) => void;
}) => {
  return (
    <section className="w-full flex items-center gap-3">
      <div className="flex-none w-8 h-8 rounder-md flex items-center justify-center bg-tertiary/40 border rounded">
        <span className="text-sm font-medium text-surface-text-variant">
          {getInitials(customer.name)}
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-0.5">
        <span className="text-md font-bold text-surface-text-variant">
          {customer.name}
        </span>
      </div>

      {onRemove && (
        <button
          type="button"
          className="btn btn-text btn-sm"
          onClick={() => onRemove(customer.id)}
        >
          <span className="icon-[material-symbols--close-small-outline] size-8 text-surface-text-variant"></span>
        </button>
      )}
    </section>
  );
};
