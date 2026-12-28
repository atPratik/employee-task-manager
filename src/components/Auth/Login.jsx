import { useState } from "react";
import ThemeToggle from "../others/ThemeToggle";

const inputClass =
    "w-full rounded-full border border-gray px-6 py-4 text-lg outline-none sm:py-3 sm:text-base focus:border-emerald-700";

const EyeIcon = ({ off }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
        {off && <path d="M3 3l18 18" />}
    </svg>
);

const Login = ({ handleLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const submitHandler = (e) => {
        e.preventDefault();
        handleLogin(email, password);
        setEmail("");
        setPassword("");
        setShowPassword(false);
    };

    return (
        <div className="flex min-h-dvh w-full flex-col items-center bg-page">
            <header className="sticky top-0 z-10 flex w-full justify-end px-4 py-3">
                <ThemeToggle />
            </header>

            <div className="flex w-full flex-1 items-center justify-center px-4 py-6">
            <div className="w-full max-w-md rounded-3xl border-2 border-emerald-600 bg-surface px-5 py-10 shadow-lg sm:max-w-sm sm:p-10">
                <form onSubmit={submitHandler} className="flex flex-col gap-5">
                    <h1 className="mb-4 text-center text-3xl font-semibold text-content">Log in</h1>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Email"
                        className={inputClass}
                    />
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Password"
                            className={`${inputClass} pr-14`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-muted"
                        >
                            <EyeIcon off={showPassword} />
                        </button>
                    </div>
                    <button
                        type="submit"
                        className="mt-2 w-full cursor-pointer rounded-full bg-emerald-600 px-5 py-4 text-lg font-semibold sm:py-3 sm:text-base text-white hover:bg-emerald-500 active:scale-95"
                    >
                        Log in
                    </button>
                </form>
            </div>
            </div>
        </div>
    );
};

export default Login;