import { useCart } from "@/context/CartContext";
import { currencyFormatter } from "@/lib/utils";

export const CartCheckOutButton = () => {
  const { productCountOverview } = useCart();

  if (!productCountOverview.selectedCount) {
    return null;
  }

  return (
    <>
      <div className="px-3 py-2.5 flex items-center gap-3 bg-primary rounded-lg shadow">
        <div className="w-12 h-12 flex items-center justify-center bg-tertiary/50 rounded-lg">
          <span className="icon-[material-symbols--shopping-basket-outline] text-white size-6"></span>
        </div>

        <div className="flex-1 flex flex-col ">
          <span className="text-sm text-surface-container">Cart</span>

          <div className="text-white flex items-center gap-1.5">
            <span className="text-md font-bold">{`${productCountOverview.selectedCount} Item${productCountOverview.selectedCount === 1 ? "" : "s"}`}</span>

            <div className="w-1 h-1 rounded-full bg-white"></div>
            <span className="text-md font-bold">
              {currencyFormatter.format(productCountOverview.productSum)}
            </span>
          </div>
        </div>
        <button
          className="btn btn-soft btn-outlined btn-primary btn-sm rounded-full"
          data-overlay="#overlay-manage-cart"
          onClick={() => {}}
        >
          Checkout
        </button>
      </div>
    </>
  );
};
