import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MainLayout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { name: "Dashboard", path: "/dashboard" },

        { name: "Tasks", path: "/tasks" },

        { name: "Create Task", path: "/tasks/create" },

        ...(user?.role === "ADMIN"
            ? [{ name: "Users", path: "/users" }]
            : []),

        { name: "Profile", path: "/profile" },
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <aside className="w-64 bg-gray-900 text-white p-6 shadow-xl flex flex-col">
                <h1 className="text-3xl font-bold mb-10">TaskFlow</h1>

                <nav className="flex flex-col gap-3 flex-1">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-gray-800 text-gray-300"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-gray-700 pt-5 mt-5">
                    <div className="mb-4">
                        <p className="text-sm text-gray-400">Logged in as</p>
                        <p className="font-semibold">{user?.fullName}</p>
                        <p className="text-sm text-gray-400">{user?.role}</p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            <main className="flex-1 p-8">{children}</main>
        </div>
    );
}

export default MainLayout;