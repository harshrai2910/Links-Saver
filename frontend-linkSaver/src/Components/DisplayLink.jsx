import { FaRegStar } from "react-icons/fa";

export const DisplayLink = ({
  name,
  methodURL,
  linkId,
  date,
  handleDelete,
  setEdit,
}) => {
  const handleDate = (date) => {
    const newDate = new Date(date);
    return newDate.toDateString();
  };
  return (
    <>
      <div className="flex flex-col border border-gray-200 rounded-lg w-72 p-5 bg-white shadow-md hover:shadow-xl transition duration-300">
        <div className="flex items-center justify-between w-full mb-2">
          <h1 className="text-lg font-bold text-gray-800">{name}</h1>
          <button className="text-yellow-400 hover:text-orange-400 transition-colors">
            <FaRegStar size={20} />
          </button>
        </div>

        <a
          href={`${methodURL}`}
          target="_blank"
          className="text-sm text-blue-500 truncate mb-1"
        >
          {methodURL}
        </a>
        <p className="text-gray-600 text-sm mb-4">{handleDate(date)}</p>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={() => handleDelete(linkId)}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
          <button
            onClick={() => setEdit({ linkId, name, methodURL })}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-400 rounded hover:bg-blue-500 transition-colors"
          >
            Edit
          </button>
        </div>
      </div>
    </>
  );
};
