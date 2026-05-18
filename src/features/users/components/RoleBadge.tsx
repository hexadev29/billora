import { type UserRole } from "../../types/user.types";

interface Props {
  role: UserRole;
}

export const RoleBadge = ({ role }: Props) => {
  const styles = {
    owner: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    shop_user: "bg-gray-500/10 text-gray-300 border-gray-500/20",
  };

  const labels = {
    owner: "Owner",
    shop_user: "Shop User",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full border ${styles[role]}`}
    >
      {labels[role]}
    </span>
  );
};