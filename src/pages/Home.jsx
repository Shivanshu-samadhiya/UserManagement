import { useEffect, useState } from "react";
import api from "../api";
import UserTable from "../components/UserTable";
import UserSkeleton from "../components/UserSkeleton";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const localData = localStorage.getItem("users");
      if (localData) {
        setUsers(JSON.parse(localData));
      } else {
        const res = await api.get("/users");
        setUsers(res.data);
        localStorage.setItem("users", JSON.stringify(res.data));
      }
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/users/${id}`); // fake call
      const updated = users.filter((u) => u.id !== id);
      setUsers(updated);
      localStorage.setItem("users", JSON.stringify(updated));
    } catch {
      setError("Failed to delete user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (error) return <p className="text-red-500">{error}</p>;

  if (loading) {
    return (
      <div className="grid gap-4">
        {[...Array(5)].map((_, i) => (
          <UserSkeleton key={i} />
        ))}
      </div>
    );
  }

  return <UserTable users={users} onDelete={handleDelete} />;
};

export default Home;