export const SYLLABUS_DATA = [
    {
        day: 1,
        title: "Introduction to JavaScript",
        description: "Understanding how JS works, variables, and data types.",
        status: "completed",
        resources: {
            recording: "https://example.com/recording-day1",
            notes: "https://example.com/notes-day1.pdf",
            samples: "https://github.com/zenith/samples/day1"
        },
        tasks: [
            { id: "d1t1", title: "Setup VS Code & Node.js", type: "lab" },
            { id: "d1t2", title: "Write your first 'Hello World'", type: "code" }
        ]
    },
    {
        day: 2,
        title: "Control Flow & Logic",
        description: "Mastering If/Else, Switch, and Ternary operators.",
        status: "completed",
        resources: {
            recording: "https://example.com/recording-day2",
            notes: "https://example.com/notes-day2.pdf",
            samples: "https://github.com/zenith/samples/day2"
        },
        tasks: [
            { id: "d2t1", title: "Build a Grade Calculator logic", type: "code" },
            { id: "d2t2", title: "Create a simple login validator", type: "code" }
        ]
    },
    {
        day: 3,
        title: "Loops & Iterations",
        description: "For, While, Do-While loops and their use cases.",
        status: "unlocked",
        resources: {
            recording: "https://example.com/recording-day3",
            notes: "https://example.com/notes-day3.pdf",
            samples: "https://github.com/zenith/samples/day3"
        },
        tasks: [
            { id: "d3t1", title: "Print Multiplication Table", type: "code" },
            { id: "d3t2", title: "Find factorial of a number", type: "code" }
        ]
    },
    {
        day: 4,
        title: "Functions & Scope",
        description: "Declaration, Expression, Arrow functions and Hoisting.",
        status: "locked",
        resources: {
            recording: null,
            notes: null,
            samples: null
        },
        tasks: []
    },
    {
        day: 5,
        title: "Arrays & Objects",
        description: "Deep dive into structural data types.",
        status: "locked",
        resources: {
            recording: null,
            notes: null,
            samples: null
        },
        tasks: []
    }
];
