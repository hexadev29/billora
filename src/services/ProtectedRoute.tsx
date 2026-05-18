import { Navigate } from "react-router-dom";
import { useAuth } from "@/features/auth";
import { hasPermissions, type AppPermission } from "@/shared/access";

interface ProtectedRouteProps {
    allowedRole: string;
    requiredPermissions?: AppPermission | AppPermission[];
    children: React.ReactNode;
}

const ProtectedRoute = ({
    allowedRole,
    requiredPermissions,
    children,
}: ProtectedRouteProps) => {
    const { user } = useAuth();

    if(!user) {
        return <Navigate to="/" replace />;
    }

    if(user.role.toLowerCase() !== allowedRole.toLowerCase()) {
        return <Navigate to="/" replace />;
    }

    if (!hasPermissions(user, requiredPermissions)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
