import { useCategory } from "@/context/CategoryContext";
import { useEffect, useState } from "react";

export const CategoryNewButton = () => {
  const { createCategory } = useCategory();

  const [showCreate, setShowCreate] = useState(false);
  const [value, setValue] = useState<string>("");

  const onCancel = () => {
    setValue("");
    setShowCreate(false);
  };

  const onSave = async () => {
    const res = await createCategory({
      name: value,
    });

    if (res.success) {
      setValue("");
      setShowCreate(false);
    }
  };

  useEffect(() => {}, [showCreate]);

  return (
    <>
      {!showCreate ? (
        <button
          type="button"
          className="btn btn-outline btn-sm border-dashed"
          onClick={() => setShowCreate(true)}
        >
          + Add New
        </button>
      ) : (
        <div className="w-full flex gap-2">
          <input
            type="text"
            placeholder="Enter category"
            className="flex-1 input input-sm text-neutral bg-white placeholder-neutral-400"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <div className="flex-none flex gap-1">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              disabled={!value}
              onClick={onSave}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};
