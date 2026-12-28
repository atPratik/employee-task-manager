import { createContext, useEffect, useState } from 'react';
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage';

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(()=>{
        if(!localStorage.getItem("Employees")){
            setLocalStorage()
        }

        const { employees,admin} = getLocalStorage();

        return {
            employees: employees || [],
            admin:admin||[]
        };
    });


    useEffect(() => {
        if (userData) {
            localStorage.setItem(
                "Employees",
                JSON.stringify(userData.employees)
            );

            localStorage.setItem(
                "Admin",
                JSON.stringify(userData.admin)
            );
        }
    }, [userData]);

    return (
        <AuthContext.Provider value={[userData, setUserData]}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;