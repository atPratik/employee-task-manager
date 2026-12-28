import AcceptTask from "./AcceptTask"
import CompleteTask from "./CompleteTask"
import FailedTask from "./FailedTask"
import NewTask from "./NewTask"

const TaskList = ({data}) => {
    return (
        <div id="tasklist" className="overflow-x-auto py-5 flex gap-5 items-stretch mt-10">
            {data.tasks.map((elem , idx)=>{
                if(elem.active){
                    return <AcceptTask key={idx} data={elem}/>
                }
                else if(elem.newTask){
                    return <NewTask key={idx} data={elem}/>
                }
                else if(elem.completed){
                    return <CompleteTask key={idx} data={elem}/>
                }
                else if(elem.failed){
                    return <FailedTask key={idx} data={elem}/>
                }
            })}
        </div>
    )
}

export default TaskList

// shrink-0 => flex-shrink-0 
// ctrl+click