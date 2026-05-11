import { useAuth } from "../context/AuthContext";

function ProfilePage() {
    const { user } = useAuth();

    return (
        <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
                        {user?.fullName?.charAt(0)}
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            {user?.fullName}
                        </h1>

                        <p className="text-gray-500 mt-1">
                            {user?.email}
                        </p>

                        <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
                            {user?.role}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-2xl p-6 border">
                        <h2 className="text-lg font-semibold text-gray-700 mb-2">
                            Hesap Bilgileri
                        </h2>

                        <p className="text-gray-600">
                            Sistemde kayıtlı kullanıcı bilgilerin burada görüntülenir.
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 border">
                        <h2 className="text-lg font-semibold text-gray-700 mb-2">
                            Yetki Seviyesi
                        </h2>

                        <p className="text-gray-600">
                            Kullanıcı rolün:{" "}
                            <span className="font-semibold">
                                {user?.role}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;