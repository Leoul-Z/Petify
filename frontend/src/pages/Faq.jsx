import { useState } from 'react'
import Footer from '../components/Footer'

const FAQ_ITEMS = [
  {
    question: 'How does adopting on Petify work?',
    answer:
      'Create a buyer account, find a pet in the Shop and press "Adopt / Buy". After you confirm the order summary, the pet is marked as sold and your order shows up as confirmed in My Orders.',
  },
  {
    question: 'Is payment safe?',
    answer:
      'Yes. All orders on Petify are confirmed instantly and securely. Once you confirm your order summary, the listing is reserved for you and recorded in your Order History.',
  },
  {
    question: 'How do I become a seller?',
    answer:
      'Register for a Seller account (or select "Seller" when signing up), then head to your Seller Dashboard. Fill in the listing form with your pet\'s details and a photo, and your listing will go live right away.',
  },
  {
    question: 'What happens if a pet is already sold?',
    answer:
      'Once a pet is adopted, its listing status changes to sold and it is no longer shown in the active Shop results. If you visit its direct link, you\'ll see an unavailability notice.',
  },
  {
    question: 'Can I edit or remove my listing?',
    answer:
      'Yes. From your Seller Dashboard, click "Edit" on any of your listings to update its details or photo, or click "Delete" to remove it from the marketplace.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Header ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-4 px-6 py-12 sm:px-10">
        <span className="w-full font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#8d4f33]">
          HELP CENTER
        </span>
        <h1 className="w-full font-['Bricolage_Grotesque'] text-[44px] font-[800] leading-[1.03] tracking-[-0.035em] text-[#482e1d] sm:text-[58px] lg:text-[68px] lg:leading-[70px]">
          Questions, answered.
        </h1>
        <p className="w-full max-w-[560px] font-['DM_Sans'] text-[17px] font-[400] leading-[28px] text-[#6b4c3b]">
          Everything you need to know about adopting, buying and selling pets on
          Petify.
        </p>
      </section>

      {/* ── Accordion + Contact Card ── */}
      <section className="flex w-full max-w-[1280px] flex-1 flex-col items-start gap-8 px-6 pb-24 sm:px-10 lg:flex-row">
        <div className="flex w-full grow basis-0 flex-col items-start gap-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={item.question}
                className={`flex w-full flex-col items-start gap-3 rounded-3xl border border-solid bg-[#ffffff] px-7 py-6 transition-all ${
                  isOpen
                    ? 'border-[#8d4f33] shadow-[0px_8px_24px_0px_#482e1d14]'
                    : 'border-[#e0d5cc]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent p-0 text-left"
                >
                  <span className="font-['Bricolage_Grotesque'] text-[20px] font-[700] leading-[26px] text-[#482e1d] sm:text-[22px] sm:leading-[28px]">
                    {item.question}
                  </span>
                  <div
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-colors ${
                      isOpen ? 'bg-[#8d4f33]' : 'bg-[#f3e2d6]'
                    }`}
                  >
                    <span
                      className={`font-['DM_Sans'] text-[20px] font-[500] leading-[20px] ${
                        isOpen ? 'text-[#fdf5ed]' : 'text-[#8d4f33]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <p className="w-full max-w-[640px] font-['DM_Sans'] text-[16px] font-[400] leading-[26px] text-[#6b4c3b]">
                    {item.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {/* Contact card */}
        <div className="flex w-full flex-none flex-col items-start gap-4 rounded-[28px] bg-[#482e1d] px-8 py-8 lg:w-[360px]">
          <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#fdf5ed]">
            <span className="font-['Inter'] text-[22px] font-[400] leading-[24px]">
              💬
            </span>
          </div>
          <h2 className="w-full font-['Bricolage_Grotesque'] text-[28px] font-[800] leading-[32px] text-[#fdf5ed]">
            Still have questions?
          </h2>
          <p className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#e0d5cc]">
            Our team usually replies within a day.
          </p>
          <a
            href="mailto:hello@petify.com"
            className="rounded-full bg-[#FDF5ED] px-5 py-3 font-['DM_Sans'] text-[15px] font-[700] leading-[20px] text-[#482e1d] no-underline transition-opacity hover:opacity-90"
          >
            hello@petify.com
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
