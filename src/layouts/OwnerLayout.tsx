import { Outlet } from "react-router-dom";
import { Sidebar } from "@/features";

const OwnerLayout = () => {
    return(
        <div className="flex bg-black text-white h-screen overflow-hidden">
            <Sidebar/>

            <main className="flex-1 overflow-y-auto p-8 dashboard-scroll">
                <Outlet/>
            </main>
        </div>
    )
}

export default OwnerLayout;
