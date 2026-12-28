import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const columns = [
    { key: "newTask", label: "New", color: "text-sky-700 dark:text-sky-400" },
    { key: "active", label: "Active", color: "text-amber-700 dark:text-amber-400" },
    { key: "completed", label: "Completed", color: "text-emerald-700 dark:text-emerald-400" },
    { key: "failed", label: "Failed", color: "text-rose-700 dark:text-rose-400" },
];

const gridCols = "md:grid-cols-[2fr_repeat(4,1fr)]";

const AllTask = () => {
    const [userData] = useContext(AuthContext);
    const employees = userData?.employees ?? [];

    return (
        <section className="mt-5 rounded-xl bg-surface border-gray-300 border p-4 text-content sm:p-5">
            <h2 className="mb-4 text-lg font-semibold">Team tasks</h2>

            {/* Column headings (desktop only) */}
            <div className={`hidden border-b border-content/10 px-4 pb-2 text-sm text-muted md:grid ${gridCols}`}>
                <span>Employee</span>
                {columns.map((col) => (
                    <span key={col.key} className="text-center">{col.label}</span>
                ))}
            </div>

            {employees.length === 0 ? (
                <p className="py-6 text-center text-muted">No employees found.</p>
            ) : (
                <ul className="max-h-96 overflow-y-auto">
                    {employees.map((emp) => (
                        <li
                            key={emp.id}
                            className={`mt-3 rounded-lg bg-content/5 p-4 transition-colors hover:bg-content/10 md:mt-0 md:grid md:items-center md:rounded-none md:border-b md:border-content/5 md:bg-transparent md:py-3 ${gridCols}`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-semibold text-white">
                                    {emp.firstName.charAt(0)}
                                </span>
                                <span className="font-medium">{emp.firstName}</span>
                            </div>

                            {/* "contents" lets these join the parent grid on desktop */}
                            <div className="mt-3 grid grid-cols-4 gap-2 text-center md:contents">
                                {columns.map((col) => (
                                    <div key={col.key}>
                                        <p className={`text-lg font-semibold tabular-nums ${col.color}`}>
                                            {emp.taskCounts[col.key]}
                                        </p>
                                        <p className="text-xs text-muted md:hidden">{col.label}</p>
                                    </div>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default AllTask;