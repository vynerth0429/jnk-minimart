import { ProductCategorySelection } from "@/components/category/ProductCategorySelection";
import { useProduct } from "@/context/ProductContext";
import { cn } from "@/lib/utils";
import { Product } from "@/types/collection";
import { yupResolver } from "@hookform/resolvers/yup";
import { ChangeEvent, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";

import * as yup from "yup";

const schema = yup.object().shape({
  id: yup.string().optional(),
  name: yup.string().required("Name is required."),
  description: yup.string().optional(),
  costPrice: yup.number().required("Cost Price is required."),
  sellPrice: yup.number().required("Sell Price is required."),
  categoryId: yup.string().optional(),
  imageUrl: yup.string().optional(),
});

type FormValues = yup.InferType<typeof schema>;

export const ProductEdit = ({ product }: { product: Product }) => {
  const { editProduct } = useProduct();

  const [file, setFile] = useState<File | undefined>(undefined);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      id: product.id,
      name: product.name,
      description: product.description,
      costPrice: product.costPrice,
      sellPrice: product.sellPrice,
      categoryId: product.categoryId,
      imageUrl: product.imageUrl,
    },
  });

  const [categoryId, imageUrl] = watch(["categoryId", "imageUrl"]);

  const closeOverlay = () => {
    const closeButton = document.querySelector(
      `[data-overlay="#overlay-edit-product-${product.id}"]`,
    ) as HTMLElement;

    if (closeButton) {
      closeButton.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local URL for the preview
      setFile(file);
    }
  };

  const onEditProduct: SubmitHandler<FormValues> = async (data) => {
    const res = await editProduct(data, file);

    if (res.success) {
      // toastSuccess("Product has been successfully updated.");
      closeOverlay();
    } else {
      // toastError("There is an error in updating your product.");
    }
  };

  const preview = file ? URL.createObjectURL(file) : imageUrl ? imageUrl : null;

  return (
    <div
      id={`overlay-edit-product-${product.id}`}
      className="w-full max-w-full overlay overlay-open:translate-x-0 drawer drawer-end hidden justify-start bg-surface-content"
      role="dialog"
      tabIndex={-1}
    >
      <div className="px-2 h-14 flex-none flex items-center gap-2 bg-surface-container shadow">
        <button
          type="button"
          className="btn btn-text btn-circle btn-sm text-primary"
          aria-label="Close"
          data-overlay={`#overlay-edit-product-${product.id}`}
        >
          <span className="text-primary icon-[material-symbols--arrow-left-alt] size-8"></span>
        </button>

        <span className="text-lg font-bold">Edit Product</span>
      </div>
      <div className="px-4 pt-8 pb-16 overflow-auto">
        <section className="flex flex-col items-center justify-center w-full">
          <label
            htmlFor={`dropzone-file-${product.id}`}
            className="flex flex-col items-center justify-center w-64 h-64 border-2 border-dashed border-base-content/20 rounded-xl cursor-pointer bg-white transition-colors relative overflow-hidden"
          >
            {preview ? (
              /* Preview State */
              <img
                src={preview}
                alt="Preview"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <span className="icon-[tabler--cloud-upload] size-10 mb-3"></span>
                <p className="mb-2 text-sm">
                  <span className="font-semibold">Upload Product Photo</span>
                </p>
              </div>
            )}

            <input
              id={`dropzone-file-${product.id}`}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </label>

          {preview && (
            <button
              onClick={() => {
                setFile(undefined);
                setValue("imageUrl", undefined);
              }}
              className="btn btn-primary btn-sm mt-4"
            >
              Remove Image
            </button>
          )}
        </section>

        <section className="pt-8 flex flex-col gap-4">
          <Controller
            control={control}
            name="name"
            defaultValue=""
            render={({ field }) => (
              <div className="flex flex-col gap-1">
                <label className="" htmlFor="name">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Oil"
                  className="input input-lg"
                  id="name"
                  {...field}
                />
              </div>
            )}
          />

          <Controller
            control={control}
            name="description"
            defaultValue=""
            render={({ field }) => (
              <div className="flex flex-col gap-1">
                <label className="" htmlFor="description">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. 100g small pack"
                  className="input input-lg"
                  id="description"
                  {...field}
                />
              </div>
            )}
          />

          <div className="flex items-center gap-4">
            <Controller
              control={control}
              name="costPrice"
              defaultValue={undefined}
              render={({ field }) => (
                <div className="flex flex-col gap-1">
                  <label className="" htmlFor="costPrice">
                    Cost Price (₱)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10"
                    className="input input-lg"
                    id="costPrice"
                    {...field}
                  />
                </div>
              )}
            />

            <Controller
              control={control}
              name="sellPrice"
              defaultValue={undefined}
              render={({ field }) => (
                <div className="flex flex-col gap-1">
                  <label className="" htmlFor="sellPrice">
                    Sell Price (₱)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 12.50"
                    className="input input-lg"
                    id="sellPrice"
                    {...field}
                  />
                </div>
              )}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="">Category</label>
            <ProductCategorySelection
              selectedId={categoryId}
              onChange={(newId) => setValue("categoryId", newId)}
            />
          </div>
        </section>

        <section className="pt-8">
          <button
            className={cn("w-full btn btn-primary btn-lg", {
              "btn-disabled": !isValid,
            })}
            onClick={handleSubmit(onEditProduct)}
          >
            <span className="icon-[material-symbols--save-outline] size-6"></span>
            Save Product
          </button>
        </section>
      </div>
    </div>
  );
};
