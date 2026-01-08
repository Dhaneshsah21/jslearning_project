import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
    LayoutDashboard,
    UserCircle,
    GraduationCap,
    CheckSquare,
    Calculator,
    Code2,
    LogOut,
    BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: BookOpen, label: "My Syllabus", path: "/syllabus" },
    { icon: UserCircle, label: "Profile", path: "/profile" },
    { icon: GraduationCap, label: "Academic Tracker", path: "/academics" },
    { icon: CheckSquare, label: "Daily Tasks", path: "/tasks" },
    { icon: Calculator, label: "Tools & Finance", path: "/finance" },
    { icon: Code2, label: "API Explorer", path: "/api-explorer" },
];

export default function Sidebar() {
    const { pathname } = useLocation();
    const { logout } = useAuth();

    return (
        <aside className="w-64 h-screen bg-card/50 glass border-r border-border hidden md:flex flex-col fixed left-0 top-0 z-50">
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    ZENITH
                </h1>
                <p className="text-xs text-muted-foreground mt-1">Student Dashboard</p>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                            pathname === item.path
                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                : "text-muted-foreground hover:bg-accent/10 hover:text-accent"
                        )}
                    >
                        <item.icon className={cn("w-5 h-5", pathname === item.path ? "animate-pulse" : "group-hover:scale-110 transition-transform")} />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-border/50">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </aside>
    );
}
