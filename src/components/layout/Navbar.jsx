import { useAuth } from "@/contexts/AuthContext";
import { Bell, Search } from "lucide-react";

export default function Navbar() {
    const { user } = useAuth();

    return (
        <header className="h-16 border-b border-border/50 glass sticky top-0 z-40 px-6 flex items-center justify-between">
            <div className="md:hidden">
                {/* Mobile menu trigger would go here */}
                <span className="font-bold text-lg">ZENITH</span>
            </div>

            <div className="hidden md:flex items-center gap-4 flex-1 max-w-xl">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search features..."
                        className="w-full bg-secondary/50 border border-transparent focus:border-primary/50 focus:bg-secondary rounded-full py-2 pl-10 pr-4 text-sm outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-accent/10 transition-colors">
                    <Bell className="w-5 h-5 text-muted-foreground" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full animate-pulse" />
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-border/50">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium">{user?.name || "Student"}</p>
                        <p className="text-xs text-muted-foreground">{user?.role || "JS Learner"}</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px]">
                        <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                            {user?.avatar ? (
                                <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span className="font-bold text-primary text-xs">{user?.name?.[0] || "S"}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
