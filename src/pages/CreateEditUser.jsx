import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import api from "../api";
import { useEffect, useState } from "react";

const CreateEditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (id) {
      const user = localUsers.find((u) => u.id === parseInt(id));
      setInitialData(user);
    }
  }, [id]);

  const handleSubmit = async (formData) => {
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (id) {
      // Update user
      try {
        await api.put(`/users/${id}`, formData); // fake call
        const updatedUsers = localUsers.map((u) =>
          u.id === parseInt(id) ? { ...u, ...formData } : u
        );
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        navigate("/");
      } catch {
        alert("Failed to update user");
      }
    } else {
      // Create new user
      try {
        const res = await api.post("/users", formData); // fake call
        const newUser = { ...formData, id: Date.now() }; // fake id
        const updatedUsers = [...localUsers, newUser];
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        navigate("/");
      } catch {
        alert("Failed to create user");
      }
    }
  };

  return <UserForm onSubmit={handleSubmit} initialData={initialData} />;
};

export default CreateEditUser;