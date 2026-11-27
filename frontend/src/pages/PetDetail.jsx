import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getListing } from '../api/listings'
import { createOrder } from '../api/orders'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'

export default function PetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  const [modalOpen, setModalOpen] = useState(false)
  const [orderLoading, setOrderLoading] = useState(false)
  const [orderError, setOrderError] = useState('')

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    getListing(id)
      .then((data) => {
        if (!data || data.error || !data.id) {
          setNotFound(true)
        } else {
          setListing(data)
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  function handleAdoptClick() {
    if (!user) {
      navigate('/login')
      return
    }
    setOrderError('')
    setModalOpen(true)
  }

  async function handleConfirmPay() {
    setOrderLoading(true)
    setOrderError('')
    try {
      const res = await createOrder(listing.id)
      if (res && res.id) {
        navigate('/orders')
      } else {
        setOrderError(res?.error || 'Payment failed. Please try again.')
      }
    } catch {
      setOrderError('An unexpected error occurred. Please try again.')
    } finally {
      setOrderLoading(false)
    }
  }

  function handleCloseModal() {
    if (orderLoading) return
    setModalOpen(false)
    setOrderError('')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
        <main className="flex w-full max-w-[1280px] flex-1 flex-col items-start gap-8 px-6 pt-4 pb-24 sm:px-10">
          <div className="h-9 w-32 animate-pulse rounded-full bg-[#f3e2d6]" />
          <div className="grid w-full animate-pulse grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="h-[340px] w-full rounded-[32px] bg-[#f3e2d6] sm:h-[480px] lg:col-span-7" />
            <div className="flex flex-col gap-5 rounded-[32px] border border-solid border-[#e0d5cc] bg-[#ffffff] p-7 sm:p-9 lg:col-span-5">
              <div className="flex justify-between">
                <div className="h-7 w-20 rounded-full bg-[#f3e2d6]" />
                <div className="h-7 w-24 rounded-full bg-[#f3e2d6]" />
              </div>
              <div className="h-10 w-48 rounded-full bg-[#f3e2d6]" />
              <div className="h-8 w-32 rounded-full bg-[#f3e2d6]" />
              <div className="flex gap-3 border-y border-dashed border-[#e0d5cc] py-4">
                <div className="h-14 w-28 rounded-2xl bg-[#fdf5ed]" />
                <div className="h-14 w-24 rounded-2xl bg-[#fdf5ed]" />
              </div>
              <div className="h-20 w-full rounded-2xl bg-[#fdf5ed]" />
              <div className="h-[52px] w-full rounded-full bg-[#f3e2d6]" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
        <main className="flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center sm:px-10">
          <span className="text-4xl">🐾</span>
          <h1 className="font-['Bricolage_Grotesque'] text-[36px] font-[800] text-[#482e1d]">
            Pet not found
          </h1>
          <p className="font-['DM_Sans'] text-[16px] text-[#6b4c3b]">
            This listing may have been removed or doesn&#39;t exist.
          </p>
          <Link
            to="/shop"
            className="mt-2 rounded-full bg-[#8d4f33] px-6 py-3 font-['DM_Sans'] text-[15px] font-[600] text-[#fdf5ed] no-underline transition-opacity hover:opacity-90"
          >
            Back to Shop
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const isUnavailable = listing.status === 'sold' || listing.status === 'deleted'
  const formattedPrice = Number(listing.price_usd || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      <main className="flex w-full max-w-[1280px] flex-1 flex-col items-start gap-8 px-6 pt-4 pb-24 sm:px-10">
        {/* Back link */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full border border-solid border-[#e0d5cc] bg-[#ffffff] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d] no-underline transition-colors hover:border-[#8d4f33]"
        >
          ← Back to Shop
        </Link>

        {/* Two-column detail layout */}
        <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Pet Photo */}
          <div className="lg:col-span-7">
            {listing.photo_url ? (
              <img
                src={listing.photo_url}
                alt={listing.name}
                className="h-[340px] w-full rounded-[32px] border border-solid border-[#e0d5cc] object-cover sm:h-[480px]"
              />
            ) : (
              <div
                role="img"
                aria-label="No photo available"
                className="flex h-[340px] w-full flex-col items-center justify-center gap-2 rounded-[32px] border border-solid border-[#e0d5cc] bg-[#f3e2d6] text-[#8d4f33] sm:h-[480px]"
              >
                <span className="text-5xl">🐾</span>
                <span className="font-['DM_Sans'] text-[15px] font-[500]">
                  No photo available
                </span>
              </div>
            )}
          </div>

          {/* Right: Info Card */}
          <div className="flex flex-col items-start gap-6 rounded-[32px] border border-solid border-[#e0d5cc] bg-[#ffffff] p-7 sm:p-9 lg:col-span-5">
            {/* Badges */}
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              {listing.species && (
                <span className="rounded-full bg-[#F3E2D6] px-3 py-1 font-['DM_Sans'] text-[13px] font-[700] text-[#8d4f33]">
                  {listing.species}
                </span>
              )}
              <span
                className={`rounded-full px-3 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                  isUnavailable
                    ? 'bg-[#F7E1DC] text-[#b3412e]'
                    : 'bg-[#E3EDE4] text-[#2f5e3d]'
                }`}
              >
                {isUnavailable ? 'Unavailable' : 'Available'}
              </span>
            </div>

            {/* Name & Price */}
            <div className="flex w-full flex-col items-start gap-2">
              <h1 className="font-['Bricolage_Grotesque'] text-[38px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
                {listing.name}
              </h1>
              <p className="font-['Bricolage_Grotesque'] text-[30px] font-[800] leading-[34px] text-[#8d4f33]">
                Br {formattedPrice}
              </p>
            </div>

            {/* Meta pills */}
            <div className="flex w-full flex-wrap items-center gap-2 border-y border-dashed border-[#e0d5cc] py-4">
              {listing.breed && (
                <div className="flex flex-col gap-0.5 rounded-2xl bg-[#fdf5ed] px-4 py-2.5">
                  <span className="font-['DM_Sans'] text-[11px] font-[700] tracking-[0.06em] text-[#a08c7e]">
                    BREED
                  </span>
                  <span className="font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d]">
                    {listing.breed}
                  </span>
                </div>
              )}
              {listing.age_months != null && (
                <div className="flex flex-col gap-0.5 rounded-2xl bg-[#fdf5ed] px-4 py-2.5">
                  <span className="font-['DM_Sans'] text-[11px] font-[700] tracking-[0.06em] text-[#a08c7e]">
                    AGE
                  </span>
                  <span className="font-['DM_Sans'] text-[14px] font-[600] text-[#482e1d]">
                    {listing.age_months} month{Number(listing.age_months) !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            {listing.description && (
              <div className="flex w-full flex-col gap-1.5">
                <span className="font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#8d4f33]">
                  ABOUT {listing.name.toUpperCase()}
                </span>
                <p className="font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
                  {listing.description}
                </p>
              </div>
            )}

            {/* Seller name (if available) */}
            {listing.seller_name && (
              <p className="font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
                Listed by <strong className="text-[#482e1d]">{listing.seller_name}</strong>
              </p>
            )}

            {/* Unavailability banner */}
            {isUnavailable && (
              <div
                role="alert"
                className="w-full rounded-2xl bg-[#F7E1DC] px-4 py-3 text-center font-['DM_Sans'] text-[14px] font-[600] text-[#b3412e]"
              >
                This pet is no longer available.
              </div>
            )}

            {/* Adopt / Buy button */}
            <button
              type="button"
              onClick={isUnavailable ? undefined : handleAdoptClick}
              disabled={isUnavailable}
              aria-disabled={isUnavailable}
              className={
                isUnavailable
                  ? "flex h-[52px] w-full cursor-not-allowed items-center justify-center rounded-full border-none bg-[#e0d5cc] font-['DM_Sans'] text-[16px] font-[700] text-[#a08c7e]"
                  : "flex h-[52px] w-full cursor-pointer items-center justify-center rounded-full border-none bg-[#8d4f33] font-['DM_Sans'] text-[16px] font-[700] text-[#fdf5ed] shadow-[0px_8px_20px_0px_#8d4f3340] transition-opacity hover:opacity-90"
              }
            >
              Adopt / Buy
            </button>
          </div>
        </div>
      </main>

      <Footer />

      {/* ── Order Summary Modal ── */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal()
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1a10]/50 px-4 backdrop-blur-sm"
        >
          <div className="flex w-full max-w-[440px] flex-col gap-5 rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] p-8 shadow-[0px_20px_48px_0px_#2a1a1033]">
            <div className="flex flex-col gap-1">
              <span className="font-['DM_Sans'] text-[12px] font-[700] tracking-[0.08em] text-[#8d4f33]">
                CONFIRM ADOPTION
              </span>
              <h2
                id="modal-title"
                className="font-['Bricolage_Grotesque'] text-[28px] font-[800] leading-[32px] text-[#482e1d]"
              >
                Order summary
              </h2>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl bg-[#fdf5ed] p-4">
              <div className="flex items-center justify-between font-['DM_Sans'] text-[15px] text-[#482e1d]">
                <span className="text-[#6b4c3b]">Pet</span>
                <span className="font-[700]">{listing.name}</span>
              </div>
              <div className="flex items-center justify-between font-['DM_Sans'] text-[15px] text-[#482e1d]">
                <span className="text-[#6b4c3b]">Price</span>
                <span className="font-[600]">Br {formattedPrice}</span>
              </div>
              <div className="border-t border-dashed border-[#e0d5cc] pt-3 flex items-center justify-between">
                <span className="font-['DM_Sans'] text-[16px] font-[700] text-[#482e1d]">
                  Total
                </span>
                <span className="font-['Bricolage_Grotesque'] text-[22px] font-[800] text-[#8d4f33]">
                  Br {formattedPrice}
                </span>
              </div>
            </div>

            {orderError && (
              <div
                role="alert"
                className="rounded-2xl bg-[#F7E1DC] px-4 py-3 font-['DM_Sans'] text-[14px] font-[600] text-[#b3412e]"
              >
                {orderError}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={orderLoading}
                className="w-full cursor-pointer rounded-full border border-solid border-[#e0d5cc] bg-transparent px-6 py-3 font-['DM_Sans'] text-[15px] font-[600] text-[#482e1d] hover:border-[#8d4f33] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPay}
                disabled={orderLoading}
                className="w-full cursor-pointer rounded-full border-none bg-[#8d4f33] px-6 py-3 font-['DM_Sans'] text-[15px] font-[700] text-[#fdf5ed] shadow-[0px_8px_20px_0px_#8d4f3340] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {orderLoading ? 'Processing…' : 'Confirm & Pay'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
