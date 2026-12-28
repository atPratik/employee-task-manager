import { useContext,useState } from "react"
import {AuthContext } from "../../context/AuthProvider";
const CreateTask = () => {

    const [userData,setUserData] = useContext(AuthContext);
    

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, settaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')
    

    const submitHandler = (e) =>{
        e.preventDefault()
        if (!taskTitle || !taskDescription || !taskDate || !assignTo || !category) {
            alert("Please fill all fields");
            return;
        }
        
        const newTask = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        };

        const employeeExists = userData.employees.some(
            (elem) =>
                elem.firstName.toLowerCase() === assignTo.trim().toLowerCase()
        );

        if (!employeeExists) {
            alert("Employee not found");
            return;
        }


        const updatedEmployees = userData.employees.map((elem) => {
            if (
                elem.firstName.toLowerCase() === assignTo.trim().toLowerCase()
            ) {
                return {
                    ...elem,
                    tasks: [...elem.tasks, newTask],
                    taskCounts: {
                        ...elem.taskCounts,
                        newTask: elem.taskCounts.newTask + 1
                    }
                };
            }

            return elem;
        });

        setUserData({
            ...userData,
            employees: updatedEmployees
        });

        setTaskTitle("");
        settaskDescription("");
        setTaskDate("");
        setAssignTo("");
        setCategory("");
    };


    return (
        <div className='p-5 bg-surface text-content mt-7 border-gray-300 border rounded-xl'>
            <form onSubmit={(e)=>{
                submitHandler(e);
            }} 
            className='flex flex-wrap w-full items-start justify-between'>
                <div className='w-full md:w-1/2'>
                    <div>
                        <h3 className='text-sm text-muted mb-0.5'>Task Title</h3>
                        <input 
                        value={taskTitle}
                        onChange={(e)=>{
                            setTaskTitle(e.target.value)
                        }}      
                        className='text-base py-2 px-3 w-full md:w-4/5 rounded outline-none border border-gray-500 bg-page text-content mb-4' placeholder='Make a UI Design' type="text" 
                        />
                    </div>
                    <div>
                        <h3 className='text-sm text-muted mb-0.5'>Date</h3>
                        <input 
                        value={taskDate}
                        onChange={(e)=>{
                            setTaskDate(e.target.value)
                        }}
                        className='text-base py-2 px-3 w-full md:w-4/5 rounded outline-none border border-gray-500 bg-page text-content mb-4 ' type="Date" 
                        />
                    </div>
                    <div>
                        <h3 className='text-sm text-muted mb-0.5'>Assign to</h3>
                        <input 
                        value={assignTo}
                        onChange={(e)=>{
                            setAssignTo(e.target.value)
                        }}
                        className='text-base py-2 px-3 w-full md:w-4/5 rounded outline-none border border-gray-500 bg-page text-content mb-4 ' placeholder='employee name' type="text" 
                        />
                    </div>
                    <div>
                        <h3 className='text-sm text-muted mb-0.5'>Category</h3>
                        <input 
                        value={category}
                        onChange={(e)=>{
                            setCategory(e.target.value)
                        }}
                        className='text-base py-2 px-3 w-full md:w-4/5 rounded outline-none border border-gray-500 bg-page text-content mb-4 ' placeholder='design,dev,etc . . . .' type="text" 
                        />
                    </div>
                    
                </div>

                <div className='w-full md:w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-muted mb-0.5'>Description</h3>
                    <textarea 
                    value={taskDescription}
                        onChange={(e)=>{
                            settaskDescription(e.target.value)
                        }}
                    className='w-full h-44 text-base py-2 px-4 rounded outline-none border border-gray-500 bg-page text-content' name='' id=''>

                    </textarea>
                    <button className='bg-emerald-500 text-white py-2 hover:bg-emerald-600 rounded mt-4 w-full font-bold text-lg cursor-pointer'>Create Task</button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask