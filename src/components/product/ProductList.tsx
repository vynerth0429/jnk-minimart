"use client";

import { ProductItemManage } from "@/components/product/ProductItem";
import { useProduct } from "@/context/ProductContext";
import { useMemo, useState } from "react";

export const ProductList = () => {
  const { products, loading } = useProduct();

  const [searchVal, setSearchVal] = useState<string>("");

  const filteredList = useMemo(() => {
    const searchquery = searchVal.toLowerCase();
    const newList = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchquery) ||
        product.description?.toLowerCase().includes(searchquery),
    );

    return newList;
  }, [products, searchVal]);

  if (loading) return <p>Syncing JNK Mart inventory...</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className="input max-w-sm  bg-white">
        <input
          type="text"
          className="text-neutral placeholder-neutral-500"
          placeholder="Search product..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
        />
        <span className="icon-[tabler--search] text-neutral my-auto ms-3 size-5 shrink-0"></span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredList.map((p) => (
          <ProductItemManage key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};
