import { ProductCategoryFilter } from "@/components/category/ProductCategoryFilter";
import { ProductItemDashboard } from "@/components/product/ProductItem";
import { ProductSearch } from "@/components/product/ProductSearch";
import { useProduct } from "@/context/ProductContext";
import _ from "lodash";
import { useState } from "react";

export const ProductListDashboard = () => {
  const { products } = useProduct();

  const [searchVal, setSearchVal] = useState<string>("");
  const [activeCategoryId, setActiveCategoryId] = useState<string | undefined>(
    undefined,
  );

  const searchquery = searchVal.toLowerCase();

  const filteredProducts = _.chain(products)
    .filter((product) => {
      if (!activeCategoryId) {
        return true;
      } else {
        return product.categoryId === activeCategoryId;
      }
    })
    .filter((product) => {
      return (
        product.name.toLowerCase().includes(searchquery) ||
        !!product.description?.toLowerCase().includes(searchquery)
      );
    })
    .value();

  return (
    <div className="w-full flex flex-col gap-4">
      <ProductSearch
        value={searchVal}
        onChange={(val) => {
          setSearchVal(val);
        }}
      />

      <ProductCategoryFilter
        selectedId={activeCategoryId}
        onChange={setActiveCategoryId}
      />

      <div className="pt-2 pb-1 relative w-full grid grid-cols-2 gap-x-4 gap-y-8 overflow-auto">
        {filteredProducts.map((product) => (
          <ProductItemDashboard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
