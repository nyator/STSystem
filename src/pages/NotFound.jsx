import { Link, useLocation } from "react-router-dom"
import { LuArrowLeft, LuTicketX } from "react-icons/lu"

function NotFound() {
    const { pathname } = useLocation()

    return (
        <div className="flex min-h-full items-center justify-center p-6">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                    <LuTicketX size={24} aria-hidden="true" />
                </div>
                <p className="font-mono text-xs font-medium text-gray-500 dark:text-gray-400">404</p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight text-gray-950 dark:text-white">
                    This page isn't on any ticket
                </h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Nothing lives at <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[13px] text-gray-800 dark:bg-gray-800 dark:text-gray-200">{pathname}</code>. The link may be old, or the page was moved.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <Link to="/" className="btn-lift inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700">
                        <LuArrowLeft size={16} aria-hidden="true" />
                        Back to dashboard
                    </Link>
                    <Link to="/tickets" className="btn-lift inline-flex h-10 items-center rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-800 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800">
                        View tickets
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default NotFound
