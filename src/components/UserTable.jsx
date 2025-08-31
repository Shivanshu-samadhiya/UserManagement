import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const UserTable = ({ users, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <Card
          key={user.id}
          className="p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition rounded-2xl"
        >
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-600">{user.phone}</p>
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              size="sm"
              onClick={() => navigate(`/user/${user.id}`)}
              className="flex-1"
            >
              Details
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate(`/edit/${user.id}`)}
              className="flex-1"
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => onDelete(user.id)}
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default UserTable;
