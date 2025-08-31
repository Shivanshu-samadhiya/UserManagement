import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const UserSkeleton = () => {
  return (
    <Card className="p-6 flex flex-col justify-between shadow-sm rounded-2xl">
      <div>
        <Skeleton className="h-5 w-40 mb-2" />
        <Skeleton className="h-4 w-32 mb-1" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="flex gap-2 mt-4">
        <Skeleton className="h-8 w-16 rounded" />
        <Skeleton className="h-8 w-16 rounded" />
        <Skeleton className="h-8 w-16 rounded" />
      </div>
    </Card>
  );
};

export default UserSkeleton;