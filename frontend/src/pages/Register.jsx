import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, login } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('buyer')
  const [fieldErrors, setFieldErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const hasUpper = /[A-Z]/.test(password)
  const hasLower = /[a-z]/.test(password)
  const hasMinLen = password.length >= 8
  const hasNumber = /[0-9]/.test(password)

  async function handleSubmit(e) {
    e.preventDefault()
    setFieldErrors({})
    setLoading(true)

    try {
      const res = await register({ full_name: fullName, email, password, role })
      setLoading(false)

      if (res && res.errors) {
        setFieldErrors(res.errors)
        return
      }

      if (res && res.id) {
        const loginRes = await login({ email, password })
        if (loginRes?.role === 'seller') {
          navigate('/dashboard')
        } else {
          navigate('/shop')
        }
      }
    } catch {
      setLoading(false)
      setFieldErrors({ email: 'Network error. Please try again.' })
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-88px)] w-full items-stretch bg-[#fdf5ed] px-4 py-5 sm:px-5">
      {/* ── Left Visual Panel ── */}
      <div className="relative hidden min-h-[760px] grow basis-0 flex-col items-start justify-between overflow-hidden rounded-[32px] px-10 py-10 lg:flex">
        <img
          alt="Golden retriever puppy"
          className="absolute inset-0 h-full w-full flex-none object-cover"
          src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=1000&q=80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(42,26,16,0.85)] via-[rgba(42,26,16,0.15)] to-[rgba(42,26,16,0.35)]" />

        <Link to="/" className="relative flex items-center gap-2 no-underline">
          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#fdf5ed]">
            <span className="font-['Inter'] text-[18px] font-[400] leading-[20px]">
              🐾
            </span>
          </div>
          <span className="font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[28px] tracking-[-0.02em] text-[#fdf5ed]">
            Petify
          </span>
        </Link>

        <div className="relative flex w-full max-w-[460px] flex-col items-start gap-3">
          <h2 className="w-full font-['Bricolage_Grotesque'] text-[48px] font-[800] leading-[50px] tracking-[-0.03em] text-[#fdf5ed]">
            Every pet deserves a good home.
          </h2>
          <p className="w-full font-['DM_Sans'] text-[16px] font-[400] leading-[24px] text-[#f3e2d6]">
            Adopt your next best friend, or help one find theirs.
          </p>
        </div>
      </div>

      {/* ── Right Registration Form ── */}
      <div className="flex grow basis-0 flex-col items-center justify-center px-2 py-8 sm:px-10 lg:px-16">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[440px] flex-col items-start gap-6"
        >
          <div className="flex w-full flex-col items-start gap-2">
            <h1 className="w-full font-['Bricolage_Grotesque'] text-[38px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
              Join Petify
            </h1>
            <p className="w-full font-['DM_Sans'] text-[16px] font-[400] leading-[24px] text-[#6b4c3b]">
              First, tell us what brings you here.
            </p>
          </div>

          {/* Role selector cards */}
          <div className="grid w-full grid-cols-1 items-start gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setRole('buyer')}
              className={`relative flex cursor-pointer flex-col items-start gap-2 self-stretch rounded-[18px] px-4 py-4 text-left transition-colors ${
                role === 'buyer'
                  ? 'border-2 border-solid border-[#8d4f33] bg-[#f3e2d6]'
                  : 'border border-solid border-[#e0d5cc] bg-[#ffffff] hover:border-[#8d4f33]/50'
              }`}
            >
              {role === 'buyer' && (
                <div className="absolute right-3 top-3 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#8d4f33]">
                  <span className="font-['DM_Sans'] text-[11px] font-[700] leading-[12px] text-[#ffffff]">
                    ✓
                  </span>
                </div>
              )}
              <span className="w-full font-['Inter'] text-[26px] leading-[30px]">
                🏡
              </span>
              <span className="w-full font-['Bricolage_Grotesque'] text-[18px] font-[700] leading-[22px] text-[#482e1d]">
                I want to adopt
              </span>
              <span className="w-full font-['DM_Sans'] text-[13px] font-[400] leading-[18px] text-[#6b4c3b]">
                Browse pets and buy safely
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRole('seller')}
              className={`relative flex cursor-pointer flex-col items-start gap-2 self-stretch rounded-[18px] px-4 py-4 text-left transition-colors ${
                role === 'seller'
                  ? 'border-2 border-solid border-[#8d4f33] bg-[#f3e2d6]'
                  : 'border border-solid border-[#e0d5cc] bg-[#ffffff] hover:border-[#8d4f33]/50'
              }`}
            >
              {role === 'seller' && (
                <div className="absolute right-3 top-3 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#8d4f33]">
                  <span className="font-['DM_Sans'] text-[11px] font-[700] leading-[12px] text-[#ffffff]">
                    ✓
                  </span>
                </div>
              )}
              <span className="w-full font-['Inter'] text-[26px] leading-[30px]">
                🏷️
              </span>
              <span className="w-full font-['Bricolage_Grotesque'] text-[18px] font-[700] leading-[22px] text-[#482e1d]">
                I want to sell
              </span>
              <span className="w-full font-['DM_Sans'] text-[13px] font-[400] leading-[18px] text-[#6b4c3b]">
                List pets and manage orders
              </span>
            </button>
          </div>
          {fieldErrors.role && (
            <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
              {fieldErrors.role}
            </span>
          )}

          {/* Full name */}
          <div className="flex w-full flex-col items-start gap-2">
            <label
              htmlFor="register-name"
              className="w-full font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Full name
            </label>
            <input
              id="register-name"
              type="text"
              placeholder="e.g. Abebe Kebede"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="h-12 w-full rounded-[14px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 font-['DM_Sans'] text-[15px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
            />
            {fieldErrors.full_name && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {fieldErrors.full_name}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex w-full flex-col items-start gap-2">
            <label
              htmlFor="register-email"
              className="w-full font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Email
            </label>
            <input
              id="register-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-[14px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 font-['DM_Sans'] text-[15px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
            />
            {fieldErrors.email && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {fieldErrors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="flex w-full flex-col items-start gap-2">
            <label
              htmlFor="register-password"
              className="w-full font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Password
            </label>
            <div className="flex h-12 w-full items-center justify-between rounded-[14px] border-2 border-solid border-[#e0d5cc] bg-[#ffffff] px-4 focus-within:border-[#8d4f33]">
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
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

            {fieldErrors.password && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {fieldErrors.password}
              </span>
            )}

            {/* Live password checklist */}
            <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-1.5 pt-1 sm:grid-cols-2">
              <PasswordCheck met={hasUpper} label="Uppercase letter" />
              <PasswordCheck met={hasLower} label="Lowercase letter" />
              <PasswordCheck met={hasMinLen} label="8+ characters" />
              <PasswordCheck met={hasNumber} label="A number" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-[52px] w-full flex-none cursor-pointer items-center justify-center rounded-full border-none bg-[#8d4f33] font-['DM_Sans'] text-[16px] font-[700] leading-[20px] text-[#fdf5ed] shadow-[0px_8px_20px_0px_#8d4f3340] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>

          <div className="flex w-full items-center justify-center gap-1">
            <span className="font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
              Already have an account?
            </span>
            <Link
              to="/login"
              className="font-['DM_Sans'] text-[14px] font-[700] leading-[20px] text-[#8d4f33] underline"
            >
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

function PasswordCheck({ met, label }) {
  return (
    <div className="flex items-center gap-2 self-stretch">
      <span
        className={`font-['DM_Sans'] text-[13px] font-[700] leading-[18px] ${
          met ? 'text-[#2f5e3d]' : 'text-[#c4b5a8]'
        }`}
      >
        {met ? '✓' : '○'}
      </span>
      <span
        className={`font-['DM_Sans'] text-[13px] font-[500] leading-[18px] ${
          met ? 'text-[#2f5e3d]' : 'text-[#a08c7e]'
        }`}
      >
        {label}
      </span>
    </div>
  )
}
