import { useState } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { LuLogOut, LuSettings } from "react-icons/lu"
import Header from "../components/dashboard/Header"
import ThemeToggle from "../components/ui/ThemeToggles"
import LogoutConfirmModal from "../components/ui/logoutConfirmModal"
import { useAuth } from "../Hooks/useAuth"

function Section({ title, description, children }) {
    return (
        <section className="grid gap-4 border-b border-gray-100 py-6 first:pt-0 last:border-0 last:pb-0 md:grid-cols-[14rem_1fr] dark:border-gray-800">
            <div>
                <h2 className="text-sm font-semibold text-gray-950 dark:text-white">{title}</h2>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">{description}</p>
            </div>
            <div>{children}</div>
        </section>
    )
}

function Settings() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [confirmOpen, setConfirmOpen] = useState(false)

    const handleLogout = () => {
        setConfirmOpen(false)
        toast.success("Signed out")
        logout()
        navigate("/login", { replace: true })
    }

    return (
        <div>
            <div className="sticky top-0 z-10 w-full border-b border-gray-200 bg-white/95 p-4 backdrop-blur dark:border-gray-800 dark:bg-[#0f141b]/95">
                <Header
                    icon={<LuSettings size={16} />}
                    title="Settings"
                    description="Your account and how the app looks."
                />
            </div>

            <div className="m-2 rounded-xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900">
                <Section title="Account" description="The account you're signed in with.">
                    <div className="flex items-center gap-3">
                        <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-950 text-sm font-semibold text-white dark:bg-white dark:text-gray-950">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <dl className="min-w-0">
                            <dt className="sr-only">Name</dt>
                            <dd className="truncate text-sm font-semibold text-gray-950 dark:text-white">{user.name}</dd>
                            <dt className="sr-only">Email and role</dt>
                            <dd className="truncate text-xs text-gray-600 dark:text-gray-400">
                                {user.email} · <span className="capitalize">{user.role}</span>
                            </dd>
                        </dl>
                    </div>
                </Section>

                <Section title="Appearance" description="Saved on this device.">
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <span className="text-sm text-gray-800 dark:text-gray-200">Dark mode</span>
                    </div>
                </Section>

                <Section title="Session" description="Sign out of STSystem on this device.">
                    <button
                        type="button"
                        onClick={() => setConfirmOpen(true)}
                        className="btn-lift inline-flex h-10 items-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-medium text-red-700 hover:border-red-300 hover:bg-red-50 dark:border-red-500/30 dark:bg-transparent dark:text-red-300 dark:hover:bg-red-500/10"
                    >
                        <LuLogOut size={16} aria-hidden="true" />
                        Sign out
                    </button>
                </Section>
            </div>

            {confirmOpen && (
                <LogoutConfirmModal
                    isOpen={confirmOpen}
                    onCancel={() => setConfirmOpen(false)}
                    submit={handleLogout}
                />
            )}
        </div>
    )
}

export default Settings
