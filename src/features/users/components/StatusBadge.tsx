interface Props {
  isActive: boolean;
}

export const StatusBadge = ({ isActive }: Props) => {
  return (
    <span
      className={`px-3 py-1 text-xs rounded-full border ${
        isActive
          ? "bg-green-500/10 text-green-400 border-green-500/20"
          : "bg-red-500/10 text-red-400 border-red-500/20"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
};