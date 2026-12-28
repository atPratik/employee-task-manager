const TaskListNumbers = ({data}) => {
    return (
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-2xl bg-sky-600 px-4 py-4 sm:px-6 sm:py-5">
                <h2 className="text-2xl font-semibold text-white">{data.taskCounts.newTask}</h2>
                <h3 className="text-base sm:text-xl font-medium text-white">
                New Task
                </h3>
            </div>

            <div className="rounded-2xl bg-emerald-600 px-4 py-4 sm:px-6 sm:py-5">
                <h2 className="text-2xl font-semibold text-white">{data.taskCounts.completed}</h2>
                <h3 className="text-base sm:text-xl font-medium text-white">
                Completed Task
                </h3>
            </div>

            <div className="rounded-2xl bg-amber-600 px-4 py-4 sm:px-6 sm:py-5">
                <h2 className="text-2xl font-semibold text-white">{data.taskCounts.active}</h2>
                <h3 className="text-base sm:text-xl font-medium text-white">
                Accepted Task
                </h3>
            </div>

            <div className="rounded-2xl bg-rose-600 px-4 py-4 sm:px-6 sm:py-5">
                <h2 className="text-2xl font-semibold text-white">{data.taskCounts.failed}</h2>
                <h3 className="text-base sm:text-xl font-medium text-white">
                Failed Task
                </h3>
            </div>
        </div>
    );
};

export default TaskListNumbers;