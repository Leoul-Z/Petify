import { useNavigate } from 'react-router-dom'

export default function ListingCard({ listing }) {
  const navigate = useNavigate()
  const { id, name, species, breed, age_months, price_usd, photo_url } = listing

  function handleNavigate() {
    navigate(`/pet/${id}`)
  }

  function handleButtonClick(e) {
    e.stopPropagation()
    navigate(`/pet/${id}`)
  }

  const formattedPrice = Number(price_usd || 0).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })

  return (
    <div
      onClick={handleNavigate}
      className="flex cursor-pointer flex-col items-start self-stretch overflow-hidden rounded-[28px] border border-solid border-[#e0d5cc] bg-[#ffffff] transition-transform hover:-translate-y-1"
    >
      {photo_url ? (
        <img
          src={photo_url}
          alt={name}
          className="h-60 w-full flex-none object-cover"
        />
      ) : (
        <div className="flex h-60 w-full flex-none items-center justify-center bg-[#f3e2d6] text-4xl">
          🐾
        </div>
      )}

      <div className="flex w-full flex-col items-start gap-3 px-5 py-5">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="truncate font-['Bricolage_Grotesque'] text-[24px] font-[800] leading-[28px] text-[#482e1d]">
            {name}
          </span>
          {species && (
            <span className="flex-none rounded-full bg-[#F3E2D6] px-2.5 py-1 font-['DM_Sans'] text-[12px] font-[700] leading-[16px] text-[#8d4f33]">
              {species}
            </span>
          )}
        </div>

        <span className="w-full truncate font-['DM_Sans'] text-[14px] font-[400] leading-[20px] text-[#6b4c3b]">
          {breed} • {age_months} month{Number(age_months) === 1 ? '' : 's'}
        </span>

        <div className="flex w-full items-center justify-between border-t border-dashed border-[#e0d5cc] pt-3">
          <span className="font-['Bricolage_Grotesque'] text-[22px] font-[800] leading-[26px] text-[#8d4f33]">
            Br {formattedPrice}
          </span>
          <button
            type="button"
            onClick={handleButtonClick}
            aria-label={`View ${name}`}
            className="flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-full border-none bg-[#482e1d] transition-opacity hover:opacity-90"
          >
            <span className="font-['DM_Sans'] text-[16px] font-[600] leading-[18px] text-[#fdf5ed]">
              →
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
