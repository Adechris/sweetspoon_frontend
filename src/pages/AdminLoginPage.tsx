import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UtensilsCrossed, ArrowLeft, Lock, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const AdminLoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { login, user, token } = useApp();
    const navigate = useNavigate();

    // If already logged in, redirect to dashboard
    if (user && token) {
        navigate("/admin/dashboard", { replace: true });
        return null;
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const success = await login(email, password);
            if (success) {
                navigate("/admin/dashboard");
            }
        } catch (error) {
            // Error is handled inside login()
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Side: Image & Branding */}
            <div className="relative hidden w-1/2 overflow-hidden lg:block">
                <img
                    src={heroBg}
                    alt="Restaurant Background"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[10000ms] hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-black/60 backdrop-blur-[2px]" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
                    <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white/10 backdrop-blur-xl transition-transform hover:scale-110">
                        <UtensilsCrossed className="h-12 w-12 text-white" />
                    </div>
                    <h1 className="font-display text-5xl font-bold tracking-tight">Sweet Spoon</h1>
                    <p className="mt-4 max-w-md text-lg text-white/80">
                        The ultimate kitchen management tool. Precision, passion, and flavor in every byte.
                    </p>

                    <div className="mt-12 flex gap-4 text-sm font-medium text-white/60">
                        <span>Analytics</span>
                        <span>•</span>
                        <span>Inventory</span>
                        <span>•</span>
                        <span>Orders</span>
                    </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 flex justify-between text-xs text-white/40 uppercase tracking-widest">
                    <span>© 2024 Sweet Spoon Admin</span>
                    <span>v2.0 Premium</span>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="relative flex w-full flex-col lg:w-1/2">
                <div className="absolute top-8 right-8">
                    <Link to="/">
                        <Button variant="ghost" className="gap-2 rounded-xl text-muted-foreground hover:bg-accent">
                            <ArrowLeft className="h-4 w-4" /> Back to website
                        </Button>
                    </Link>
                </div>

                <div className="flex flex-1 items-center justify-center px-8 sm:px-12 lg:px-24">
                    <div className="w-full max-w-sm animate-fade-in">
                        <div className="mb-10 lg:hidden">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                                <UtensilsCrossed className="h-6 w-6" />
                            </div>
                            <h2 className="font-display text-3xl font-bold">Admin Login</h2>
                            <p className="mt-2 text-muted-foreground">Manage your culinary empire from here.</p>
                        </div>

                        <div className="hidden lg:block mb-10">
                            <h2 className="font-display text-4xl font-bold tracking-tight">Welcome Back</h2>
                            <p className="mt-2 text-muted-foreground">Enter your credentials to manage your store.</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold tracking-wide text-foreground ml-1">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        className="h-14 rounded-2xl bg-accent/50 border-none pl-12 focus-visible:ring-primary transition-all hover:bg-accent"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold tracking-wide text-foreground ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        className="h-14 rounded-2xl bg-accent/50 border-none pl-12 focus-visible:ring-primary transition-all hover:bg-accent"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    className="h-14 w-full rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                            Authenticating...
                                        </div>
                                    ) : (
                                        "Sign In"
                                    )}
                                </Button>
                            </div>
                        </form>

                        <div className="mt-12 text-center text-sm text-muted-foreground">
                            <p>Need help? Contact system administrator.</p>
                        </div>
                    </div>
                </div>

                <div className="p-8 text-center text-xs text-muted-foreground lg:hidden">
                    © 2024 Sweet Spoon Admin • v2.0 Premium
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
