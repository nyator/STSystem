import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import { ROLES } from '../utils/AuthUtil'
import PageTitle from '../components/ui/PageTitle'

const Dashboard = lazy(() => import('../pages/Dashboard'))
const Ticket = lazy(() => import('../pages/Ticket'))
const Team = lazy(() => import('../pages/Team'))
const Settings = lazy(() => import('../pages/Settings'))
const Login = lazy(() => import('../pages/Login'))
const NotFound = lazy(() => import('../pages/NotFound'))

function PageFallback() {
    return (
        <div role="status" aria-live="polite" className="flex h-full min-h-[50vh] items-center justify-center">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />
            <span className="sr-only">Loading</span>
        </div>
    )
}

const page = (title, element) => (
    <>
        <PageTitle title={title} />
        {element}
    </>
)

function MainContent() {
    return (
        <Suspense fallback={<PageFallback />}>
            <Routes>
                <Route path="/login" element={page('Sign in', <Login />)} />
                <Route path="/" element={<ProtectedRoute>{page('Dashboard', <Dashboard />)}</ProtectedRoute>} />
                <Route path="/tickets" element={<ProtectedRoute>{page('Tickets', <Ticket />)}</ProtectedRoute>} />
                <Route path="/team" element={<ProtectedRoute roles={[ROLES.ADMIN]}>{page('Team', <Team />)}</ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute>{page('Settings', <Settings />)}</ProtectedRoute>} />
                <Route path="*" element={<ProtectedRoute>{page('Page not found', <NotFound />)}</ProtectedRoute>} />
            </Routes>
        </Suspense>
    )
}

export default MainContent
