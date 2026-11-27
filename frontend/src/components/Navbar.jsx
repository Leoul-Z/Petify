import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  const firstName = user?.full_name ? user.full_name.trim().split(/\s+/)[0] : ''
  const initial = firstName ? firstName[0].toUpperCase() : 'U'

  return (
    <header className="w-full bg-[#fdf5ed]">
      <nav className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-10">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#8d4f33]">
            <span className="font-['Inter'] text-[18px] font-[400] leading-[20px] text-[#fdf5ed]">
              🐾
            </span>
          </div>
          <span className="font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[28px] tracking-[-0.02em] text-[#482e1d]">
            petify
          </span>
        </Link>

        {/* Center pill nav */}
        <div className="flex items-center gap-1 rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] px-1 py-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  active
                    ? "rounded-full bg-[#482E1D] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#fdf5ed] no-underline transition-colors"
                    : "rounded-full px-4 py-2 font-['DM_Sans'] text-[14px] font-[500] leading-[18px] text-[#6b4c3b] no-underline transition-colors hover:text-[#482e1d]"
                }
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* Right auth / user controls */}
        {user === undefined ? (
          <div className="h-10 w-36" />
        ) : user === null ? (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-2.5 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] no-underline hover:text-[#8d4f33]"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-[#8D4F33] px-5 py-2.5 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#fdf5ed] no-underline transition-opacity hover:opacity-90"
            >
              Get started
            </Link>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {user.role === 'seller' && (
              <Link
                to="/dashboard"
                className={
                  pathname === '/dashboard'
                    ? "rounded-full bg-[#482E1D] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#fdf5ed] no-underline"
                    : "rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] no-underline hover:border-[#8d4f33]"
                }
              >
                Dashboard
              </Link>
            )}
            {user.role === 'buyer' && (
              <Link
                to="/orders"
                className={
                  pathname === '/orders'
                    ? "rounded-full bg-[#482E1D] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#fdf5ed] no-underline"
                    : "rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] no-underline hover:border-[#8d4f33]"
                }
              >
                My Orders
              </Link>
            )}

            <div className="hidden items-center gap-2 rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] py-1 pl-1 pr-3 sm:flex">
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f3e2d6]">
                <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[16px] text-[#8d4f33]">
                  {initial}
                </span>
              </div>
              <span className="font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]">
                Hi, {firstName}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="cursor-pointer rounded-full border border-solid border-[#482E1D] bg-transparent px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] transition-colors hover:bg-[#482e1d] hover:text-[#fdf5ed]"
            >
              Log out
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
