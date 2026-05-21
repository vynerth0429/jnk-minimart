import { CategoryNewButton } from "@/components/category/CategoryNewButton";
import { useCategory } from "@/context/CategoryContext";
import { cn } from "@/lib/utils";

type ProductCategorySelectionType = {
  selectedId?: string;
  onChange: (id?: string) => void;
};

export const ProductCategorySelection = ({
  selectedId,
  onChange,
}: ProductCategorySelectionType) => {
  const { categories } = useCategory();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            className={cn(
              "btn btn-sm",
              category.id === selectedId ? "btn-primary" : "btn-outline",
            )}
            onClick={() => {
              if (category.id === selectedId) {
                onChange(undefined);
              } else {
                onChange(category.id);
              }
            }}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="flex">
        <CategoryNewButton />
      </div>
    </div>
  );
};
