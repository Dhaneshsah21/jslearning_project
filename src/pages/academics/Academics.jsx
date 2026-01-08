import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BookOpen, Trophy, Clock, AlertCircle } from 'lucide-react';

const attendanceData = [
    { name: 'Present', value: 85, color: '#8b5cf6' }, // Primary
    { name: 'Absent', value: 15, color: '#1e293b' },  // Secondary
];

const marksData = [
    { subject: 'HTML/CSS', marks: 92 },
    { subject: 'JS Core', marks: 88 },
    { subject: 'DOM', marks: 76 },
    { subject: 'React', marks: 95 },
    { subject: 'Backend', marks: 82 },
];

export default function Academics() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Academic Tracker
                </h1>
                <p className="text-muted-foreground">Monitor your attendance, grades, and learning progress.</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatsCard icon={BookOpen} title="Course Progress" value="75%" color="text-primary" />
                <StatsCard icon={Trophy} title="Current CGPA" value="9.2" color="text-accent" />
                <StatsCard icon={Clock} title="Total Hours" value="128h" color="text-orange-500" />
                <StatsCard icon={AlertCircle} title="Assignments" value="12/15" color="text-green-500" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Attendance Chart */}
                <div className="glass-card p-6 flex flex-col items-center">
                    <h3 className="text-lg font-semibold w-full text-left mb-4">Attendance Overview</h3>
                    <div className="w-full h-64 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={attendanceData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {attendanceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-bold">85%</span>
                            <span className="text-xs text-muted-foreground">Present</span>
                        </div>
                    </div>
                    <div className="flex gap-6 mt-4">
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 rounded-full bg-primary" /> Present
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 rounded-full bg-secondary" /> Absent
                        </div>
                    </div>
                </div>

                {/* Marks Chart */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-semibold mb-4">Module Performance</h3>
                    <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={marksData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="subject"
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    hide={true}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="marks" radius={[4, 4, 0, 0]}>
                                    {marksData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#8b5cf6' : '#06b6d4'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatsCard({ icon: Icon, title, value, color }) {
    return (
        <div className="glass-card p-4 flex items-center justify-between">
            <div>
                <p className="text-xs text-muted-foreground font-medium">{title}</p>
                <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
            <div className={`p-3 rounded-xl bg-secondary/50 ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
    )
}
