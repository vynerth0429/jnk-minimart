import { ProductEdit } from "@/components/product/ProductEdit";
import { useCart } from "@/context/CartContext";
import { useCategory } from "@/context/CategoryContext";
import { cn, currencyFormatter } from "@/lib/utils";
import { Product } from "@/types/collection";
import { useMemo } from "react";

const placeholder =
  "https://firebasestorage.googleapis.com/v0/b/jnk-mart.firebasestorage.app/o/products%2Fjnk_filled.png?alt=media&token=45dc191b-2b62-4143-931d-b8b744921c5f";

export const ProductItemDashboard = ({ product }: { product: Product }) => {
  const { selectedProductCount, addProductToCart } = useCart();

  const currentProductCount = useMemo(() => {
    if (!product.id) {
      return 0;
    } else {
      return selectedProductCount[product.id] || 0;
    }
  }, [product.id, selectedProductCount]);

  const show = useMemo(() => {
    return currentProductCount > 0;
  }, [currentProductCount]);

  return (
    <div className="flex flex-col overflow-hidden">
      <div className="flex-none relative h-28 w-full bg-surface-dim/50 rounded-lg">
        {/* <IonImg
          src={product.imageUrl || placeholder}
          // fill
          alt="product image"
          // sizes="(max-width: 128px) 100vw"
          className="object-contain"
          // loading="lazy"
        /> */}

        <img
          src={product.imageUrl || placeholder}
          alt="Store Banner"
          className="w-full h-full object-contain object-center"
        />

        <div className="absolute right-2 bottom-2 transition-all duration-500 ease-in-out">
          {!show ? (
            <button
              className="btn btn-circle btn-primary btn-sm"
              onClick={() => {
                addProductToCart(product.id || "", 1);
              }}
            >
              <span
                className={cn(`icon-[material-symbols--add] size-4`)}
              ></span>
            </button>
          ) : (
            <div className="px-1.5 py-1 flex items-center gap-2 bg-white border border-primary rounded-xl">
              <span
                className="icon-[material-symbols--remove]"
                onClick={() => {
                  if (currentProductCount > 0) {
                    addProductToCart(product.id || "", currentProductCount - 1);
                  }
                }}
              ></span>
              <span className="text-sm">{`${selectedProductCount[product.id || ""] || 0}`}</span>
              <span
                className="icon-[material-symbols--add]"
                onClick={() => {
                  addProductToCart(product.id || "", currentProductCount + 1);
                }}
              ></span>
            </div>
          )}
        </div>
      </div>

      <section className="flex-1 pt-1.5 flex flex-col justify-between gap">
        <span className="text-lg font-bold text-primary">
          {currencyFormatter.format(product.sellPrice)}
        </span>

        <section className="flex flex-col">
          <span className="text-md">{product.name}</span>
          {product.description && (
            <span className="text-xs text-neutral-700">
              {product.description}
            </span>
          )}
        </section>
      </section>
    </div>
  );
};

export const ProductItemCart = ({ product }: { product: Product }) => {
  const { selectedProductCount, addProductToCart } = useCart();

  const currentProductCount = useMemo(() => {
    if (!product.id) {
      return 0;
    } else {
      return selectedProductCount[product.id] || 0;
    }
  }, [product.id, selectedProductCount]);

  return (
    <div className="min-h-16 px-4 py-2 flex items-center gap-4 rounded-lg overflow-hidden bg-white shadow">
      <div className="h-16 w-20 flex-none relative bg-surface-dim/50 rounded-lg overflow-hidden">
        <img
          src={product.imageUrl || placeholder}
          alt="Store Banner"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <section className="w-full h-full flex gap-2">
        <section className="flex-1 flex flex-col gap-2">
          <section className="flex-1 flex flex-col justify-between gap-2">
            <div className="flex-1 flex flex-col">
              <span className="text-md font-bold">{product.name}</span>
              {product.description && (
                <span className="text-sm text-surface-text-variant">
                  {product.description}
                </span>
              )}
            </div>
          </section>

          <span className="text-md font-medium text-primary">{`${currencyFormatter.format(product.sellPrice)}`}</span>
        </section>
      </section>

      <section className="flex flex-col gap-1">
        <div className="px-1.5 py-1 flex items-center gap-2 bg-white border border-primary rounded-xl">
          <span
            className="icon-[material-symbols--remove]"
            onClick={() => {
              if (currentProductCount > 0) {
                addProductToCart(product.id || "", currentProductCount - 1);
              }
            }}
          ></span>
          <span className="text-sm">{`${selectedProductCount[product.id || ""] || 0}`}</span>
          <span
            className="icon-[material-symbols--add]"
            onClick={() => {
              addProductToCart(product.id || "", currentProductCount + 1);
            }}
          ></span>
        </div>

        <span className="text-lg font-bold text-primary">{`${currencyFormatter.format(product.sellPrice * currentProductCount)}`}</span>
      </section>
    </div>
  );
};

export const ProductItemManage = ({ product }: { product: Product }) => {
  const { categoryMap } = useCategory();

  return (
    <>
      <div className="min-h-20 px-4 py-4 flex items-center gap-4 rounded-lg overflow-hidden bg-white shadow">
        <div className="h-20 w-20 flex-none relative bg-surface-dim/50 rounded-lg overflow-hidden">
          <img
            src={product.imageUrl || placeholder}
            alt="Store Banner"
            className="w-full h-full object-contain object-center"
          />
        </div>

        <section className="w-full h-full flex gap-2">
          <section className="flex-1 flex flex-col gap-2">
            <section className="flex-1 flex flex-col justify-between gap-2">
              {/* <span className="text-lg font-bold">{product.name}</span> */}

              <div className="flex-1 flex flex-col">
                <span className="text-md font-bold">{product.name}</span>
                {product.description && (
                  <span className="text-sm text-surface-text-variant">
                    {product.description}
                  </span>
                )}
              </div>

              {product.categoryId && (
                <div className="px-1.5 py-0.5 flex items-center bg-secondary self-start rounded-2xl">
                  <span className="text-xs text-white font-bold">
                    {categoryMap[product.categoryId].name}
                  </span>
                </div>
              )}
            </section>
          </section>

          <section className="h-full flex-none flex flex-col justify-between items-end">
            <span className="text-lg font-bold text-primary">{`${currencyFormatter.format(product.sellPrice)}`}</span>

            <button
              type="button"
              className="btn  btn-primary btn-sm"
              data-overlay={`#overlay-edit-product-${product.id}`}
            >
              <span className="icon-[material-symbols--edit-outline] size-4 "></span>
            </button>
          </section>
        </section>

        <ProductEdit product={product} />
      </div>
    </>
  );
};
