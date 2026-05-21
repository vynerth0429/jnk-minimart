import { CartCheckOutButton } from "@/components/cart/CartCheckOutButton";
import { CartManage } from "@/components/cart/CartManage";
import { ProductListDashboard } from "@/components/product/ProductListDashboard";
import { useAuth } from "@/context/AuthContext";
import PageLayout from "@/components/PageLayout";

export default function HomePage() {
  const { loading } = useAuth();

  if (loading) return <p>Checking access...</p>;

  return (
    <PageLayout>
      <main className="w-full px-4 pt-4 pb-24 flex flex-col">
        <ProductListDashboard />

        <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+80px)] left-4 right-4">
          <CartCheckOutButton />
        </div>

        <CartManage />
      </main>
    </PageLayout>
  );
}
