import { type User } from "../../types/user.types";
import { RoleBadge } from "./RoleBadge";
import { StatusBadge } from "./StatusBadge";
import { Pencil, Trash, User as UserIcon } from "lucide-react";
import { formatPermissionLabel } from "@/shared/access";

interface Props {
  user: User;
}

const UserCard = ({ user }: Props) => {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 transition hover:border-white/10">
      
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
            <UserIcon size={20} className="text-white/60" />
          </div>

          <div>
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-sm text-white/50">{user.email}</p>

            <div className="flex gap-2 mt-3">
              <RoleBadge role={user.role} />
              <StatusBadge isActive={user.isActive} />
            </div>
          </div>
        </div>

        <div className="flex gap-3 text-white/50">
          <Pencil size={18} className="cursor-pointer hover:text-white transition" />
          <Trash size={18} className="cursor-pointer hover:text-red-400 transition" />
        </div>
      </div>

      <div className="mt-6 border-t border-white/5 pt-4">
        <p className="text-sm text-white/60 mb-2">Permissions</p>
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((perm) => (
            <span
              key={perm}
              className="text-xs bg-white/5 px-3 py-1 rounded-lg text-white/70"
            >
              {formatPermissionLabel(perm)}
            </span>
          ))}
        </div>

        <p className="text-xs text-white/40 mt-4">
          Last login: {user.lastLogin}
        </p>
      </div>
    </div>
  );
};

export default UserCard;
