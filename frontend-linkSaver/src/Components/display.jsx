import { DisplayLink } from "./DisplayLink";

export const DisplayLinks = ({ data, handleDelete, setEdit }) => {
  return (
    <>
      <div className="flex justify-center items-center p-5">
        <div className="grid grid-cols-3 gap-4">
          {data.map((items, unique) => (
            <DisplayLink
              key={unique}
              name={items.name}
              methodURL={items.methodURL}
              linkId={items.id}
              date={items.createdAt}
              handleDelete={handleDelete}
              setEdit={setEdit}
            />
          ))}
        </div>
      </div>
    </>
  );
};
