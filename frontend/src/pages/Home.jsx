import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getListings } from '../api/listings'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'

const POPULAR_SPECIES = [
  { label: 'Dogs', value: 'Dog' },
  { label: 'Cats', value: 'Cat' },
  { label: 'Birds', value: 'Bird' },
  { label: 'Rabbits', value: 'Rabbit' },
]

const SHOWCASE_PETS = [
  {
    id: null,
    name: 'Biscuit',
    species: 'Dog',
    breed: 'Golden Retriever',
    age_months: 4,
    price_usd: 4500,
    photo_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&q=80',
  },
  {
    id: null,
    name: 'Mimi',
    species: 'Cat',
    breed: 'Tabby',
    age_months: 7,
    price_usd: 1800,
    photo_url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
  },
  {
    id: null,
    name: 'Bruno',
    species: 'Dog',
    breed: 'Pug',
    age_months: 12,
    price_usd: 3200,
    photo_url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
  },
  {
    id: null,
    name: 'Peanut',
    species: 'Other',
    breed: 'Syrian Hamster',
    age_months: 3,
    price_usd: 450,
    photo_url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&q=80',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [species, setSpecies] = useState('')
  const [listings, setListings] = useState([])
  const [loadingListings, setLoadingListings] = useState(true)

  useEffect(() => {
    getListings()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setListings(data.slice(0, 4))
        }
      })
      .catch(() => {
        // Fall back to showcase cards if API is unreachable
      })
      .finally(() => setLoadingListings(false))
  }, [])

  function handleSearchSubmit(e) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set('search', search.trim())
    if (species) params.set('species', species)
    const query = params.toString()
    navigate(query ? `/shop?${query}` : '/shop')
  }

  function handleSpeciesPill(value) {
    navigate(`/shop?species=${encodeURIComponent(value)}`)
  }

  const displayedPets = listings.length > 0 ? listings : SHOWCASE_PETS
  const sellerCtaTo = user?.role === 'seller' ? '/dashboard' : '/register'

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Hero ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-center gap-10 px-5 pt-6 pb-16 sm:px-10 sm:pt-10 sm:pb-20 lg:flex-row lg:gap-14">
        <div className="flex w-full grow basis-0 flex-col items-start gap-6 sm:gap-7">
          <h1 className="w-full font-['Bricolage_Grotesque'] text-[40px] font-[800] leading-[1.04] tracking-[-0.035em] text-[#482e1d] sm:text-[64px] lg:text-[76px] lg:leading-[76px]">
            Find your new family member.
          </h1>

          <p className="w-full max-w-[480px] font-['DM_Sans'] text-[16px] font-[400] leading-[26px] text-[#6b4c3b] sm:text-[18px] sm:leading-[28px]">
            Dogs, cats, birds and rabbits from verified sellers. Browse, meet,
            and bring them home safely.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full max-w-[540px] flex-col items-stretch gap-2 rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] p-2.5 shadow-[0px_8px_24px_0px_#482e1d14] sm:flex-row sm:items-center sm:rounded-full sm:px-2 sm:py-2"
          >
            <div className="flex grow items-center gap-2 px-3 py-2 sm:py-0">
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or breed…"
                aria-label="Search by name or breed"
                className="w-full min-w-0 border-none bg-transparent font-['DM_Sans'] text-[15px] font-[400] leading-[20px] text-[#482e1d] placeholder:text-[#a08c7e] focus:outline-none"
              />
            </div>

            <div className="flex items-center border-t border-solid border-[#e0d5cc] px-3 pt-2 sm:border-t-0 sm:border-l sm:pt-0">
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                aria-label="Filter by species"
                className="w-full cursor-pointer border-none bg-transparent py-1 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] focus:outline-none sm:w-auto sm:py-0"
              >
                <option value="">All species</option>
                <option value="Dog">Dogs</option>
                <option value="Cat">Cats</option>
                <option value="Bird">Birds</option>
                <option value="Rabbit">Rabbits</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full border-none bg-[#8D4F33] px-6 py-3 font-['DM_Sans'] text-[15px] font-[600] leading-[20px] text-[#fdf5ed] transition-opacity hover:opacity-90 sm:w-auto"
            >
              Search
            </button>
          </form>

          {/* Popular species pills */}
          <div className="flex w-full flex-wrap items-center gap-2">
            <span className="font-['DM_Sans'] text-[13px] font-[500] leading-[18px] text-[#a08c7e]">
              Popular:
            </span>
            {POPULAR_SPECIES.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSpeciesPill(item.value)}
                className="cursor-pointer rounded-full border-none bg-[#F3E2D6] px-3 py-1 font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#8d4f33] transition-colors hover:bg-[#ebd1be]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile 2x2 photo grid */}
        <div className="grid w-full grid-cols-2 gap-3 sm:hidden">
          <img
            alt="Happy dogs"
            className="aspect-square w-full rounded-2xl object-cover"
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80"
          />
          <img
            alt="Curious cat"
            className="aspect-square w-full rounded-2xl object-cover"
            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80"
          />
          <img
            alt="Cute rabbit"
            className="aspect-square w-full rounded-2xl object-cover"
            src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&q=80"
          />
          <img
            alt="Colorful bird"
            className="aspect-square w-full rounded-2xl object-cover"
            src="https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&q=80"
          />
        </div>

        {/* Desktop/Tablet collage */}
        <div className="relative hidden h-[540px] w-[540px] flex-none items-start sm:flex">
          <img
            alt="Happy dogs"
            className="absolute left-0 top-0 h-[340px] w-[300px] flex-none rounded-[32px] object-cover"
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80"
          />
          <img
            alt="Curious cat"
            className="absolute right-0 top-10 h-60 w-[220px] flex-none rounded-[32px] object-cover"
            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80"
          />
          <img
            alt="Cute rabbit"
            className="absolute bottom-0 right-6 h-[260px] w-[260px] flex-none rounded-full object-cover"
            src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&q=80"
          />
          <img
            alt="Colorful bird"
            className="absolute bottom-6 left-10 h-40 w-40 flex-none rounded-[28px] object-cover"
            src="https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&q=80"
          />
        </div>
      </section>

      {/* ── Just Listed ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-6 pb-24 sm:px-10">
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-2">
            <span className="font-['DM_Sans'] text-[13px] font-[700] leading-[18px] tracking-[0.08em] text-[#8d4f33]">
              JUST LISTED
            </span>
            <h2 className="font-['Bricolage_Grotesque'] text-[36px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
              Ready to meet you
            </h2>
          </div>
          <Link
            to="/shop"
            className="rounded-full border border-solid border-[#482E1D] px-5 py-2.5 font-['DM_Sans'] text-[14px] font-[600] leading-[18px] text-[#482e1d] no-underline transition-colors hover:bg-[#482e1d] hover:text-[#fdf5ed]"
          >
            Browse all pets →
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loadingListings
            ? Array.from({ length: 4 }).map((_, i) => (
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
              ))
            : displayedPets.map((pet, idx) => {
            const target = pet.id ? `/pet/${pet.id}` : '/shop'
            const formattedPrice = Number(pet.price_usd).toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })

            return (
              <div
                key={pet.id || `${pet.name}-${idx}`}
                onClick={() => navigate(target)}
                className="flex cursor-pointer flex-col items-start self-stretch overflow-hidden rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] transition-transform hover:-translate-y-1"
              >
                {pet.photo_url ? (
                  <img
                    alt={pet.name}
                    className="h-60 w-full flex-none object-cover"
                    src={pet.photo_url}
                  />
                ) : (
                  <div className="flex h-60 w-full flex-none items-center justify-center bg-[#f3e2d6] text-4xl">
                    🐾
                  </div>
                )}
                <div className="flex w-full flex-col items-start gap-3 px-5 py-5">
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="truncate font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
                      {pet.name}
                    </span>
                    <span className="flex-none rounded-full bg-[#F3E2D6] px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] leading-[16px] text-[#8d4f33]">
                      {pet.species}
                    </span>
                  </div>
                  <span className="w-full truncate font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
                    {pet.breed} • {pet.age_months} months
                  </span>
                  <div className="flex w-full items-center justify-between border-t border-dashed border-[#e0d5cc] pt-3">
                    <span className="font-['Bricolage_Grotesque'] text-[22px] font-[800] leading-[26px] text-[#8d4f33]">
                      Br {formattedPrice}
                    </span>
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#482e1d]">
                      <span className="font-['DM_Sans'] text-[16px] font-[600] leading-[18px] text-[#fdf5ed]">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Why Petify? ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-6 pb-24 sm:px-10">
        <h2 className="w-full font-['Bricolage_Grotesque'] text-[36px] font-[800] leading-[42px] tracking-[-0.03em] text-[#482e1d] sm:text-[44px] sm:leading-[48px]">
          Why Petify?
        </h2>
        <div className="grid w-full grid-cols-1 items-start gap-6 md:grid-cols-3">
          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] bg-[#f3e2d6] px-8 py-8">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#8d4f33] text-[#ffffff]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="w-full font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[30px] text-[#482e1d]">
              Verified sellers
            </span>
            <span className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
              Every seller signs up with a real account, so you always know who
              you&#39;re buying from.
            </span>
          </div>

          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] bg-[#482e1d] px-8 py-8">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#fdf5ed] text-[#482e1d]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <span className="w-full font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[30px] text-[#fdf5ed]">
              Safe adoption
            </span>
            <span className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#e0d5cc]">
              Pay once and the pet is reserved for you. Your order is confirmed
              instantly.
            </span>
          </div>

          <div className="flex flex-col items-start gap-4 self-stretch rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] px-8 py-8">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#f3e2d6] text-[#8d4f33]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <span className="w-full font-['Bricolage_Grotesque'] text-[26px] font-[800] leading-[30px] text-[#482e1d]">
              Find your match
            </span>
            <span className="w-full font-['DM_Sans'] text-[15px] font-[400] leading-[24px] text-[#6b4c3b]">
              Filter by species, breed and budget to find the one that fits your
              home.
            </span>
          </div>
        </div>
      </section>

      {/* ── Seller CTA Banner ── */}
      <section className="flex w-full max-w-[1280px] items-start px-6 pb-24 sm:px-10">
        <div className="flex grow basis-0 flex-col items-start justify-between gap-6 self-stretch overflow-hidden rounded-[36px] bg-[#8d4f33] px-8 py-10 sm:px-14 sm:py-12 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3">
            <span className="w-full font-['Bricolage_Grotesque'] text-[32px] font-[800] leading-[38px] tracking-[-0.03em] text-[#fdf5ed] sm:text-[40px] sm:leading-[44px]">
              Have pets looking for a home?
            </span>
            <span className="w-full font-['DM_Sans'] text-[17px] font-[400] leading-[26px] text-[#f3e2d6]">
              List them on Petify in a couple of minutes and manage orders from
              one dashboard.
            </span>
          </div>
          <Link
            to={sellerCtaTo}
            className="flex-none rounded-full bg-[#FDF5ED] px-7 py-4 font-['DM_Sans'] text-[16px] font-[700] leading-[20px] text-[#482e1d] no-underline transition-opacity hover:opacity-90"
          >
            {user?.role === 'seller' ? 'Go to dashboard →' : 'Become a seller →'}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
