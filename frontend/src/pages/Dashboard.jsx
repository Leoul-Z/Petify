import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { getListings, createListing, updateListing, deleteListing } from '../api/listings'
import { getSellerOrders } from '../api/orders'
import Footer from '../components/Footer'

const EMPTY_FORM = {
  name: '',
  species: '',
  breed: '',
  age_months: '',
  price_usd: '',
  description: '',
  photo_url: '',
}

const SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']

export default function Dashboard() {
  const { user } = useAuth()
  const formRef = useRef(null)
  const nameInputRef = useRef(null)
  const fileInputRef = useRef(null)

  // Form state
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})
  const [generalError, setGeneralError] = useState('')
  const [photoFileError, setPhotoFileError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Data state
  const [listings, setListings] = useState([])
  const [orders, setOrders] = useState([])
  const [loadingListings, setLoadingListings] = useState(true)
  const [loadingOrders, setLoadingOrders] = useState(true)
  const [listingSearch, setListingSearch] = useState('')

  useEffect(() => {
    fetchListings()
    fetchOrders()
  }, [])

  async function fetchListings() {
    setLoadingListings(true)
    try {
      const data = await getListings({ mine: true })
      const list = Array.isArray(data) ? data : []
      setListings(user?.id ? list.filter((l) => l.seller_id === user.id) : list)
    } catch {
      setListings([])
    } finally {
      setLoadingListings(false)
    }
  }

  async function fetchOrders() {
    setLoadingOrders(true)
    try {
      const data = await getSellerOrders()
      setOrders(Array.isArray(data) ? data : [])
    } catch {
      setOrders([])
    } finally {
      setLoadingOrders(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function processPhotoFile(file) {
    if (!file) return
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(file.type)) {
      setPhotoFileError('Only JPEG, PNG, or WEBP images are allowed.')
      setForm((prev) => ({ ...prev, photo_url: '' }))
      return
    }
    setPhotoFileError('')
    const reader = new FileReader()
    reader.onload = (ev) => {
      setForm((prev) => ({ ...prev, photo_url: ev.target.result }))
    }
    reader.readAsDataURL(file)
  }

  function handlePhotoChange(e) {
    processPhotoFile(e.target.files[0])
  }

  function handlePhotoDrop(e) {
    e.preventDefault()
    processPhotoFile(e.dataTransfer.files[0])
  }

  function populateFormForEdit(listing) {
    setForm({
      name: listing.name || '',
      species: listing.species || '',
      breed: listing.breed || '',
      age_months: listing.age_months != null ? String(listing.age_months) : '',
      price_usd: listing.price_usd != null ? String(listing.price_usd) : '',
      description: listing.description || '',
      photo_url: listing.photo_url || '',
    })
    setEditingId(listing.id)
    setFieldErrors({})
    setGeneralError('')
    setPhotoFileError('')
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function cancelEdit() {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setFieldErrors({})
    setGeneralError('')
    setPhotoFileError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function handleNewListingClick() {
    cancelEdit()
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => nameInputRef.current?.focus(), 200)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFieldErrors({})
    setGeneralError('')
    setSubmitting(true)

    const payload = {
      name: form.name,
      species: form.species,
      breed: form.breed,
      age_months: Number(form.age_months),
      price_usd: Number(form.price_usd),
      description: form.description,
      photo_url: form.photo_url,
    }

    let res
    try {
      res = editingId
        ? await updateListing(editingId, payload)
        : await createListing(payload)
    } catch {
      setGeneralError('Network error. Please try again.')
      setSubmitting(false)
      return
    }

    setSubmitting(false)

    if (res && res.errors) {
      setFieldErrors(res.errors)
      return
    }

    if (res && res.error) {
      setGeneralError(res.error)
      return
    }

    cancelEdit()
    await fetchListings()
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this listing?')) return
    await deleteListing(id)
    await fetchListings()
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString()
  }

  function formatPrice(price) {
    return `Br ${Number(price || 0).toFixed(2)}`
  }

  const activeCount = listings.filter((l) => l.status === 'active').length
  const totalEarned = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.price_usd ?? o.price_paid ?? o.price ?? 0), 0)

  const filteredListings = listings.filter((l) => {
    const q = listingSearch.trim().toLowerCase()
    if (!q) return true
    return (
      (l.name || '').toLowerCase().includes(q) ||
      (l.breed || '').toLowerCase().includes(q) ||
      (l.species || '').toLowerCase().includes(q)
    )
  })

  const firstName = user?.full_name ? user.full_name.trim().split(/\s+/)[0] : 'Seller'

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#fdf5ed]">
      {/* ── Header & Stats ── */}
      <section className="flex w-full max-w-[1280px] flex-col items-start gap-6 px-6 pt-6 pb-8 sm:px-10">
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-2">
            <span className="font-['DM_Sans'] text-[15px] font-[500] leading-[20px] text-[#6b4c3b]">
              Welcome back, {firstName} 👋
            </span>
            <h1 className="font-['Bricolage_Grotesque'] text-[38px] font-[800] leading-[44px] tracking-[-0.03em] text-[#482e1d] sm:text-[48px] sm:leading-[52px]">
              Seller dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={handleNewListingClick}
            className="w-full cursor-pointer rounded-full border-none bg-[#8D4F33] px-6 py-3 font-['DM_Sans'] text-[15px] font-[600] leading-[20px] text-[#fdf5ed] transition-opacity hover:opacity-90 sm:w-auto"
          >
            + New listing
          </button>
        </div>

        <div className="grid w-full grid-cols-1 items-start gap-5 sm:grid-cols-3">
          <div className="flex flex-col items-start gap-2 self-stretch rounded-3xl bg-[#482e1d] px-6 py-6">
            <span className="font-['DM_Sans'] text-[14px] font-[500] leading-[20px] text-[#e0d5cc]">
              Active listings
            </span>
            <span className="font-['Bricolage_Grotesque'] text-[40px] font-[800] leading-[44px] text-[#fdf5ed]">
              {activeCount}
            </span>
          </div>

          <div className="flex flex-col items-start gap-2 self-stretch rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] px-6 py-6">
            <span className="font-['DM_Sans'] text-[14px] font-[500] leading-[20px] text-[#6b4c3b]">
              Orders
            </span>
            <span className="font-['Bricolage_Grotesque'] text-[40px] font-[800] leading-[44px] text-[#482e1d]">
              {orders.length}
            </span>
          </div>

          <div className="flex flex-col items-start gap-2 self-stretch rounded-3xl bg-[#f3e2d6] px-6 py-6">
            <span className="font-['DM_Sans'] text-[14px] font-[500] leading-[20px] text-[#6b4c3b]">
              Earned
            </span>
            <span className="font-['Bricolage_Grotesque'] text-[40px] font-[800] leading-[44px] text-[#8d4f33]">
              Br {totalEarned.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </section>

      {/* ── Main Content: Form + Tables ── */}
      <section className="flex w-full max-w-[1280px] flex-1 flex-col items-start gap-6 px-6 pb-8 sm:px-10 lg:flex-row">
        {/* Left: Create / Edit Listing Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex w-full flex-none flex-col items-start gap-4 rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] px-6 py-6 lg:w-[420px]"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <h2 className="font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
              {editingId ? 'Edit listing' : 'Create new listing'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="cursor-pointer rounded-full border border-solid border-[#e0d5cc] bg-transparent px-3 py-1 font-['DM_Sans'] text-[12px] font-[600] text-[#6b4c3b] hover:text-[#482e1d]"
              >
                Cancel
              </button>
            )}
          </div>

          {generalError && (
            <div className="w-full rounded-xl bg-[#F7E1DC] px-4 py-2.5 font-['DM_Sans'] text-[13px] font-[600] text-[#b3412e]">
              {generalError}
            </div>
          )}

          {/* Pet name */}
          <div className="flex w-full flex-col items-start gap-1.5">
            <label
              htmlFor="pet-name"
              className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Pet name
            </label>
            <input
              id="pet-name"
              ref={nameInputRef}
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Buddy"
              className="h-11 w-full rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 font-['DM_Sans'] text-[14px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
            />
            {fieldErrors.name && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {fieldErrors.name}
              </span>
            )}
          </div>

          {/* Species & Breed */}
          <div className="grid w-full grid-cols-1 items-start gap-3 sm:grid-cols-2">
            <div className="flex flex-col items-start gap-1.5">
              <label
                htmlFor="pet-species"
                className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
              >
                Species
              </label>
              <select
                id="pet-species"
                name="species"
                value={form.species}
                onChange={handleChange}
                required
                className="h-11 w-full cursor-pointer rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 font-['DM_Sans'] text-[14px] text-[#482e1d] focus:border-[#8d4f33] focus:outline-none"
              >
                <option value="" disabled>
                  Select
                </option>
                {SPECIES_OPTIONS.map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
                {form.species && !SPECIES_OPTIONS.includes(form.species) && (
                  <option value={form.species}>{form.species}</option>
                )}
              </select>
              {fieldErrors.species && (
                <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                  {fieldErrors.species}
                </span>
              )}
            </div>

            <div className="flex grow basis-0 flex-col items-start gap-1.5">
              <label
                htmlFor="pet-breed"
                className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
              >
                Breed
              </label>
              <input
                id="pet-breed"
                type="text"
                name="breed"
                value={form.breed}
                onChange={handleChange}
                required
                placeholder="e.g. Beagle"
                className="h-11 w-full rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 font-['DM_Sans'] text-[14px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
              />
              {fieldErrors.breed && (
                <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                  {fieldErrors.breed}
                </span>
              )}
            </div>
          </div>

          {/* Age & Price */}
          <div className="grid w-full grid-cols-1 items-start gap-3 sm:grid-cols-2">
            <div className="flex flex-col items-start gap-1.5">
              <label
                htmlFor="pet-age"
                className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
              >
                Age (months)
              </label>
              <input
                id="pet-age"
                type="number"
                name="age_months"
                value={form.age_months}
                onChange={handleChange}
                required
                min="1"
                placeholder="e.g. 6"
                className="h-11 w-full rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 font-['DM_Sans'] text-[14px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
              />
              {fieldErrors.age_months && (
                <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                  {fieldErrors.age_months}
                </span>
              )}
            </div>

            <div className="flex grow basis-0 flex-col items-start gap-1.5">
              <label
                htmlFor="pet-price"
                className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
              >
                Price (Br)
              </label>
              <input
                id="pet-price"
                type="number"
                name="price_usd"
                value={form.price_usd}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                placeholder="e.g. 250.00"
                className="h-11 w-full rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 font-['DM_Sans'] text-[14px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
              />
              {fieldErrors.price_usd && (
                <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                  {fieldErrors.price_usd}
                </span>
              )}
            </div>
          </div>

          {/* Photo upload */}
          <div className="flex w-full flex-col items-start gap-1.5">
            <span className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]">
              Photo
            </span>
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={handlePhotoDrop}
              className="flex w-full cursor-pointer flex-col items-center gap-1 rounded-[14px] border-2 border-dashed border-[#e0d5cc] bg-[#fdf5ed] px-4 py-5 text-center transition-colors hover:border-[#8d4f33]"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                className="hidden"
              />
              {form.photo_url ? (
                <img
                  src={form.photo_url}
                  alt="Preview"
                  className="mb-1 h-24 w-24 rounded-xl object-cover"
                />
              ) : (
                <span className="font-['Inter'] text-[22px] leading-[26px]">
                  📷
                </span>
              )}
              <span className="font-['DM_Sans'] text-[14px] font-[600] leading-[20px] text-[#8d4f33]">
                {form.photo_url ? 'Click to change photo' : 'Click to upload or drag a photo'}
              </span>
              <span className="font-['DM_Sans'] text-[12px] font-[400] leading-[16px] text-[#a08c7e]">
                JPEG, PNG or WEBP
              </span>
            </label>
            {photoFileError && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {photoFileError}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="flex w-full flex-col items-start gap-1.5">
            <label
              htmlFor="pet-description"
              className="font-['DM_Sans'] text-[13px] font-[600] leading-[18px] text-[#482e1d]"
            >
              Description
            </label>
            <textarea
              id="pet-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={500}
              placeholder="Tell buyers about this pet…"
              className="h-24 w-full resize-none rounded-xl border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-3 py-3 font-['DM_Sans'] text-[14px] leading-[20px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none"
            />
            <span className="self-end font-['DM_Sans'] text-[12px] font-[400] leading-[16px] text-[#a08c7e]">
              {form.description.length}/500
            </span>
            {fieldErrors.description && (
              <span className="font-['DM_Sans'] text-[12px] text-[#b3412e]">
                {fieldErrors.description}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center rounded-full border-none bg-[#8d4f33] py-3 font-['DM_Sans'] text-[15px] font-[600] leading-[20px] text-[#fdf5ed] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? 'Saving…'
              : editingId
              ? 'Update listing'
              : 'Create listing'}
          </button>
        </form>

        {/* Right: My Listings & My Orders */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-6 w-full">
          {/* My Listings Card */}
          <div className="flex w-full flex-col items-start overflow-hidden rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff]">
            <div className="flex w-full flex-wrap items-center justify-between gap-3 px-6 py-5">
              <div className="flex items-center gap-3">
                <h2 className="font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
                  My listings
                </h2>
                <span className="rounded-full bg-[#F3E2D6] px-2.5 py-0.5 font-['DM_Sans'] text-[13px] font-[700] leading-[18px] text-[#8d4f33]">
                  {filteredListings.length}
                </span>
              </div>
              <input
                type="text"
                value={listingSearch}
                onChange={(e) => setListingSearch(e.target.value)}
                placeholder="Search listings…"
                aria-label="Search my listings"
                className="h-10 w-full rounded-full border border-solid border-[#e0d5cc] bg-[#fdf5ed] px-4 font-['DM_Sans'] text-[14px] text-[#482e1d] placeholder:text-[#a08c7e] focus:border-[#8d4f33] focus:outline-none sm:w-[220px]"
              />
            </div>

            {/* Mobile cards */}
            <div className="flex w-full flex-col divide-y divide-[#f0e6dd] border-t border-solid border-[#e0d5cc] md:hidden">
              {loadingListings ? (
                <div className="flex animate-pulse flex-col divide-y divide-[#f0e6dd] px-5">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between gap-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-[#f3e2d6]" />
                        <div className="flex flex-col gap-2">
                          <div className="h-4 w-24 rounded-full bg-[#f3e2d6]" />
                          <div className="h-3 w-32 rounded-full bg-[#fdf5ed]" />
                        </div>
                      </div>
                      <div className="h-6 w-14 rounded-full bg-[#f3e2d6]" />
                    </div>
                  ))}
                </div>
              ) : filteredListings.length === 0 ? (
                <div className="px-6 py-10 text-center font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
                  No listings found.
                </div>
              ) : (
                filteredListings.map((listing) => {
                  const statusLabel = listing.status
                    ? listing.status.charAt(0).toUpperCase() + listing.status.slice(1)
                    : 'Active'
                  const isActive = listing.status === 'active'
                  return (
                    <div key={listing.id} className="flex flex-col gap-3 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {listing.photo_url ? (
                            <img
                              src={listing.photo_url}
                              alt={listing.name}
                              className="h-12 w-12 flex-none rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-[#f3e2d6] text-lg">
                              🐾
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-['DM_Sans'] text-[15px] font-[700] text-[#482e1d]">
                              {listing.name}
                            </p>
                            <p className="truncate font-['DM_Sans'] text-[13px] text-[#6b4c3b]">
                              {listing.species} • {listing.breed} • {listing.age_months} mo
                            </p>
                          </div>
                        </div>
                        <span
                          className={`flex-none rounded-full px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                            isActive
                              ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                              : 'bg-[#F3E2D6] text-[#8d4f33]'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="font-['DM_Sans'] text-[15px] font-[700] text-[#8d4f33]">
                          {formatPrice(listing.price_usd)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => populateFormForEdit(listing)}
                            className="cursor-pointer rounded-full border border-solid border-[#E0D5CC] bg-transparent px-3.5 py-1.5 font-['DM_Sans'] text-[13px] font-[600] text-[#482e1d]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(listing.id)}
                            className="cursor-pointer rounded-full border-none bg-[#F7E1DC] px-3.5 py-1.5 font-['DM_Sans'] text-[13px] font-[600] text-[#b3412e]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden w-full overflow-x-auto md:block">
              <div className="min-w-[640px]">
                <div className="flex w-full items-center gap-4 border-y border-solid border-[#e0d5cc] bg-[#fbf1e8] px-6 py-3">
                  <span className="grow basis-0 font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    PET
                  </span>
                  <span className="w-[70px] flex-none font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    SPECIES
                  </span>
                  <span className="w-14 flex-none font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    AGE
                  </span>
                  <span className="w-[90px] flex-none font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    PRICE
                  </span>
                  <span className="w-[74px] flex-none font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    STATUS
                  </span>
                  <span className="w-[136px] flex-none text-right font-['DM_Sans'] text-[12px] font-[700] leading-[16px] tracking-[0.06em] text-[#6b4c3b]">
                    ACTIONS
                  </span>
                </div>

                {loadingListings ? (
                  <div className="flex animate-pulse flex-col divide-y divide-[#f0e6dd] px-6">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex items-center justify-between gap-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-xl bg-[#f3e2d6]" />
                          <div className="flex flex-col gap-2">
                            <div className="h-4 w-24 rounded-full bg-[#f3e2d6]" />
                            <div className="h-3 w-32 rounded-full bg-[#fdf5ed]" />
                          </div>
                        </div>
                        <div className="h-4 w-16 rounded-full bg-[#fdf5ed]" />
                        <div className="h-4 w-12 rounded-full bg-[#fdf5ed]" />
                        <div className="h-4 w-20 rounded-full bg-[#f3e2d6]" />
                        <div className="h-6 w-16 rounded-full bg-[#f3e2d6]" />
                      </div>
                    ))}
                  </div>
                ) : filteredListings.length === 0 ? (
                  <div className="px-6 py-10 text-center font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
                    No listings found.
                  </div>
                ) : (
                  filteredListings.map((listing, idx) => {
                    const isLast = idx === filteredListings.length - 1
                    const statusLabel = listing.status
                      ? listing.status.charAt(0).toUpperCase() + listing.status.slice(1)
                      : 'Active'
                    const isActive = listing.status === 'active'

                    return (
                      <div
                        key={listing.id}
                        className={`flex w-full items-center gap-4 px-6 py-3.5 ${
                          isLast ? '' : 'border-b border-solid border-[#f0e6dd]'
                        }`}
                      >
                        <div className="flex min-w-0 grow basis-0 items-center gap-3">
                          {listing.photo_url ? (
                            <img
                              src={listing.photo_url}
                              alt={listing.name}
                              className="h-11 w-11 flex-none rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#f3e2d6] text-lg">
                              🐾
                            </div>
                          )}
                          <div className="flex min-w-0 flex-col items-start">
                            <span className="w-full truncate font-['DM_Sans'] text-[15px] font-[700] leading-[20px] text-[#482e1d]">
                              {listing.name}
                            </span>
                            <span className="w-full truncate font-['DM_Sans'] text-[13px] font-[400] leading-[18px] text-[#6b4c3b]">
                              {listing.breed}
                            </span>
                          </div>
                        </div>

                        <span className="w-[70px] flex-none font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#482e1d]">
                          {listing.species}
                        </span>
                        <span className="w-14 flex-none font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#482e1d]">
                          {listing.age_months} mo
                        </span>
                        <span className="w-[90px] flex-none font-['DM_Sans'] text-[14px] font-[700] leading-[20px] text-[#8d4f33]">
                          {formatPrice(listing.price_usd)}
                        </span>

                        <div className="flex w-[74px] flex-none items-start">
                          <span
                            className={`rounded-full px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] leading-[16px] ${
                              isActive
                                ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                                : 'bg-[#F3E2D6] text-[#8d4f33]'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </div>

                        <div className="flex w-[136px] flex-none items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => populateFormForEdit(listing)}
                            className="cursor-pointer rounded-full border border-solid border-[#E0D5CC] bg-transparent px-3 py-1.5 font-['DM_Sans'] text-[13px] font-[600] leading-[16px] text-[#482e1d] hover:border-[#8d4f33]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(listing.id)}
                            className="cursor-pointer rounded-full border-none bg-[#F7E1DC] px-3 py-1.5 font-['DM_Sans'] text-[13px] font-[600] leading-[16px] text-[#b3412e] hover:bg-[#f0cec7]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>

          {/* My Orders Card */}
          <div className="flex w-full flex-col items-start gap-4 rounded-3xl border border-solid border-[#e0d5cc] bg-[#ffffff] px-6 py-6">
            <h2 className="font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
              My orders
            </h2>

            {loadingOrders ? (
              <div className="flex w-full animate-pulse flex-col divide-y divide-[#f0e6dd]">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 py-4">
                    <div className="h-4 w-28 rounded-full bg-[#f3e2d6]" />
                    <div className="h-4 w-20 rounded-full bg-[#f3e2d6]" />
                    <div className="h-4 w-24 rounded-full bg-[#fdf5ed]" />
                    <div className="h-6 w-20 rounded-full bg-[#f3e2d6]" />
                  </div>
                ))}
              </div>
            ) : orders.length === 0 ? (
              <div className="flex w-full flex-col items-center gap-2 rounded-[18px] border-2 border-dashed border-[#e0d5cc] bg-[#fdf5ed] px-6 py-10">
                <div className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#f3e2d6]">
                  <span className="font-['Inter'] text-[26px] leading-[30px]">
                    📦
                  </span>
                </div>
                <span className="font-['DM_Sans'] text-[16px] font-[700] leading-[22px] text-[#482e1d]">
                  No orders yet
                </span>
                <span className="max-w-[360px] text-center font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
                  When a buyer adopts one of your pets, it&#39;ll show up here.
                </span>
              </div>
            ) : (
              <>
                {/* Mobile order cards */}
                <div className="flex w-full flex-col divide-y divide-[#f0e6dd] md:hidden">
                  {orders.map((order) => (
                    <div key={order.id} className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-['DM_Sans'] text-[15px] font-[700] text-[#482e1d]">
                          {order.pet_name || '—'}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                            order.status === 'confirmed'
                              ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                              : 'bg-[#F7E1DC] text-[#b3412e]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[13px] font-['DM_Sans'] text-[#6b4c3b]">
                        <span>Buyer: {order.buyer_name || '—'}</span>
                        <span>{formatDate(order.created_at)}</span>
                      </div>
                      <span className="font-['DM_Sans'] text-[14px] font-[700] text-[#8d4f33]">
                        {formatPrice(order.price_usd ?? order.price_paid ?? order.price)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Desktop table */}
                <div className="hidden w-full overflow-x-auto md:block">
                  <table className="w-full min-w-[520px] border-collapse">
                    <thead>
                      <tr className="border-y border-solid border-[#e0d5cc] bg-[#fbf1e8]">
                        <th className="px-4 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                          PET NAME
                        </th>
                        <th className="px-4 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                          PRICE
                        </th>
                        <th className="px-4 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                          DATE
                        </th>
                        <th className="px-4 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                          BUYER
                        </th>
                        <th className="px-4 py-3 text-left font-['DM_Sans'] text-[12px] font-[700] tracking-[0.06em] text-[#6b4c3b]">
                          STATUS
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="border-b border-solid border-[#f0e6dd] last:border-b-0"
                        >
                          <td className="px-4 py-3.5 font-['DM_Sans'] text-[14px] font-[700] text-[#482e1d]">
                            {order.pet_name || '—'}
                          </td>
                          <td className="px-4 py-3.5 font-['DM_Sans'] text-[14px] font-[700] text-[#8d4f33]">
                            {formatPrice(order.price_usd ?? order.price_paid ?? order.price)}
                          </td>
                          <td className="px-4 py-3.5 font-['DM_Sans'] text-[14px] text-[#6b4c3b]">
                            {formatDate(order.created_at)}
                          </td>
                          <td className="px-4 py-3.5 font-['DM_Sans'] text-[14px] text-[#482e1d]">
                            {order.buyer_name || '—'}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`rounded-full px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] ${
                                order.status === 'confirmed'
                                  ? 'bg-[#E3EDE4] text-[#2f5e3d]'
                                  : 'bg-[#F7E1DC] text-[#b3412e]'
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mt-16 w-full">
        <Footer />
      </div>
    </div>
  )
}
