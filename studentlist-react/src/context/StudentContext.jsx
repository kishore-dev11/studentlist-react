import { createContext, useState } from "react";

const StudentContext = createContext();

function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function addFavourite(student) {
    const alreadyExists = favourites.find(
      (item) => item.id === student.id
    );

    if (!alreadyExists) {
      setFavourites([...favourites, student]);
    }
  }

  function removeFavourite(id) {
    const updatedList = favourites.filter(
      (student) => student.id !== id
    );

    setFavourites(updatedList);
  }

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentContext;

export { StudentProvider };