import { useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleLogout() {
    setMenuOpen(false)
    await logout()
    navigate('/')
  }

  const firstName = user?.full_name ? user.full_name.trim().split(/\s+/)[0] : ''
  const initial = firstName ? firstName[0].toUpperCase() : 'U'

  return (
    <header className="w-full bg-[#fdf5ed]">
      <nav className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-5 sm:px-10 sm:py-6">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 no-underline"
        >
          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#8d4f33]">
            <span className="font-['Inter'] text-[18px] font-[400] leading-[20px] text-[#fdf5ed]">
              🐾
            </span>
          </div>
          <span className="font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[28px] tracking-[-0.02em] text-[#482e1d]">
            Petify
          </span>
        </Link>

        {/* Desktop center pill nav */}
        <div className="hidden items-center gap-1 rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] px-1 py-1 md:flex">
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

        {/* Desktop right auth / user controls */}
        <div className="hidden items-center gap-3 md:flex">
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
            <div className="flex items-center gap-3">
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

              <div className="flex items-center gap-2 rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] py-1 pl-1 pr-3">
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
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] text-[#482e1d] md:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="mx-5 mb-4 flex flex-col gap-3 rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] p-4 shadow-[0px_8px_24px_0px_#482e1d14] sm:mx-10 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={
                    active
                      ? "rounded-2xl bg-[#482E1D] px-4 py-2.5 font-['DM_Sans'] text-[15px] font-[600] text-[#fdf5ed] no-underline"
                      : "rounded-2xl px-4 py-2.5 font-['DM_Sans'] text-[15px] font-[500] text-[#6b4c3b] no-underline hover:bg-[#fdf5ed]"
                  }
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="border-t border-dashed border-[#e0d5cc] pt-3">
            {user === undefined ? null : user === null ? (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full border border-solid border-[#e0d5cc] px-4 py-2.5 text-center font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d] no-underline"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full bg-[#8D4F33] px-4 py-2.5 text-center font-['DM_Sans'] text-[14px] font-[600] text-[#fdf5ed] no-underline"
                >
                  Get started
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 px-2 py-1">
                  <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f3e2d6]">
                    <span className="font-['DM_Sans'] text-[13px] font-[700] text-[#8d4f33]">
                      {initial}
                    </span>
                  </div>
                  <span className="font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d]">
                    Hi, {firstName}
                  </span>
                </div>
                {user.role === 'seller' && (
                  <Link
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-[#482E1D] px-4 py-2.5 text-center font-['DM_Sans'] text-[14px] font-[600] text-[#fdf5ed] no-underline"
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === 'buyer' && (
                  <Link
                    to="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-[#482E1D] px-4 py-2.5 text-center font-['DM_Sans'] text-[14px] font-[600] text-[#fdf5ed] no-underline"
                  >
                    My Orders
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="cursor-pointer rounded-full border border-solid border-[#482E1D] bg-transparent px-4 py-2.5 font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d]"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
