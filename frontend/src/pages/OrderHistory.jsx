import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getBuyerOrders } from '../api/orders'
import Footer from '../components/Footer'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString()
}

function formatPrice(price) {
  return `Br ${Number(price || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export default function OrderHistory() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getBuyerOrders()
        setOrders(Array.isArray(data) ? data : [])
      } catch {
        setOrders([])
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Header ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-2 px-6 pt-6 pb-8 sm:px-10">
        <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#8d4f33]">
          ACCOUNT
        </span>
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <h1 className="font-['Bricolage_Grotesque'] text-[38px] font-[800] leading-[44px] tracking-[-0.03em] text-[#482e1d] sm:text-[48px] sm:leading-[52px]">
            My orders
          </h1>
          <Link
            to="/shop"
            className="rounded-full border border-solid border-[#482E1D] px-5 py-2.5 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] no-underline transition-colors hover:bg-[#482e1d] hover:text-[#fdf5ed]"
          >
            Browse more pets →
          </Link>
        </div>
      </section>

      {/* ── Orders Card ── */}
      <section className="flex w-full max-w-[1280px] flex-1 flex-col items-start px-6 pb-24 sm:px-10">
        <div className="flex w-full flex-col items-start overflow-hidden rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff]">
          <div className="flex w-full items-center justify-between px-6 py-5">
            <div className="flex items-center gap-3">
              <h2 className="font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
                Order history
              </h2>
              <span className="rounded-full bg-[#F3E2D6] px-2.5 py-0.5 font-['DM_Sans'] text-[13px] font-[700] leading-[18px] text-[#8d4f33]">
                {orders.length}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="flex w-full animate-pulse flex-col divide-y divide-[#f0e6dd] border-t border-solid border-[#e0d5cc] px-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-[#f3e2d6]" />
                    <div className="flex flex-col gap-2">
                      <div className="h-4 w-28 rounded-full bg-[#f3e2d6]" />
                      <div className="h-3 w-20 rounded-full bg-[#fdf5ed]" />
                    </div>
                  </div>
                  <div className="h-4 w-20 rounded-full bg-[#f3e2d6]" />
                  <div className="h-6 w-20 rounded-full bg-[#f3e2d6]" />
                </div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="w-full px-6 pb-6">
              <div className="flex w-full flex-col items-center gap-3 rounded-[18px] border-2 border-dashed border-[#e0d5cc] bg-[#fdf5ed] px-6 py-12 text-center">
                <div className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#f3e2d6]">
                  <span className="font-['Inter'] text-[26px] leading-[30px]">
                    📦
                  </span>
                </div>
                <span className="font-['DM_Sans'] text-[16px] font-[700] leading-[22px] text-[#482e1d]">
                  No orders yet
                </span>
                <span className="max-w-[360px] font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
                  Once you adopt a pet from the Shop, your confirmed orders will
                  appear here.
                </span>
                <Link
                  to="/shop"
                  className="mt-1 rounded-full bg-[#8d4f33] px-6 py-2.5 font-['DM_Sans'] text-[14px] font-[600] text-[#fdf5ed] no-underline transition-opacity hover:opacity-90"
                >
                  Browse pets
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Mobile order cards */}
              <div className="flex w-full flex-col divide-y divide-[#f0e6dd] border-t border-solid border-[#e0d5cc] md:hidden">
                {orders.map((order) => {
                  const isConfirmed = order.status === 'confirmed'
                  const isCancelled = order.status === 'cancelled'
                  const statusLabel = order.status
                    ? order.status.charAt(0).toUpperCase() + order.status.slice(1)
                    : 'Confirmed'

                  return (
                    <div key={order.id} className="flex flex-col gap-3 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {order.photo_url ? (
                            <img
                              src={order.photo_url}
                              alt={order.pet_name}
                              className="h-12 w-12 flex-none rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-[#f3e2d6] text-lg">
                              🐾
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-['DM_Sans'] text-[15px] font-[700] text-[#482e1d]">
                              {order.pet_name || '—'}
                            </p>
                            <p className="font-['DM_Sans'] text-[13px] text-[#6b4c3b]">
                              {formatDate(order.created_at)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`flex-none rounded-full px-3 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                            isConfirmed
                              ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                              : isCancelled
                              ? 'bg-[#F7E1DC] text-[#b3412e]'
                              : 'bg-[#F3E2D6] text-[#8d4f33]'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-dashed border-[#e0d5cc] pt-2.5">
                        <span className="font-['DM_Sans'] text-[13px] text-[#6b4c3b]">
                          Price paid
                        </span>
                        <span className="font-['DM_Sans'] text-[15px] font-[700] text-[#8d4f33]">
                          {formatPrice(order.price_usd ?? order.price_paid ?? order.price)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Desktop table */}
              <div className="hidden w-full overflow-x-auto md:block">
                <table className="w-full min-w-[600px] border-collapse">
                  <thead>
                    <tr className="border-y border-solid border-[#e0d5cc] bg-[#fbf1e8]">
                      <th className="px-6 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                        PET
                      </th>
                      <th className="px-6 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                        PRICE PAID
                      </th>
                      <th className="px-6 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                        DATE
                      </th>
                      <th className="px-6 py-3 text-right font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                        STATUS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      const isConfirmed = order.status === 'confirmed'
                      const isCancelled = order.status === 'cancelled'
                      const statusLabel = order.status
                        ? order.status.charAt(0).toUpperCase() + order.status.slice(1)
                        : 'Confirmed'

                      return (
                        <tr
                          key={order.id}
                          className="border-b border-solid border-[#f0e6dd] last:border-b-0"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {order.photo_url ? (
                                <img
                                  src={order.photo_url}
                                  alt={order.pet_name}
                                  className="h-12 w-12 flex-none rounded-xl object-cover"
                                />
                              ) : (
                                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-[#f3e2d6] text-lg">
                                  🐾
                                </div>
                              )}
                              <span className="font-['DM_Sans'] text-[15px] font-[700] text-[#482e1d]">
                                {order.pet_name || '—'}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-['DM_Sans'] text-[15px] font-[700] text-[#8d4f33]">
                            {formatPrice(order.price_usd ?? order.price_paid ?? order.price)}
                          </td>
                          <td className="px-6 py-4 font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
                            {formatDate(order.created_at)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span
                              className={`inline-block rounded-full px-3 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                                isConfirmed
                                  ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                                  : isCancelled
                                  ? 'bg-[#F7E1DC] text-[#b3412e]'
                                  : 'bg-[#F3E2D6] text-[#8d4f33]'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
