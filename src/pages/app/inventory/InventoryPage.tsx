import { ProductCreate } from "@/components/product/ProductCreate";
import { ProductList } from "@/components/product/ProductList";
import PageLayout from "@/components/PageLayout";

export default function InventoryPage() {
  return (
    <PageLayout>
      <div className="w-full h-full px-4 pt-4 pb-12 flex flex-col">
        <section className="flex flex-col gap-2">
          <section className="flex flex-col">
            <span className="font-bold text-xl">Product Inventory</span>
            <span className="text-sm text-surface-text-variant ">
              Manage your products here
            </span>
          </section>
        </section>

        <section className="pt-4">
          <button
            type="button"
            className="btn btn-primary w-full"
            data-overlay="#overlay-create-product"
          >
            + New Product
          </button>
        </section>

        <section className="pt-4 grid grid-cols-1 gap-3">
          <ProductList />
        </section>

        <ProductCreate />
      </div>
    </PageLayout>
  );
}
