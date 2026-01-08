import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";
import { User, Mail, Phone, MapPin, Camera, Save } from "lucide-react";

export default function Profile() {
    const { user, login } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        role: user?.role || "",
        phone: "+91 98765 43210",
        location: "Chennai, India",
        bio: "Passionate JavaScript learner aiming to become a Full Stack Developer."
    });
    const [isEditing, setIsEditing] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        login({ ...user, ...formData });
        setIsEditing(false);
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Student Profile
                </h1>
                <Button onClick={() => isEditing ? handleSave() : setIsEditing(true)} variant={isEditing ? "default" : "outline"}>
                    {isEditing ? <><Save className="w-4 h-4 mr-2" /> Save Changes</> : "Edit Profile"}
                </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Avatar Card */}
                <div className="glass-card p-6 flex flex-col items-center text-center space-y-4">
                    <div className="relative group cursor-pointer">
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-accent">
                            <img
                                src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                                alt="Profile"
                                className="w-full h-full rounded-full object-cover bg-background"
                            />
                        </div>
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{user?.name}</h2>
                        <p className="text-sm text-muted-foreground">{user?.role}</p>
                    </div>
                    <div className="w-full pt-4 border-t border-border/50">
                        <div className="flex justify-around text-center">
                            <div>
                                <div className="font-bold text-xl text-primary">85%</div>
                                <div className="text-xs text-muted-foreground">Attendance</div>
                            </div>
                            <div>
                                <div className="font-bold text-xl text-accent">9.2</div>
                                <div className="text-xs text-muted-foreground">CGPA</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Card */}
                <div className="md:col-span-2 glass-card p-8">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" /> Personal Information
                    </h3>

                    <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                                {isEditing ? (
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 focus:border-primary outline-none transition-all"
                                    />
                                ) : (
                                    <p className="font-medium p-2">{formData.name}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Title / Role</label>
                                {isEditing ? (
                                    <input
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 focus:border-primary outline-none transition-all"
                                    />
                                ) : (
                                    <p className="font-medium p-2">{formData.role}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Mail className="w-4 h-4" /> Email Address
                            </label>
                            <p className="font-medium p-2 bg-secondary/20 rounded-lg text-muted-foreground">{formData.email} (Ready-only)</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <Phone className="w-4 h-4" /> Phone
                                </label>
                                {isEditing ? (
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 focus:border-primary outline-none transition-all"
                                    />
                                ) : (
                                    <p className="font-medium p-2">{formData.phone}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <MapPin className="w-4 h-4" /> Location
                                </label>
                                {isEditing ? (
                                    <input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 focus:border-primary outline-none transition-all"
                                    />
                                ) : (
                                    <p className="font-medium p-2">{formData.location}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Bio</label>
                            {isEditing ? (
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 focus:border-primary outline-none transition-all min-h-[100px]"
                                />
                            ) : (
                                <p className="font-medium p-2 text-sm leading-relaxed">{formData.bio}</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
