"use client";

import { useMemo, useState } from "react";

import { useCustomer } from "@/context/CustomerContext";
import { CustomerItem } from "@/components/customer/CustomerItem";

export const CustomerList = () => {
  const { customers, loading } = useCustomer();

  const [searchVal, setSearchVal] = useState<string>("");

  const filteredList = useMemo(() => {
    const searchquery = searchVal.toLowerCase();
    const newList = customers.filter((customer) =>
      customer.name.toLowerCase().includes(searchquery),
    );

    return newList;
  }, [customers, searchVal]);

  if (loading) return <p>Syncing JNK Mart customers...</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className="input max-w-sm  bg-white">
        <input
          type="text"
          className=""
          placeholder="Search customer..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
        />
        <span className="icon-[tabler--search] text-neutral my-auto ms-3 size-5 shrink-0"></span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredList.map((customer) => (
          <CustomerItem key={customer.id} customer={customer} />
        ))}
      </div>
    </div>
  );
};
