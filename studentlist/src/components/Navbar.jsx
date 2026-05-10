import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-[#0891b2] p-4 flex gap-5">
      <Link to="/" className="text-white text-2xl font-bold">
        Student List
      </Link>

      <Link
        to="/favourites"
        className="text-white text-2xl font-bold"
      >
        Favourite Students
      </Link>
    </div>
  );
}

export default Navbar;