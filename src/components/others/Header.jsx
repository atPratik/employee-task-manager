import ThemeToggle from "./ThemeToggle";
const Header = (props) => {
    const logOutUser = ()=>{
        const confirmLogout = confirm("Do you want to log out !")
        if(confirmLogout){
            localStorage.setItem('loggedInUser',"")
            props.changeUser('')        
        }
    };

    const username = props.data ? props.data.firstName : 'Admin'
    return (
        <div className='sticky top-3 z-10 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface border-amber-50 px-4 py-3 shadow-lg'>
            <h1 className='text-lg font-medium'>Hello<br/><span className='font-semibold text-2xl'>{username}👋</span></h1>
            <div className='flex items-center gap-2'>
                <ThemeToggle/>
                <button onClick={logOutUser} className='bg-red-500 text-white font-medium px-4 py-2 rounded text-sm cursor-pointer'>Log Out</button>
            </div>
        </div>
    )
}

export default Header