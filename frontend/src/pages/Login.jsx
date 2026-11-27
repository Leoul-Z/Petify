import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await login({ email, password })
      setLoading(false)

      if (res?.error) {
        setError('Invalid email or password')
        return
      }

      if (res?.id) {
        if (res.role === 'seller') {
          navigate('/dashboard')
        } else {
          navigate('/shop')
        }
      }
    } catch {
      setLoading(false)
      setError('Network error. Please try again.')
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-88px)] w-full items-stretch bg-[#fdf5ed] px-4 py-5 sm:px-5">
      {/* ── Left Visual Panel ── */}
      <div className="relative hidden min-h-[760px] grow basis-0 flex-col items-start justify-between overflow-hidden rounded-[32px] px-10 py-10 lg:flex">
        <img
          alt="Dogs running together"
          className="absolute inset-0 h-full w-full flex-none object-cover"
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1000&q=80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(42,26,16,0.85)] via-[rgba(42,26,16,0.15)] to-[rgba(42,26,16,0.35)]" />

        <Link to="/" className="relative flex items-center gap-2 no-underline">
          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#fdf5ed]">
            <span className="font-['Inter'] text-[18px] font-[400] leading-[20px]">
              🐾
            </span>
          </div>
          <span className="font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[28px] tracking-[-0.02em] text-[#fdf5ed]">
            petify
          </span>
        </Link>

        <div className="relative flex w-full max-w-[460px] flex-col items-start gap-3">
          <h2 className="w-full font-['Bricolage_Grotesque'] text-[48px] font-[800] leading-[50px] tracking-[-0.03em] text-[#fdf5ed]">
            Someone&#39;s been waiting for you.
          </h2>
          <p className="w-full font-['DM_Sans'] text-[16px] font-[400] leading-[24px] text-[#f3e2d6]">
            Log in to pick up where you left off.
          </p>
        </div>
      </div>

      {/* ── Right Login Form ── */}
      <div className="flex grow basis-0 flex-col items-center justify-center px-2 py-8 sm:px-10 lg:px-16">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[420px] flex-col items-start gap-7"
        >
          <div className="flex w-full flex-col items-start gap-2">
            <h1 className="w-full font-['Bricolage_Grotesque'] text-[38px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
              Welcome back
            </h1>
            <p className="w-full font-['DM_Sans'] text-[16px] font-[400] leading-[24px] text-[#6b4c3b]">
              Log in to adopt, track orders or manage your listings.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="w-full rounded-2xl bg-[#F7E1DC] px-4 py-3 font-['DM_Sans'] text-[14px] font-[600] text-[#b3412e]"
            >
              {error}
            </div>
          )}

          {/* Email */}
          <div className="flex w-full flex-col items-start gap-2">
            <label
              htmlFor="login-email"
              className="w-full font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-[14px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 font-['DM_Sans'] text-[15px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex w-full flex-col items-start gap-2">
            <label
              htmlFor="login-password"
              className="w-full font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Password
            </label>
            <div className="flex h-12 w-full items-center justify-between rounded-[14px] border-2 border-solid border-[#e0d5cc] bg-[#ffffff] px-4 focus-within:border-[#8d4f33]">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border-none bg-transparent font-['DM_Sans'] text-[15px] text-[#482e1d] placeholder:text-[#a08c7e] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="ml-2 flex-none cursor-pointer border-none bg-transparent font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#8d4f33]"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-[52px] w-full flex-none cursor-pointer items-center justify-center rounded-full border-none bg-[#8d4f33] font-['DM_Sans'] text-[16px] font-[700] leading-[20px] text-[#fdf5ed] shadow-[0px_8px_20px_0px_#8d4f3340] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Log in'}
          </button>

          <div className="flex w-full items-center justify-center gap-1">
            <span className="font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
              New here?
            </span>
            <Link
              to="/register"
              className="font-['DM_Sans'] text-[14px] font-[700] leading-[20px] text-[#8d4f33] underline"
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
