const NewTask = ({data}) => {
    return (
        <div className="flex w-[85vw] max-w-75 shrink-0 snap-start flex-col rounded-2xl border border-content/10 border-t-4 border-t-sky-500 bg-surface p-5 text-content shadow-md">
            <div className="flex items-center justify-between gap-2">
                <h3 className="rounded-full bg-content/10 px-3 py-1 text-sm font-medium">{data.category}</h3>
                <h4 className="text-sm text-muted">{data.taskDate}</h4>
            </div>
            <h2 className="mt-4 text-xl font-semibold">{data.taskTitle}</h2>
            <p className="mt-2 mb-5 text-sm text-muted">{data.taskDescription}</p>
            <div className="mt-auto">
                <button className="w-full cursor-pointer rounded-full bg-sky-600 px-3 py-2 text-sm font-medium text-white">Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask