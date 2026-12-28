const employees = [
    {
        id: 1,
        firstName: "Rahul",
        email: "e1@e.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 1,
            completed: 0,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Build Login Page",
                taskDescription: "Create a responsive login page using React.",
                taskDate: "2026-11-21",
                category: "Development"
            },
            {
                active: false,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Profile Page",
                taskDescription: "Build the employee profile page.",
                taskDate: "2026-11-23",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Form Validation",
                taskDescription: "Resolve validation errors in the registration form.",
                taskDate: "2026-11-19",
                category: "Bug Fix"
            }
        ]
    },
    {
        id: 2,
        firstName: "Priya",
        email: "e2@e.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 1,
            completed: 0,
            failed: 0
        },
        tasks: [
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Develop Product Card",
                taskDescription: "Create reusable product cards for the ecommerce website.",
                taskDate: "2026-11-21",
                category: "Development"
            },
            {
                active: false,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Product Filter",
                taskDescription: "Add category-based product filtering.",
                taskDate: "2026-11-24",
                category: "Development"
            }
        ]
    },
    {
        id: 3,
        firstName: "Arjun",
        email: "e3@e.com",
        password: "123",
        taskCounts: {
            active: 0,
            newTask: 1,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: false,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Build User Registration",
                taskDescription: "Develop the user registration form.",
                taskDate: "2026-11-21",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Design Form Layout",
                taskDescription: "Complete the registration form layout.",
                taskDate: "2026-11-20",
                category: "Design"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Password Toggle",
                taskDescription: "Resolve the show and hide password functionality.",
                taskDate: "2026-11-19",
                category: "Bug Fix"
            }
        ]
    },
    {
        id: 4,
        firstName: "Sneha",
        email: "e4@e.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 0,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Build Sidebar",
                taskDescription: "Create a responsive sidebar for the admin dashboard.",
                taskDate: "2026-11-21",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create User Table",
                taskDescription: "Display users in a searchable table.",
                taskDate: "2026-11-22",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Sidebar Routing",
                taskDescription: "Resolve navigation issues in the sidebar.",
                taskDate: "2026-11-19",
                category: "Bug Fix"
            }
        ]
    },
    {
        id: 5,
        firstName: "Vikram",
        email: "e5@e.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 1,
            completed: 0,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Create Task Manager",
                taskDescription: "Build a task management interface.",
                taskDate: "2026-11-21",
                category: "Development"
            },
            {
                active: false,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Add Task Search",
                taskDescription: "Implement search for tasks by title.",
                taskDate: "2026-11-24",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Task Sorting",
                taskDescription: "Resolve task sorting issues by date.",
                taskDate: "2026-11-19",
                category: "Bug Fix"
            }
        ]
    }
];

const admin = [
    {
        id: 100,
        username: "Justin Biber",
        mail: "admin@test.com",
        password: "123"
    }
];

export const setLocalStorage = () => {
    localStorage.setItem("Employees", JSON.stringify(employees));
    localStorage.setItem("Admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem("Employees"));
    const admin = JSON.parse(localStorage.getItem("Admin"));

    return {
        employees,
        admin
    };
};


