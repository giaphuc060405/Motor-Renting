import { useState } from "react"
export default function Login() {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const field = name as keyof typeof formData;
        setFormData(prev => ({...prev, [field]: value}));
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#fffff1]">
            <main className="flex flex-1 flex-col max-w-6xl w-full mx-auto px-4 py-8 gap-5">
                <h1 className="text-3xl font-bold text-center text-[#292929]">Đăng nhập</h1>
                <form noValidate className="flex flex-col flex-1">
                    <div className="mb-4">
                        <label className="block text-sm font-bold text-[#292929] mb-1.5">Email</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleInputChange}
                        placeholder="nguyenvanan@motorrenting.com" className="w-full bg-amber-50 border border-stone-800
                        rounded-lg px-3 py-2 text-black placeholder:text-stone-500 focus:outline-none" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-bold text-[#292929] mb-1.5">Password</label>
                        <input type="password" name="password" required value={formData.password} onChange={handleInputChange}
                        className="w-full bg-amber-50 border border-stone-800
                        rounded-lg px-3 py-2 text-black placeholder:text-stone-500 focus:outline-none" />
                    </div>
                    <div className = "flex justify-center">
                        <button type="submit" className="w-1/5 py-3 bg-[#1538ff]
                            hover:bg-[#2c57ce] disabled:opacity-50 text-white font-medium rounded-lg cursor-pointer
                            transition-colors text-center">
                                Đăng nhập
                        </button>
                    </div>
                </form>
            </main>
        </div>
    )
}