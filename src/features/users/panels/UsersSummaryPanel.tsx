import UserSummaryCard from "../components/UserSummaryCard";

interface UsersSummaryPanelProps {
    totalUsers: number;
    activeUsers: number;
    shopUsers: number;
}

const UsersSummaryPanel = ({ totalUsers, activeUsers, shopUsers }: UsersSummaryPanelProps) => {
    return(
        <div className="grid grid-cols-3 gap-6">
            <UserSummaryCard title="Total Users" value={totalUsers} highlightColor="text-white" />
            <UserSummaryCard title="Active" value={activeUsers} highlightColor="text-[#29A356]" />
            <UserSummaryCard title="Shop Users" value={shopUsers} highlightColor="text-[#3D6EF5]" />
        </div>
    )
}

export default UsersSummaryPanel;