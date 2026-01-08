import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Activity, Clock, CheckCircle2 } from 'lucide-react';

const activityData = [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 4 },
    { day: 'Wed', hours: 3 },
    { day: 'Thu', hours: 5 },
    { day: 'Fri', hours: 2 },
    { day: 'Sat', hours: 6 },
    { day: 'Sun', hours: 4 },
];

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                <p className="text-muted-foreground">Welcome back, Student. Here's your learning pulse.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                        <Activity className="w-16 h-16" />
                    </div>
                    <h3 className="text-sm font-medium text-muted-foreground">Weekly Activity</h3>
                    <p className="text-3xl font-bold mt-2">26 Hours</p>
                    <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                        +12% <span className="text-muted-foreground">from last week</span>
                    </p>
                </div>

                <div className="glass-card p-6 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                        <CheckCircle2 className="w-16 h-16" />
                    </div>
                    <h3 className="text-sm font-medium text-muted-foreground">Tasks Completed</h3>
                    <p className="text-3xl font-bold mt-2">14/20</p>
                    <div className="w-full bg-secondary h-1.5 rounded-full mt-3">
                        <div className="bg-primary h-full rounded-full w-[70%]" />
                    </div>
                </div>

                <div className="glass-card p-6 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                        <Clock className="w-16 h-16" />
                    </div>
                    <h3 className="text-sm font-medium text-muted-foreground">Next Submission</h3>
                    <p className="text-xl font-bold mt-2">JavaScript DOM Project</p>
                    <p className="text-xs text-orange-400 mt-1">Due in 2 days</p>
                </div>
            </div>

            {/* Main Chart Section */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-6">Learning Activity Curve</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={activityData}>
                            <defs>
                                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b' }}
                                dy={10}
                            />
                            <YAxis hide={true} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#0f172a',
                                    border: '1px solid #1e293b',
                                    borderRadius: '8px'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="hours"
                                stroke="#8b5cf6"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorHours)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
