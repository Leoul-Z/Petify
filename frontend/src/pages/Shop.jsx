import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getListings } from '../api/listings'
import ListingCard from '../components/ListingCard'
import Footer from '../components/Footer'

const SPECIES_TABS = [
  { label: 'All', value: '' },
  { label: 'Dog', value: 'Dog' },
  { label: 'Cat', value: 'Cat' },
  { label: 'Bird', value: 'Bird' },
  { label: 'Rabbit', value: 'Rabbit' },
  { label: 'Other', value: 'Other' },
]

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(() => searchParams.get('search') || '')
  const [species, setSpecies] = useState(() => searchParams.get('species') || '')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const debounceTimer = useRef(null)

  const fetchListings = useCallback(async (filters) => {
    setLoading(true)
    try {
      const data = await getListings(filters)
      setListings(Array.isArray(data) ? data : [])
    } catch {
      setListings([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Re-fetch when species, minPrice, or maxPrice change (also handles initial mount)
  useEffect(() => {
    fetchListings({ search, species, minPrice, maxPrice })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [species, minPrice, maxPrice])

  function handleSearchChange(e) {
    const value = e.target.value
    setSearch(value)

    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      fetchListings({ search: value, species, minPrice, maxPrice })
    }, 300)
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Header & Filter Bar ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-6 px-6 py-8 sm:px-10">
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-2">
            <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#8d4f33]">
              SHOP
            </span>
            <h1 className="font-['Bricolage_Grotesque'] text-[40px] font-[800] leading-[46px] tracking-[-0.035em] text-[#482e1d] sm:text-[56px] sm:leading-[60px]">
              Find your pet
            </h1>
          </div>
          <span className="font-['DM_Sans'] text-[15px] font-[500] leading-[22px] text-[#6b4c3b]">
            {loading
              ? 'Loading pets…'
              : `${listings.length} pet${listings.length === 1 ? '' : 's'} available`}
          </span>
        </div>

        {/* Filter bar */}
        <div className="flex w-full flex-col items-stretch gap-3 rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] px-3 py-3 shadow-[0px_8px_24px_0px_#482e1d0f] lg:flex-row lg:items-center">
          {/* Search input */}
          <div className="flex h-12 grow items-center gap-2 rounded-full bg-[#fdf5ed] px-4">
            <svg
              className="flex-none text-[18px]"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <ellipse
                cx="11"
                cy="11"
                rx="7"
                ry="7"
                fill="none"
                stroke="rgb(141 79 51)"
                strokeWidth="2"
              />
              <path
                d="m20 20-3.5-3.5"
                fill="none"
                stroke="rgb(141 79 51)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by name or breed…"
              value={search}
              onChange={handleSearchChange}
              aria-label="Search pets"
              className="w-full border-none bg-transparent font-['DM_Sans'] text-[15px] font-[400] leading-[20px] text-[#482e1d] placeholder:text-[#a08c7e] focus:outline-none"
            />
          </div>

          {/* Species pills */}
          <div className="flex flex-wrap items-center gap-1 rounded-2xl bg-[#fdf5ed] px-1 py-1 sm:rounded-full">
            {SPECIES_TABS.map((tab) => {
              const active = species === tab.value
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setSpecies(tab.value)}
                  className={
                    active
                      ? "cursor-pointer rounded-full border-none bg-[#482E1D] px-4 py-2 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#fdf5ed] transition-colors"
                      : "cursor-pointer rounded-full border-none bg-transparent px-3 py-2 font-['DM_Sans'] text-[14px] font-[500] leading-[18px] text-[#6b4c3b] transition-colors hover:text-[#482e1d]"
                  }
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Min / Max price */}
          <div className="flex w-full items-center gap-2 lg:w-auto">
            <div className="flex h-12 min-w-0 flex-1 items-center gap-1 rounded-full bg-[#fdf5ed] px-4 lg:w-[120px] lg:flex-none">
              <span className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#8d4f33]">
                Br
              </span>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                min="0"
                onChange={(e) => setMinPrice(e.target.value)}
                aria-label="Minimum price"
                className="w-full min-w-0 border-none bg-transparent font-['DM_Sans'] text-[14px] font-[400] leading-[18px] text-[#482e1d] placeholder:text-[#a08c7e] focus:outline-none"
              />
            </div>
            <span className="font-['DM_Sans'] text-[14px] font-[400] leading-[18px] text-[#a08c7e]">
              –
            </span>
            <div className="flex h-12 min-w-0 flex-1 items-center gap-1 rounded-full bg-[#fdf5ed] px-4 lg:w-[120px] lg:flex-none">
              <span className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#8d4f33]">
                Br
              </span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                min="0"
                onChange={(e) => setMaxPrice(e.target.value)}
                aria-label="Maximum price"
                className="w-full min-w-0 border-none bg-transparent font-['DM_Sans'] text-[14px] font-[400] leading-[18px] text-[#482e1d] placeholder:text-[#a08c7e] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Listings Grid ── */}
      <section className="flex w-full max-w-[1280px] flex-1 flex-col items-start gap-6 px-6 pb-24 sm:px-10">
        {loading ? (
          <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse flex-col overflow-hidden rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff]"
              >
                <div className="h-60 w-full bg-[#f3e2d6]" />
                <div className="flex w-full flex-col gap-3 px-5 py-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-6 w-28 rounded-full bg-[#f3e2d6]" />
                    <div className="h-6 w-14 rounded-full bg-[#f3e2d6]" />
                  </div>
                  <div className="h-4 w-36 rounded-full bg-[#fdf5ed]" />
                  <div className="flex items-center justify-between border-t border-dashed border-[#e0d5cc] pt-3">
                    <div className="h-6 w-24 rounded-full bg-[#f3e2d6]" />
                    <div className="h-10 w-10 rounded-full bg-[#f3e2d6]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-[#e0d5cc] bg-[#ffffff] py-16 text-center">
            <span className="text-3xl">🐾</span>
            <span className="font-['Bricolage_Grotesque'] text-[22px] font-[800] text-[#482e1d]">
              No pets found
            </span>
            <span className="font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
              Try adjusting your search or clearing the filters.
            </span>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}
