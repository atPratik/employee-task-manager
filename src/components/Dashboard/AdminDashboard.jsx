import AllTask from '../others/AllTask'
import CreateTask from '../others/CreateTask'
import Header from '../others/Header'

const AdminDashboard = (props) => {
    return (
        <div className='min-h-screen w-full p-3 sm:p-5'>
            <Header changeUser={props.changeUser}/>
            <CreateTask/>
            <AllTask/>
        </div>
    )
} 

export default AdminDashboard