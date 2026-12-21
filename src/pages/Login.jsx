import { useState } from "react";
import {
    CarFront,
    ChartNoAxesCombined,
    CalendarDays,
    CreditCard,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck
} from "lucide-react";

import { supabase } from "../services/supabase";


function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    async function handleLogin(e) {
        e.preventDefault();

        setLoading(true);
        setError("");

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

       const { data: isAdmin, error: roleError } = await supabase
            .rpc("has_staff_role", {
                required_role: "admin"
            });

        if (roleError || !isAdmin) {
            await supabase.auth.signOut();
            setError("You are not authorised to access the admin dashboard.");
            setLoading(false);
            return;
        }

        window.location.href = "/dashboard";
    }


    return (
        <div className="min-h-screen bg-green-50 flex items-center justify-center p-6">

            <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[650px]">


                {/* LEFT PANEL */}

                <div className="relative bg-green-950 text-white p-12 flex flex-col justify-center overflow-hidden">

                    <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-green-950/85 to-black/90"></div>

                    <div className="relative z-10">

                        {/* LOGO */}

                        <div className="flex items-center gap-4 mb-16">

                            <div className="bg-green-500 p-3 rounded-full">
                                <CarFront size={42} />
                            </div>

                            <div>
                                <h1 className="text-4xl font-bold">
                                    Rankline
                                </h1>

                                <p className="text-green-200 text-lg">
                                    Driving School
                                </p>
                            </div>

                        </div>


                        {/* MOTTO */}

                        <h2 className="text-4xl font-bold mb-4 leading-tight">
                            Jifunze Leo.
                            <span className="text-green-400"> Endesha Kesho.</span>
                        </h2>

                        <div className="w-20 h-1 bg-green-400 rounded-full mb-8"></div>


                        {/* FEATURES */}

                        <div className="space-y-6">

                            <div className="flex items-center gap-4">
                                <div className="bg-green-600 p-3 rounded-full">
                                    <ChartNoAxesCombined size={22} />
                                </div>

                                <p className="font-medium">
                                    Track Student Progress
                                </p>
                            </div>


                            <div className="flex items-center gap-4">
                                <div className="bg-green-600 p-3 rounded-full">
                                    <CalendarDays size={22} />
                                </div>

                                <p className="font-medium">
                                    Manage Lessons & Schedules
                                </p>
                            </div>


                            <div className="flex items-center gap-4">
                                <div className="bg-green-600 p-3 rounded-full">
                                    <CreditCard size={22} />
                                </div>

                                <p className="font-medium">
                                    Handle Payments Easily
                                </p>
                            </div>

                        </div>

                    </div>

                </div>



                {/* RIGHT PANEL */}

                <div className="bg-gray-50 flex items-center justify-center p-8 lg:p-12">

                    <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-gray-100">


                        {/* LOGO */}

                        <div className="flex flex-col items-center mb-8">

                            <div className="bg-green-100 text-green-800 p-4 rounded-full mb-3">
                                <CarFront size={42} />
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900">
                                Rankline
                            </h2>

                            <p className="text-gray-500">
                                Driving School
                            </p>

                        </div>


                        {/* HEADING */}

                        <div className="text-center mb-8">

                            <h2 className="text-2xl font-bold text-gray-900">
                                Admin Login
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Sign in to access your dashboard
                            </p>

                        </div>



                        {/* LOGIN FORM */}

                        <form onSubmit={handleLogin} className="space-y-5">


                            {/* EMAIL */}

                            <div className="relative">

                                <Mail
                                    size={20}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                />

                            </div>



                            {/* PASSWORD */}

                            <div className="relative">

                                <LockKeyhole
                                    size={20}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full pl-12 pr-12 py-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                />


                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>

                            </div>



                            {/* ERROR MESSAGE */}

                            {error && (
                                <p className="text-red-600 text-sm">
                                    {error}
                                </p>
                            )}



                            {/* SIGN IN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition duration-200 disabled:opacity-60"
                            >

                                {loading ? "Signing In..." : "Sign In"}

                                {!loading && <ArrowRight size={20} />}

                            </button>

                        </form>



                        {/* SECURITY */}

                        <div className="mt-8 pt-6 border-t border-gray-200">

                            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">

                                <ShieldCheck size={18} />

                                <span>
                                    Secure access • Powered by Supabase
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;