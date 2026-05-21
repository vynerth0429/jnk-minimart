import { useCustomer } from "@/context/CustomerContext";
import { cn } from "@/lib/utils";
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

export const CustomerCreate = () => {
  const { createCustomer } = useCustomer();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      totalDebt: 0,
      status: "active",
    },
  });

  const resetData = () => {
    reset();
  };

  const onCreateCustomer: SubmitHandler<FormValues> = async (data) => {
    const res = await createCustomer(data);

    if (res.success) {
      // toastSuccess("Customer has been successfully created.");
      resetData();
    } else {
      // toastError("There is an error in creating your customer.");
    }
  };
  return (
    <div
      id="overlay-create-customer"
      className="w-full max-w-full overlay overlay-open:translate-x-0 drawer drawer-end hidden justify-start bg-surface-content"
      role="dialog"
      tabIndex={-1}
    >
      <div className="px-2 h-14 flex-none flex items-center gap-2 bg-surface-container shadow">
        <button
          type="button"
          className="btn btn-text btn-circle btn-sm text-primary"
          aria-label="Close"
          data-overlay="#overlay-create-customer"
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
            onClick={handleSubmit(onCreateCustomer)}
          >
            <span className="icon-[material-symbols--save-outline] size-6"></span>
            Save Customer
          </button>
        </section>
      </div>
    </div>
  );
};
