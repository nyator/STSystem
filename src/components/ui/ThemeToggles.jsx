import { useContext } from "react";
import { ThemeContext } from "../../context/themeContextObject";
import { LuSunMedium, LuMoon } from "react-icons/lu";

function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div className='flex space-x-2 items-center'>
            <div className="toggle-switch">
                <input
                    type="checkbox"
                    id="toggle"
                    className="toggle-input"
                    checked={theme === "dark"}
                    onChange={toggleTheme}
                    aria-label="Toggle dark mode"
                />
                <label htmlFor="toggle" className="slider"></label>
            </div>
        </div>
    );
}

function ThemeToggle2() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <button type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"} className="flex h-9 w-9 items-center justify-center rounded-full transition-[transform,background-color] duration-200 hover:rotate-12 hover:bg-gray-100 active:scale-90 dark:hover:bg-gray-800">
            {theme === 'dark' ? <LuSunMedium size={18} aria-hidden="true" className="text-amber-400" /> : <LuMoon size={18} aria-hidden="true" className="text-blue-600" />}
        </button>
    );
}

export { ThemeToggle as default, ThemeToggle2 };
