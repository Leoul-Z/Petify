import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth()

  if (user === undefined) {
    return (
      <div className="flex min-h-[calc(100vh-88px)] w-full flex-col items-center justify-center gap-3 bg-[#fdf5ed] px-6">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-solid border-[#f3e2d6] border-t-[#8d4f33]" />
        <span className="font-['DM_Sans'] text-[14px] font-[600] text-[#6b4c3b]">
          Loading your account…
        </span>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />

  return children
}
