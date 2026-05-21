import { CustomerCreate } from "@/components/customer/CustomerCreate";
import { CustomerList } from "@/components/customer/CustomerList";
import { CustomerOutstandingCard } from "@/components/customer/CustomerOutstandingCard";
import { CustomerTotalCard } from "@/components/customer/CustomerTotalCard";
import PageLayout from "@/components/PageLayout";

export default function CustomerPage() {
  return (
    <PageLayout>
      <div className="w-full h-full px-4 pt-4 pb-12 flex flex-col">
        <section className="flex flex-col gap-2">
          <section className="flex flex-col">
            <span className="font-bold text-xl">Customer Directory</span>
            <span className="text-sm text-surface-text-variant">
              Browse and manage your clients
            </span>
          </section>
        </section>

        <section className="pt-4 grid grid-cols-2 gap-4">
          <CustomerTotalCard />
          <CustomerOutstandingCard />
        </section>

        <section className="pt-8">
          <button
            type="button"
            className="btn btn-primary w-full"
            data-overlay="#overlay-create-customer"
          >
            + New Customer
          </button>
        </section>

        <section className="pt-4 grid grid-cols-1 gap-3">
          <CustomerList />
        </section>

        <CustomerCreate />
      </div>
    </PageLayout>
  );
}
