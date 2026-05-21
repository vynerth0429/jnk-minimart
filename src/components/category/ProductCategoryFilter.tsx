import { useCategory } from "@/context/CategoryContext";
import { useProduct } from "@/context/ProductContext";
import { cn } from "@/lib/utils";

type ProductCategoryFilterType = {
  selectedId?: string;
  onChange: (id?: string) => void;
};

export const ProductCategoryFilter = ({
  selectedId,
  onChange,
}: ProductCategoryFilterType) => {
  const { products, productCategoryCountMap } = useProduct();
  const { categories } = useCategory();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center flex-wrap gap-2">
        <button
          className={cn(
            "btn btn-sm",
            !selectedId ? "btn-primary" : "btn-outline",
          )}
          onClick={() => {
            onChange(undefined);
          }}
        >
          {`All (${products.length})`}
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            className={cn(
              "btn btn-sm",
              category.id === selectedId ? "btn-primary" : "btn-outline",
            )}
            onClick={() => {
              onChange(category.id);
            }}
          >
            {`${category.name} (${category.id ? productCategoryCountMap[category.id] || 0 : 0})`}
          </button>
        ))}
      </div>
    </div>
  );
};
