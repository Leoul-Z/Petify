import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center bg-[#482e1d]">
      <div className="flex w-full max-w-[1280px] flex-col justify-between gap-12 px-6 py-16 sm:px-10 md:flex-row md:items-start">
        <div className="flex max-w-[320px] flex-col items-start gap-4">
          <Link
            to="/"
            className="w-full font-['Bricolage_Grotesque'] text-[28px] font-[800] leading-[32px] text-[#fdf5ed] no-underline"
          >
            🐾 petify
          </Link>
          <span className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#e0d5cc]">
            Connecting loving homes with pets that need them.
          </span>
          <div className="flex w-full flex-wrap items-start gap-2">
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full border border-solid border-[#6B4C3B] px-3 py-1.5 font-['DM_Sans'] text-[13px] font-[500] leading-[18px] text-[#fdf5ed] no-underline hover:bg-[#6B4C3B]/40"
            >
              Facebook
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full border border-solid border-[#6B4C3B] px-3 py-1.5 font-['DM_Sans'] text-[13px] font-[500] leading-[18px] text-[#fdf5ed] no-underline hover:bg-[#6B4C3B]/40"
            >
              Instagram
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="rounded-full border border-solid border-[#6B4C3B] px-3 py-1.5 font-['DM_Sans'] text-[13px] font-[500] leading-[18px] text-[#fdf5ed] no-underline hover:bg-[#6B4C3B]/40"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-start gap-12 sm:gap-20">
          <div className="flex flex-col items-start gap-3">
            <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#c9a48e]">
              EXPLORE
            </span>
            <Link
              to="/shop"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              About
            </Link>
            <Link
              to="/faq"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              FAQ
            </Link>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#c9a48e]">
              ACCOUNT
            </span>
            <Link
              to="/login"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              Register
            </Link>
            <Link
              to="/orders"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              My orders
            </Link>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#c9a48e]">
              CONTACT
            </span>
            <a
              href="mailto:hello@petify.com"
              className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed] no-underline hover:underline"
            >
              hello@petify.com
            </a>
            <span className="font-['DM_Sans'] text-[15px] font-[400] leading-[22px] text-[#fdf5ed]">
              Addis Ababa
            </span>
          </div>
        </div>
      </div>

      <div className="flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-solid border-[#6b4c3b] px-6 py-6 sm:px-10">
        <span className="font-['DM_Sans'] text-[13px] font-[400] leading-[18px] text-[#c9a48e]">
          © {new Date().getFullYear()} Petify. All rights reserved.
        </span>
        <span className="font-['DM_Sans'] text-[13px] font-[400] leading-[18px] text-[#c9a48e]">
          Made with ♥ for pets
        </span>
      </div>
    </footer>
  )
}
