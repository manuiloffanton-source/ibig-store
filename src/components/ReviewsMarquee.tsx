import { ArrowUpRight, Star } from 'lucide-react'
import { BRAND_CONTACTS, REAL_2GIS_REVIEWS } from '../data/catalog'

export function ReviewsMarquee() {
  const doubled = [...REAL_2GIS_REVIEWS, ...REAL_2GIS_REVIEWS]

  return (
    <section className="mt-10 overflow-hidden rounded-[30px] border border-[#632BF0]/14 bg-white py-5 shadow-[0_12px_36px_rgba(99,43,240,0.06)] sm:mt-14 sm:py-7">
      {/* 2GIS Verified Rating Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#632BF0]/10 px-3 py-1">
            <span className="flex items-center gap-0.5 text-[#632BF0]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#632BF0] text-[#632BF0]"
                />
              ))}
            </span>
            <span className="font-mono text-[11px] font-bold text-[#632BF0]">
              {BRAND_CONTACTS.rating2gis} в 2ГИС · {BRAND_CONTACTS.reviewsCount2gis} оценок
            </span>
          </div>
          <h2 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[24px]">
            Почему Улан-Удэ выбирает iBig
          </h2>
        </div>

        <a
          href={BRAND_CONTACTS.twogisUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1117] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#632BF0]"
        >
          <span>Читать в 2ГИС</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Infinite Smooth GPU Marquee */}
      <div className="relative mt-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-white to-transparent sm:w-12" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-white to-transparent sm:w-12" />

        <div className="animate-marquee flex w-max gap-3 px-4">
          {doubled.map((rev, idx) => (
            <article
              key={`${rev.id}-${idx}`}
              className="flex w-[285px] shrink-0 flex-col justify-between rounded-[22px] border border-[#0F1117]/[0.07] bg-[#F4F6FB] p-4 sm:w-[320px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#632BF0] shadow-2xs">
                    {rev.tag}
                  </span>
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-3 w-3 fill-[#632BF0] text-[#632BF0]"
                      />
                    ))}
                  </span>
                </div>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#0F1117]/85">
                  «{rev.text}»
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#0F1117]/[0.06] pt-2.5 text-[11px]">
                <span className="font-semibold text-[#0F1117]">
                  {rev.author}
                </span>
                <span className="font-mono text-[10px] text-[#64687A]">
                  {rev.branch} · {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
