import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Story Header ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start justify-between gap-8 px-6 py-12 sm:px-10 lg:flex-row lg:items-end lg:gap-16">
        <div className="flex max-w-[680px] flex-col items-start gap-5">
          <span className="w-full font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#8d4f33]">
            OUR STORY
          </span>
          <h1 className="w-full font-['Bricolage_Grotesque'] text-[44px] font-[800] leading-[1.03] tracking-[-0.035em] text-[#482e1d] sm:text-[58px] lg:text-[68px] lg:leading-[70px]">
            Every pet deserves a home that fits.
          </h1>
        </div>
        <p className="max-w-[420px] pb-2 font-['DM_Sans'] text-[17px] font-[400] leading-[28px] text-[#6b4c3b]">
          Petify connects pet sellers and buyers online. Every account is
          verified, every listing is clear, and adopting takes just a few
          clicks, so more pets end up where they belong.
        </p>
      </section>

      {/* ── Banner Image ── */}
      <section className="flex w-full max-w-[1280px] items-start px-6 pb-20 sm:px-10 sm:pb-24">
        <img
          alt="Happy dogs running together"
          className="h-[280px] w-full flex-none rounded-[32px] object-cover sm:h-[420px]"
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1400&q=80"
        />
      </section>

      {/* ── Our Values ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-6 pb-20 sm:px-10 sm:pb-24">
        <h2 className="w-full font-['Bricolage_Grotesque'] text-[36px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
          Our values
        </h2>
        <div className="grid w-full grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] bg-[#f3e2d6] px-7 py-7">
            <span className="w-full font-['Inter'] text-[28px] font-[400] leading-[32px] text-[#8d4f33]">
              ♥
            </span>
            <h3 className="w-full font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
              Care first
            </h3>
            <p className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
              A pet&#39;s wellbeing comes before any sale. We want every match
              to last.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-7 py-7">
            <span className="w-full font-['Inter'] text-[28px] font-[400] leading-[32px]">
              📋
            </span>
            <h3 className="w-full font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
              Honest listings
            </h3>
            <p className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
              Real photos, breed, age and price up front. No surprises on pickup
              day.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] bg-[#482e1d] px-7 py-7">
            <span className="font-['DM_Sans'] text-[28px] font-[700] leading-[32px] text-[#f3e2d6]">
              ✓
            </span>
            <h3 className="w-full font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#fdf5ed]">
              Safe adoption
            </h3>
            <p className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#e0d5cc]">
              Verified accounts and instant order confirmation for buyers and
              sellers.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-7 py-7">
            <span className="w-full font-['Inter'] text-[28px] font-[400] leading-[32px]">
              🐾
            </span>
            <h3 className="w-full font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
              Community
            </h3>
            <p className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
              Built for pet lovers in Ethiopia, by people who love pets too.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="flex w-full max-w-[1280px] items-start px-6 pb-24 sm:px-10">
        <div className="flex grow basis-0 flex-col items-start justify-between gap-6 self-stretch rounded-[36px] bg-[#8d4f33] px-8 py-10 sm:px-14 sm:py-12 md:flex-row md:items-center">
          <h2 className="font-['Bricolage_Grotesque'] text-[32px] font-[800] leading-[38px] tracking-[-0.03em] text-[#fdf5ed] sm:text-[40px] sm:leading-[44px]">
            Ready to meet your new friend?
          </h2>
          <Link
            to="/shop"
            className="flex-none rounded-full bg-[#FDF5ED] px-7 py-4 font-['DM_Sans'] text-[16px] font-[700] leading-[20px] text-[#482e1d] no-underline transition-opacity hover:opacity-90"
          >
            Browse pets →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
