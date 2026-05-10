import { useContext } from "react";

import StudentContext from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold">
        Favourite Students
      </h1>

      {favourites.length === 0 ? (
        <h2 className="mt-5">
          No favourite students added yet
        </h2>
      ) : (
        favourites.map((student) => (
          <div
            key={student.id}
            className="bg-white p-4 rounded mt-4 shadow"
          >
            <h2>{student.name}</h2>

            <p>{student.roll}</p>

            <button
              onClick={() =>
                removeFavourite(student.id)
              }
              className="bg-red-500 text-white px-4 py-2 mt-2 rounded"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;