import { ThemeToggle2 } from "../ui/ThemeToggles";
import { useAuth } from "../../Hooks/useAuth";

function Header({ icon, title, description }) {
  const { user, isAuthenticated } = useAuth();

  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div
          aria-hidden="true"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 sm:flex dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20"
        >
          {icon}
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold leading-tight tracking-tight text-gray-950 sm:text-xl dark:text-white">
            {title}
          </h1>
          <p className="hidden truncate text-xs text-gray-600 sm:block dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <ThemeToggle2 />

        {isAuthenticated && (
          <div className="flex items-center gap-2 py-1 pl-1 leading-tight">
            <div
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-xs font-semibold text-white dark:bg-white dark:text-gray-950"
            >
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-xs font-semibold text-gray-800 dark:text-gray-100">
                {user.name}
              </p>
              <p className="text-[11px] font-medium capitalize text-gray-600 dark:text-gray-400">
                {user.role}
              </p>
            </div>
            <span className="sr-only sm:hidden">
              Signed in as {user.name}, {user.role}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
