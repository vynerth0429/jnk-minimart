import { CustomerItemOption } from "@/components/customer/CustomerItem";
import { ProductItemCart } from "@/components/product/ProductItem";
import { useCart } from "@/context/CartContext";
import { cn, currencyFormatter } from "@/lib/utils";

export const CartManage = () => {
  const {
    productCountOverview,
    productList,
    cartCustomers,
    cartCustomer,
    updateCustomerId,
    paymentOption,
    setPaymentOption,
  } = useCart();

  return (
    <div
      id="overlay-manage-cart"
      className="w-full max-w-full overlay overlay-open:translate-x-0 drawer drawer-end hidden justify-start bg-surface-content"
      role="dialog"
      tabIndex={-1}
    >
      <div className="px-2 h-14 flex-none flex items-center gap-2 bg-surface-container shadow">
        <button
          type="button"
          className="btn btn-text btn-circle btn-sm text-primary"
          aria-label="Close"
          data-overlay="#overlay-manage-cart"
        >
          <span className="icon-[material-symbols--arrow-left-alt] size-8"></span>
        </button>

        <span className="text-primary text-lg font-bold">Manage Cart</span>
      </div>
      <div className="px-4 pt-4 pb-48 min-h-screen flex flex-col gap-4 overflow-auto">
        <section className="flex items-center justify-between w-full">
          <span className="font-bold text-xl">Current Order</span>
          <div className="px-2 py-0.5 flex items-center bg-secondary rounded-2xl">
            <span className="text-xs text-white font-bold">
              {`${productCountOverview.selectedCount} Item${productCountOverview.selectedCount === 1 ? "" : "s"} selected`}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          {productList.map((product) => (
            <ProductItemCart key={product.id} product={product} />
          ))}
        </section>

        <section className="px-4 py-4 flex flex-col gap-3 rounded-lg bg-white shadow ">
          <span className="text-sm uppercase font-bold text-surface-text-variant">
            Customer Assignment
          </span>

          <div className="dropdown relative inline-flex">
            <button
              id="dropdown-footer"
              type="button"
              className="w-full dropdown-toggle btn-outline btn btn-primary"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="Dropdown"
            >
              Select customer
              <span className="icon-[tabler--chevron-down] dropdown-open:rotate-180 size-4"></span>
            </button>
            <ul
              className="dropdown-menu dropdown-open:opacity-100 hidden min-w-60"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="dropdown-footer"
            >
              {cartCustomers.map((customer) => (
                <li
                  key={customer.id}
                  onClick={() => {
                    updateCustomerId(customer.id);
                  }}
                >
                  <a className="dropdown-item px-2" href="#">
                    <CustomerItemOption customer={customer} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {cartCustomer && (
            <div className="pl-3 py-3 w-full flex bg-surface-container/30 rounded-lg border border">
              <CustomerItemOption
                customer={cartCustomer}
                onRemove={() => updateCustomerId(undefined)}
              />
            </div>
          )}
        </section>

        <section className="px-4 py-4 flex flex-col gap-4 rounded-lg bg-white shadow ">
          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold text-surface-text-variant">
              Payment Summary
            </span>
            <section className="flex items-center justify-between">
              <span className="text-lg">Total</span>
              <span className="text-2xl font-bold text-primary">{`${currencyFormatter.format(productCountOverview.productSum)}`}</span>
            </section>
          </div>

          <div className="divider"></div>

          <span className="text-sm uppercase font-bold text-surface-text-variant">
            Payment Method
          </span>

          <section className="px-1.5 py-1.5 flex items-center gap-2 rounded-xl bg-surface-container">
            <div
              className={cn(
                "py-3 flex-1 flex flex-col items-center gap-1 rounded-xl",
                {
                  "bg-white": paymentOption === "cash",
                  "text-primary": paymentOption === "cash",
                  "opacity-50": paymentOption !== "cash",
                },
              )}
              onClick={() => setPaymentOption("cash")}
            >
              <span className="icon-[material-symbols--money-range-outline] size-6"></span>
              <span
                className={cn("text-sm", {
                  "font-bold": paymentOption === "cash",
                })}
              >
                Cash
              </span>
            </div>
            <div
              className={cn(
                "py-3 flex-1 flex flex-col items-center gap-1 rounded-xl",
                {
                  "bg-white": paymentOption === "credit",
                  "text-primary": paymentOption === "credit",
                  "opacity-50": paymentOption !== "credit",
                },
              )}
              onClick={() => setPaymentOption("credit")}
            >
              <span className="icon-[material-symbols--credit-score-outline] size-6"></span>
              <span
                className={cn("text-sm", {
                  "font-bold": paymentOption === "credit",
                })}
              >
                Utang
              </span>
            </div>
          </section>
        </section>
      </div>

      <div className="fixed bottom-[calc(env(safe-area-inset-bottom))] left-0 right-0 px-4 py-4 flex flex-col gap-4 bg-white shadow ">
        <button className="w-full btn btn-primary btn-lg">
          <span className="icon-[material-symbols--check-circle-outline] size-6"></span>
          Confirm Purchase
        </button>
      </div>
    </div>
  );
};
