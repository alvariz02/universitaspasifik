interface Flyer {
  id: number
  title: string
  imageUrl: string
}

interface HomeFlyersProps {
  flyers: Flyer[]
}

export default function HomeFlyers({ flyers }: HomeFlyersProps) {
  if (flyers.length === 0) return null

  return (
    <section className="bg-gray-50 py-12 md:py-16" aria-labelledby="home-flyers-title">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 text-center">
          <h2 id="home-flyers-title" className="text-2xl font-bold text-unipas-primary md:text-3xl">
            Ucapan & Apresiasi
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {flyers.map((flyer) => (
            <article key={flyer.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <img
                src={flyer.imageUrl}
                alt={flyer.title}
                loading="lazy"
                className="mx-auto max-h-[560px] w-full object-contain"
              />
              <h3 className="border-t border-gray-100 px-5 py-4 text-center font-semibold text-unipas-primary">
                {flyer.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
