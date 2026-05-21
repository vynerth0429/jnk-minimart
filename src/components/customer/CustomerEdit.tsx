import { useCustomer } from "@/context/CustomerContext";
import { cn } from "@/lib/utils";
import { Customer } from "@/types/collection";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, SubmitHandler, useForm } from "react-hook-form";

import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required."),
  phoneNumber: yup.string().optional(),
  totalDebt: yup.number().required("Total Debt is required."),
  status: yup.string().required("Status is required."),
});

type FormValues = yup.InferType<typeof schema>;

export const CustomerEdit = ({ customer }: { customer: Customer }) => {
  const { editCustomer } = useCustomer();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      ...customer,
    },
  });

  const closeOverlay = () => {
    const closeButton = document.querySelector(
      `[data-overlay="#overlay-edit-customer-${customer.id}"]`,
    ) as HTMLElement;

    if (closeButton) {
      closeButton.click();
    }
  };

  const onEditCustomer: SubmitHandler<FormValues> = async (data) => {
    const res = await editCustomer(data);

    if (res.success) {
      // toastSuccess("Customer has been successfully updated.");
      closeOverlay();
    } else {
      // toastError("There is an error in updating your customer.");
    }
  };
  return (
    <div
      id={`overlay-edit-customer-${customer.id}`}
      className="w-full max-w-full overlay overlay-open:translate-x-0 drawer drawer-end hidden justify-start bg-surface-content"
      role="dialog"
      tabIndex={-1}
    >
      <div className="px-2 h-14 flex-none flex items-center gap-2 bg-surface-container shadow">
        <button
          type="button"
          className="btn btn-text btn-circle btn-sm text-primary"
          aria-label="Close"
          data-overlay={`#overlay-edit-customer-${customer.id}`}
        >
          <span className="icon-[material-symbols--arrow-left-alt] size-8"></span>
        </button>

        <span className="text-primary text-lg font-bold">Add New Customer</span>
      </div>
      <div className="px-4 pb-16 overflow-auto">
        <section className="pt-8 flex flex-col gap-4">
          <Controller
            control={control}
            name="name"
            defaultValue=""
            render={({ field }) => (
              <div className="flex flex-col gap-1">
                <label className="" htmlFor="name">
                  Customer Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aling Marites"
                  className="input input-lg "
                  id="name"
                  {...field}
                />
              </div>
            )}
          />

          <Controller
            control={control}
            name="phoneNumber"
            defaultValue=""
            render={({ field }) => (
              <div className="flex flex-col gap-1">
                <label className="" htmlFor="phoneNumber">
                  Phone Number (optional)
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="input input-lg "
                  id="phoneNumber"
                  {...field}
                />
              </div>
            )}
          />
        </section>

        <section className="pt-8">
          <button
            className={cn("w-full btn btn-primary btn-lg", {
              "btn-disabled": !isValid,
            })}
            onClick={handleSubmit(onEditCustomer)}
          >
            <span className="icon-[material-symbols--save-outline] size-6"></span>
            Save Customer
          </button>
        </section>
      </div>
    </div>
  );
};
