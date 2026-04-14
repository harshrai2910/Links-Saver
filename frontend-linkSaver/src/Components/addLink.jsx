import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export const AddLink = ({ handleData, edit, handleEditItems }) => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const [editFlag, setEditFlag] = useState(false);

  const onSubmit = (data) => {
    if (!editFlag) {
      handleData(data.name, data.methodURL);
    } else {
      handleEditItems(edit.linkId, data.name, data.methodURL);

      setEditFlag(false);
    }
    reset();
  };

  useEffect(() => {
    if (edit.name && edit.methodURL) {
      setEditFlag(true);
      setValue("name", edit.name);
      setValue("methodURL", edit.methodURL);
    }
  }, [edit]);

  return (
    <>
      <form
        action="/"
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-row gap-4 items-center justify-center mt-10"
      >
        <input
          type="text"
          {...register("name")}
          placeholder="Link Title"
          className="p-2 w-100 rounded border bg-white border-gray-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="url"
          {...register("methodURL")}
          placeholder="URL"
          className="p-2 w-100 rounded border bg-white border-gray-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-lg text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transition"
        >
          {editFlag ? "Update" : "Add"}
        </button>
      </form>
    </>
  );
};
