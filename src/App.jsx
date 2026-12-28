
import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {

    // Stores the currently logged-in user's role.
    // null = nobody is logged in.
    // "admin" = admin dashboard.
    // "employee" = employee dashboard.
    const [user, setUser] = useState(null);

    // Stores the complete employee object of the logged-in employee.
    // Admin doesn't need this because the admin dashboard doesn't use employee data.
    const [loggedInUserData, setLoggedInUserData] = useState(null);

    // Gets employee and admin data from our global AuthContext.
    const [userData] = useContext(AuthContext);


    // SESSION RESTORATION:
    // Runs after the component renders and whenever userData changes.
    useEffect(() => {

        // If employee/admin data isn't available yet,
        // stop execution because we cannot validate an employee session.
        if (!userData) return;

        // Read the previous login information from localStorage.
        // localStorage survives browser refreshes.
        const loggedInUser = localStorage.getItem("loggedInUser");

        // If no previous login exists, do nothing.
        // user remains null, so the Login component appears.
        if (!loggedInUser) return; // No saved session.


        // try {
        //     // Code that might throw an error
        // } catch (error) {
        //     // Code that runs if an error occurs
        // }


        try {

            // localStorage stores strings, not JavaScript objects.
            // JSON.parse converts the stored JSON string back into an object.
            const parsedUser = JSON.parse(loggedInUser);

            // Check whether the previously logged-in user was an admin.
            if (parsedUser.role === "admin") {

                // Restore admin authentication state.
                // React re-renders and displays AdminDashboard.
                setUser("admin");
            }

            // Check whether the previously logged-in user was an employee.
            else if (parsedUser.role === "employee") {

                // Find the employee in our latest global employee data.
                // We use ID or email to identify the employee.
                // Optional chaining (?) prevents errors if parsedUser.data is missing.
                const employee = userData.employees.find(
                    (e) =>
                        e.id === parsedUser.data?.id ||
                        e.email === parsedUser.data?.email
                );

                if (employee) {

                    // Employee exists, so restore their login state.
                    setUser("employee");

                    // Store the latest employee object in React state.
                    setLoggedInUserData(employee);

                } else {

                    // Employee no longer exists in our employee dataset.
                    // Remove the invalid saved login session.
                    localStorage.removeItem("loggedInUser");
                }
            }

            // If role is neither admin nor employee, invalidate the session.
            else {
                localStorage.removeItem("loggedInUser");
            }

        } catch (error) {

            // If stored login data contains invalid JSON,
            // JSON.parse throws an error.
            // Catch it instead of allowing an uncaught exception.
            console.error("Invalid login session:", error);

            // Remove corrupted session data.
            localStorage.removeItem("loggedInUser");
        }

    }, [userData]);


    // LOGIN FUNCTION:
    // Called when the user submits the login form.
    const handleLogin = (mail, password) => {

        // Prevent authentication attempts without user data.
        if (!userData) return;

        // ADMIN LOGIN:
        // Check admin credentials.
        if (mail === "admin@test.com" && password === "123") {

            // Update React state to display the admin dashboard.
            setUser("admin");

            // Save the admin role so login can be restored after refresh.
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({ role: "admin" })
            );

            // Stop here. Don't execute employee login logic.
            return;
        }

        // EMPLOYEE LOGIN:
        // Search for an employee whose email AND password match.
        const employee = userData.employees.find(
            (e) => e.email === mail && e.password === password
        );

        if (employee) {

            // Update authentication state.
            setUser("employee");

            // Store the employee information for the dashboard.
            setLoggedInUserData(employee);

            // Save role and employee identity for session restoration.
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({
                    role: "employee",
                    data: employee
                })
            );

        } else {

            // No matching employee or admin credentials.
            alert("Invalid Credentials");
        }
    };


    // LOADING STATE:
    // If userData is null or undefined, don't render the login form
    // or dashboards yet.
    if (!userData) {
        return <div>Loading...</div>;
    }


    // CONDITIONAL RENDERING:
    // React displays the component whose condition evaluates to true.
    return (
        <>
            {/* Nobody logged in: display Login. */}
            {!user && <Login handleLogin={handleLogin} />}

            {/* Admin logged in: display AdminDashboard. */}
            {user === "admin" && (
                <AdminDashboard changeUser={setUser} />
            )}

            {/* Employee logged in: display EmployeeDashboard. */}
            {user === "employee" && loggedInUserData && (
                <EmployeeDashboard
                    changeUser={setUser}
                    data={loggedInUserData}
                />
            )}
        </>
    );
};

export default App;
