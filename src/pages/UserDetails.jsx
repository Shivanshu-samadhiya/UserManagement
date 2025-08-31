import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { Card } from "@/components/ui/card";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <p className="text-center">Loading...</p>;

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-lg p-6 shadow-md rounded-2xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{user.name}</h2>
        <div className="space-y-2 text-gray-700">
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p>
            <span className="font-semibold">Phone:</span> {user.phone}
          </p>
          <p>
            <span className="font-semibold">Website:</span> {user.website}
          </p>
        </div>
      </Card>
    </div>
  );
};

export default UserDetails;
