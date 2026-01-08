import { useState, useEffect } from "react";
import { Plus, Trash2, Check, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function TaskPlanner() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("zenith_tasks");
        return saved ? JSON.parse(saved) : [
            { id: 1, text: "Complete JavaScript Arrays Module", completed: true, date: "2024-03-20" },
            { id: 2, text: "Build Zenith Dashboard", completed: false, date: "2024-03-25" },
        ];
    });
    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        localStorage.setItem("zenith_tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, {
            id: Date.now(),
            text: newTask,
            completed: false,
            date: new Date().toISOString().split('T')[0]
        }]);
        setNewTask("");
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Task Planner
                </h1>
                <p className="text-muted-foreground">Manage your learning and projects efficiently.</p>
            </div>

            <div className="glass-card p-6">
                <form onSubmit={addTask} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="What's your focus today?"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 bg-secondary/30 border border-border rounded-xl px-4 focus:border-primary outline-none transition-all"
                    />
                    <Button type="submit" variant="gradient">
                        <Plus className="w-5 h-5 mr-2" /> Add Task
                    </Button>
                </form>
            </div>

            <div className="space-y-4">
                {tasks.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        No tasks yet. Start planning!
                    </div>
                )}
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className={`glass-card p-4 flex items-center justify-between group transition-all duration-300 ${task.completed ? "opacity-60 bg-secondary/20" : "hover:-translate-y-1"}`}
                    >
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => toggleTask(task.id)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? "bg-green-500 border-green-500" : "border-muted-foreground hover:border-primary"}`}
                            >
                                {task.completed && <Check className="w-4 h-4 text-white" />}
                            </button>
                            <div className={task.completed ? "line-through text-muted-foreground" : ""}>
                                <p className="font-medium">{task.text}</p>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                    <Calendar className="w-3 h-3" /> {task.date}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => deleteTask(task.id)}
                            className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all hover:bg-destructive/10 rounded-lg"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
