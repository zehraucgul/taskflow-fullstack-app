import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        role: "EMPLOYEE",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            await register(formData);

            setSuccess("Kayıt başarılı. Giriş sayfasına yönlendiriliyorsun.");

            setTimeout(() => {
                navigate("/login");
            }, 1000);
        } catch {
            setError("Kayıt başarısız. Bu email zaten kullanılıyor olabilir.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg"
            >
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    TaskFlow
                </h1>

                <p className="text-gray-500 mb-8">
                    Yeni hesap oluştur.
                </p>

                {error && (
                    <div className="mb-4 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                        {success}
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Ad Soyad
                    </label>

                    <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ad Soyad"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Email
                    </label>

                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="ornek@mail.com"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Şifre
                    </label>

                    <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="******"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        Rol
                    </label>

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="EMPLOYEE">EMPLOYEE</option>
                        <option value="MANAGER">MANAGER</option>
                        <option value="ADMIN">ADMIN</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Kayıt Ol
                </button>

                <p className="text-center text-gray-500 mt-6">
                    Zaten hesabın var mı?{" "}
                    <Link to="/login" className="text-blue-600 font-semibold">
                        Giriş yap
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;