import { useSyncExternalStore } from "react";

const iconProps = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

const MoonIcon = () => (
    <svg {...iconProps}>
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
);

const SunIcon = () => (
    <svg {...iconProps}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
    </svg>
);

// Re-render whenever data-theme on <html> changes
const subscribe = (onChange) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
};

const getTheme = () => document.documentElement.dataset.theme;

const ThemeToggle = () => {
    const isDark = useSyncExternalStore(subscribe, getTheme) === "dark";

    const toggleTheme = () => {
        const next = isDark ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        localStorage.setItem("theme", next);
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-emerald-600 px-4 py-2 text-sm font-medium"
        >
            {isDark ? <SunIcon /> : <MoonIcon />}
            {isDark ? "Light mode" : "Dark mode"}
        </button>
    );
};

export default ThemeToggle;