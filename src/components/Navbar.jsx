import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md">
      <Link to="/" className="text-2xl font-bold text-white">
        User Management
      </Link>
      <div className="space-x-3">
        <Button asChild variant="secondary">
          <Link to="/">Home</Link>
        </Button>
        <Button asChild>
          <Link to="/create">+ Create User</Link>
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;