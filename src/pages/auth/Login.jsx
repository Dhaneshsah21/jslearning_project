import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Lock, Mail, ArrowRight, Sparkles } from "lucide-react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            login({
                name: "Student User",
                email,
                role: "Frontend Developer",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
            });
            navigate("/");
        }, 1500);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]" />

            <div className="glass-card w-full max-w-4xl grid md:grid-cols-2 overflow-hidden mx-4">
                {/* Left Side - Form */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-2">
                            <Sparkles className="w-6 h-6 text-primary" />
                            ZENITH
                        </h1>
                        <p className="text-muted-foreground mt-2">Welcome back to your learning journey.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-secondary/50 border border-border focus:border-primary rounded-xl py-3 pl-10 pr-4 outline-none transition-all focus:bg-secondary"
                                    placeholder="student@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-secondary/50 border border-border focus:border-primary rounded-xl py-3 pl-10 pr-4 outline-none transition-all focus:bg-secondary"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-base"
                            variant="gradient"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Authenticating...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Access Dashboard <ArrowRight className="w-4 h-4" />
                                </span>
                            )}
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        New here? <span className="text-primary hover:underline cursor-pointer">Create an account</span>
                    </p>
                </div>

                {/* Right Side - Visual */}
                <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/5 p-12 text-center relative">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

                    <div className="relative z-10 glass p-8 rounded-2xl border border-white/10 max-w-xs shadow-2xl skew-y-[-2deg] hover:skew-y-0 transition-transform duration-500">
                        <h3 className="text-xl font-bold mb-2">Master JavaScript</h3>
                        <p className="text-sm text-muted-foreground">Build real world logic with modules like Profile Manager, Task Planner, and more.</p>
                    </div>

                    <div className="relative z-0 Glass p-6 rounded-2xl border border-white/5 max-w-xs shadow-xl -mt-6 ml-12 scale-90 opacity-80">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 text-xs">98%</div>
                            <div className="text-left">
                                <div className="text-xs font-bold">Attendance</div>
                                <div className="text-[10px] text-muted-foreground">Excellent</div>
                            </div>
                        </div>
                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[98%]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
