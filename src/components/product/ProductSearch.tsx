import React from "react";

interface ProductSearchType {
  value: string;
  onChange: (val: string) => void;
}

export const ProductSearch = ({ value, onChange }: ProductSearchType) => {
  return (
    <div className="input max-w-sm  bg-white">
      <input
        type="text"
        className="text-neutral placeholder-neutral-500"
        placeholder="Search product..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="icon-[tabler--search] text-neutral my-auto ms-3 size-5 shrink-0"></span>
    </div>
  );
};
