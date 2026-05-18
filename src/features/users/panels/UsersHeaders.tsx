import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const UsersHeaders = () => {
    return(
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    User Management 
                </h1>
                <p className="text-lg text-[#878787] font-semibold mt-1">
                    Manage team members and permissions
                </p>
            </div>

            <div className="flex items-center gap-3">

            <Link to="/app/users/add" className="flex items-center gap-2 bg-white/90 text-black hover:bg-white/50 px-4 py-2 rounded-xl text-base transition-all">
                    <Plus size={20} />
                    Add User
                </Link>
            </div>
        </div>
    )
}

export default UsersHeaders;
