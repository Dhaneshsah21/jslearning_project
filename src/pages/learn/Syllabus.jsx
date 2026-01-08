import { useState } from "react";
import { SYLLABUS_DATA } from "@/data/syllabus";
import { PlayCircle, FileText, Code2, Lock, CheckCircle, ChevronDown, ChevronRight } from "lucide-react";

export default function Syllabus() {
    const [expandedDay, setExpandedDay] = useState(3); // Default open "Today" (Day 3)

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Learning Syllabus
                </h1>
                <p className="text-muted-foreground">Your day-to-day roadmap to full-stack mastery.</p>
            </div>

            <div className="space-y-4">
                {SYLLABUS_DATA.map((item) => (
                    <div
                        key={item.day}
                        className={`glass-card overflow-hidden transition-all duration-300 ${item.status === 'locked' ? 'opacity-60 grayscale' : 'hover:shadow-primary/10 hover:shadow-xl'}`}
                    >
                        {/* Header */}
                        <div
                            onClick={() => item.status !== 'locked' && setExpandedDay(expandedDay === item.day ? null : item.day)}
                            className="p-6 flex items-center gap-6 cursor-pointer"
                        >
                            <div className={`
                flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg
                ${item.status === 'completed' ? 'bg-green-500/20 text-green-500' :
                                    item.status === 'unlocked' ? 'bg-primary/20 text-primary animate-pulse' : 'bg-secondary text-muted-foreground'}
              `}>
                                {item.status === 'completed' ? <CheckCircle className="w-6 h-6" /> :
                                    item.status === 'locked' ? <Lock className="w-5 h-5" /> : item.day}
                            </div>

                            <div className="flex-1">
                                <h3 className="text-lg font-bold flex items-center gap-3">
                                    {item.title}
                                    {item.status === 'unlocked' && <span className="px-2 py-0.5 rounded-full bg-primary/20 text-xs text-primary uppercase tracking-wide">Today</span>}
                                </h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>

                            {item.status !== 'locked' && (
                                <div className="text-muted-foreground">
                                    {expandedDay === item.day ? <ChevronDown /> : <ChevronRight />}
                                </div>
                            )}
                        </div>

                        {/* Expanded Content */}
                        {expandedDay === item.day && item.status !== 'locked' && (
                            <div className="border-t border-border/50 bg-secondary/10 p-6 animate-in slide-in-from-top-2 duration-300">
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Daily Tasks */}
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Daily Tasks</h4>
                                        {item.tasks.map(task => (
                                            <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                                                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-600 text-primary focus:ring-primary" />
                                                <div>
                                                    <p className="text-sm font-medium">{task.title}</p>
                                                    <span className="text-[10px] uppercase font-bold text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">{task.type}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Resources */}
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Learning Resources</h4>
                                        <div className="grid gap-3">
                                            <ResourceLink icon={PlayCircle} label="Watch Class Recording" href={item.resources.recording} />
                                            <ResourceLink icon={FileText} label="Read Class Notes (PDF)" href={item.resources.notes} />
                                            <ResourceLink icon={Code2} label="View Code Samples" href={item.resources.samples} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

function ResourceLink({ icon: Icon, label, href }) {
    if (!href) return null;
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 hover:bg-primary/20 hover:text-primary transition-all group"
        >
            <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
            <span className="text-sm font-medium">{label}</span>
        </a>
    )
}
