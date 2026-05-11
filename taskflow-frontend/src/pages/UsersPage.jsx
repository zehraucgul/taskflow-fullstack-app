import { useEffect, useState } from "react";
import { getUsers } from "../api/userApi";

function UsersPage() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch {
            setError("Kullanıcıları görüntülemek için ADMIN yetkisi gerekir.");
        }
    };

    return (
        <div>
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-800">Users</h1>
                <p className="text-gray-500 mt-2">
                    Sistemde kayıtlı kullanıcıları görüntüle.
                </p>
            </div>

            {error && (
                <div className="bg-red-100 text-red-700 px-5 py-4 rounded-xl mb-6">
                    {error}
                </div>
            )}

            {!error && (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Ad Soyad</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Rol</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-t">
                                    <td className="p-4">{user.id}</td>
                                    <td className="p-4 font-medium">{user.fullName}</td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {users.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            Kayıtlı kullanıcı bulunamadı.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default UsersPage;