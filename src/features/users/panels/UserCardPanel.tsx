import { type User } from "../../types/user.types";
import UserCard from "../components/UserCard";

interface UserCardPanelProps {
  users: User[];
}

export default function UserCardPanel({ users }: UserCardPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}