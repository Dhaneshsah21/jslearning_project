import { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { Plus, X } from "lucide-react";

export default function Finance() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Tools & Finance
                </h1>
                <p className="text-muted-foreground">Utilities to help your student life.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <Calculator />
                <ExpenseTracker />
            </div>
        </div>
    );
}

function Calculator() {
    const [display, setDisplay] = useState("0");
    const [equation, setEquation] = useState("");

    const handlePress = (val) => {
        if (val === "=") {
            try {
                // eslint-disable-next-line no-eval
                const res = eval(equation.replace('x', '*'));
                setDisplay(String(res));
                setEquation(String(res));
            } catch {
                setDisplay("Error");
                setEquation("");
            }
        } else if (val === "C") {
            setDisplay("0");
            setEquation("");
        } else {
            const newEq = equation + val;
            setEquation(newEq);
            setDisplay(newEq);
        }
    };

    const buttons = [
        "C", "(", ")", "/",
        "7", "8", "9", "x",
        "4", "5", "6", "-",
        "1", "2", "3", "+",
        "0", ".", "=",
    ];

    return (
        <div className="glass-card p-6 flex flex-col items-center">
            <h3 className="text-lg font-semibold mb-4 w-full text-left">Smart Calculator</h3>
            <div className="w-full max-w-sm bg-secondary/50 rounded-2xl p-4 shadow-inner border border-white/5">
                <div className="h-20 flex flex-col items-end justify-center px-4 mb-4 bg-background/50 rounded-xl">
                    <span className="text-2xl font-bold">{display}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {buttons.map((btn) => (
                        <button
                            key={btn}
                            onClick={() => handlePress(btn)}
                            className={`p-4 rounded-xl font-bold transition-all hover:scale-95 active:scale-90 ${btn === "=" ? "bg-primary text-white col-span-2" :
                                    ["C", "/", "x", "-", "+"].includes(btn) ? "bg-accent/20 text-accent" :
                                        "bg-white/5 hover:bg-white/10"
                                }`}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ExpenseTracker() {
    const [expenses, setExpenses] = useState([
        { id: 1, desc: "Course Material", amount: 450 },
        { id: 2, desc: "Bus Pass", amount: 1200 },
    ]);
    const [newDesc, setNewDesc] = useState("");
    const [newAmount, setNewAmount] = useState("");

    const addExpense = (e) => {
        e.preventDefault();
        if (!newDesc || !newAmount) return;
        setExpenses([...expenses, { id: Date.now(), desc: newDesc, amount: Number(newAmount) }]);
        setNewDesc("");
        setNewAmount("");
    }

    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div className="glass-card p-6 flex flex-col h-full">
            <h3 className="text-lg font-semibold mb-4">Expense Tracker</h3>

            <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-white/5 p-6 rounded-xl mb-6 text-center">
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-4xl font-bold mt-1">₹{total}</p>
            </div>

            <form onSubmit={addExpense} className="flex gap-2 mb-6">
                <input
                    placeholder="Item..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="flex-1 bg-secondary/30 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <input
                    type="number"
                    placeholder="₹"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="w-20 bg-secondary/30 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <Button type="submit" size="sm" variant="outline"><Plus className="w-4 h-4" /></Button>
            </form>

            <div className="space-y-3 overflow-y-auto max-h-[300px] flex-1 pr-2">
                {expenses.map(exp => (
                    <div key={exp.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/10 border border-border/50 hover:bg-secondary/20 transition-colors">
                        <span className="font-medium">{exp.desc}</span>
                        <div className="flex items-center gap-3">
                            <span className="font-bold">₹{exp.amount}</span>
                            <button
                                onClick={() => setExpenses(expenses.filter(e => e.id !== exp.id))}
                                className="text-muted-foreground hover:text-destructive"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
