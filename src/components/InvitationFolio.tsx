import { useState, type MouseEvent } from 'react';
import { BookOpen, RotateCcw, X } from 'lucide-react';
import { INVITATION_ASSETS, TAMIL_CONTENT } from '../data/invitation';

interface InvitationFolioProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

export function InvitationFolio({
  isOpen,
  onToggleOpen,
}: InvitationFolioProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(
    null,
  );

  const handleStageMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 1.4).toFixed(2)),
      rotateY: Number((px * 1.8).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const handleOpen = () => {
    onToggleOpen(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClose = () => {
    resetTilt();
    onToggleOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="invitation"
      className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#feeef1]"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={resetTilt}
    >
      {!isOpen ? (
        /* Front Cover View — Mobile Responsive Full Width & Vertical Scroll */
        <div className="folio-transition relative flex min-h-[100dvh] w-full flex-col justify-between bg-[#feeef1]">
          {/* Top: Full-Width Pearl & Lotus Garland + Always-Visible Vinayagar */}
          <div className="relative flex w-full flex-col items-center">
            <div className="relative w-full overflow-hidden">
              <img
                src={INVITATION_ASSETS.topGarland}
                alt="முத்து தாமரை மாலை"
                referrerPolicy="no-referrer"
                className="block h-24 w-full object-cover object-top sm:h-40 lg:h-48"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#feeef1] to-transparent" />
            </div>
            <div className="relative z-10 mt-2 flex justify-center sm:mt-3">
              <img
                src={INVITATION_ASSETS.ganeshaLotus}
                alt="தாமரையில் வீற்றிருக்கும் விநாயகர்"
                referrerPolicy="no-referrer"
                className="block h-auto w-28 object-contain sm:w-36 md:w-40"
              />
            </div>
          </div>

          {/* Center: Title, Date, Family Name & Open Button */}
          <div
            className="folio-transition relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:px-8 sm:py-8"
            style={{
              transform:
                tilt.rotateX || tilt.rotateY
                  ? `perspective(1900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
                  : undefined,
            }}
          >
            <h1 className="text-balance font-tamil text-[clamp(1.75rem,6vw,3.3rem)] font-semibold leading-[1.35] text-[#351b25]">
              {TAMIL_CONTENT.title}
            </h1>

            <div className="my-4 h-px w-24 bg-[#d9b879] sm:my-5 sm:w-28" />

            <p className="font-display text-[clamp(1.35rem,4vw,2rem)] font-semibold tracking-wider text-[#9a6d28] tabular-nums">
              20 · 01 · 2027
            </p>

            <p className="mt-2 font-tamil text-[clamp(1rem,3.6vw,1.45rem)] font-medium leading-relaxed text-[#5c3746]">
              {TAMIL_CONTENT.hostName}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="animate-seal-glow micro-transition mt-7 inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#e7ca8e] bg-gradient-to-b from-[#b85c78] to-[#8f3f58] px-7 py-3 font-tamil text-base font-semibold text-[#fff9fb] hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a6d28] sm:mt-8 sm:min-h-[54px] sm:px-9 sm:py-3.5 sm:text-lg"
            >
              <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>அழைப்பிதழைத் திறக்க</span>
            </button>
          </div>

          {/* Bottom: Temple Gopuram & Baby Murugan with Peacock */}
          <div className="relative w-full overflow-hidden bg-[#feeef1]">
            <div className="relative mx-auto aspect-[100/69] w-full max-w-[736px] overflow-hidden">
              <img
                src={INVITATION_ASSETS.pastelRoseTheme}
                alt="கோயில் கோபுரம் மற்றும் மயிலுடன் குழந்தை முருகன்"
                referrerPolicy="no-referrer"
                className="absolute inset-x-0 bottom-0 block h-auto w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#feeef1] via-[#feeef1]/70 to-transparent sm:h-16" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#feeef1] to-transparent sm:w-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#feeef1] to-transparent sm:w-10" />
            </div>
          </div>
        </div>
      ) : (
        /* Opened Full Invitation — Mobile Responsive Vertical Scroll */
        <article className="animate-reveal relative flex min-h-[100dvh] w-full flex-col justify-between bg-[#feeef1]">
          {/* Subtle top-right Fold Button (safe on mobile) */}
          <div className="fixed top-3 right-3 z-30 sm:top-4 sm:right-4 no-print">
            <button
              type="button"
              onClick={handleClose}
              className="micro-transition inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d9b879]/75 bg-[#fff7f9]/95 px-3.5 py-1.5 font-tamil text-xs font-semibold text-[#5c3746] shadow-sm backdrop-blur-sm hover:border-[#b85c78] hover:text-[#351b25] sm:px-4 sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>மீண்டும் மூடு</span>
            </button>
          </div>

          {/* Top: Full-Width Pearl & Lotus Garland + Always-Visible Vinayagar */}
          <div className="relative flex w-full flex-col items-center">
            <div className="relative w-full overflow-hidden">
              <img
                src={INVITATION_ASSETS.topGarland}
                alt="முத்து தாமரை மாலை"
                referrerPolicy="no-referrer"
                className="block h-24 w-full object-cover object-top sm:h-44 lg:h-48"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#feeef1] to-transparent" />
            </div>
            <div className="relative z-10 mt-2 flex justify-center sm:mt-3">
              <img
                src={INVITATION_ASSETS.ganeshaLotus}
                alt="தாமரையில் வீற்றிருக்கும் விநாயகர்"
                referrerPolicy="no-referrer"
                className="block h-auto w-28 object-contain sm:w-36 md:w-40"
              />
            </div>
          </div>

          {/* Center: Full Uncropped Original Amman Image + Enlarged Tamil Content + Crisp Couple Illustration */}
          <div
            className="folio-transition relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:px-10 sm:py-8"
            style={{
              transform:
                tilt.rotateX || tilt.rotateY
                  ? `perspective(1900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
                  : undefined,
            }}
          >
            <button
              type="button"
              onClick={() =>
                setZoomImage({
                  src: INVITATION_ASSETS.ammanBlessing,
                  alt: 'அம்மன் திருவுருவம்',
                })
              }
              title="அம்மன் திருவுருவத்தைப் பெரிதாக்க"
              className="group block w-full max-w-[260px] overflow-hidden rounded-xl border-2 border-[#d9b879]/85 bg-[#261b1e] p-1 shadow-[0_18px_36px_-14px_rgba(90,34,52,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9a6d28] sm:max-w-[340px]"
            >
              <img
                src={INVITATION_ASSETS.ammanBlessing}
                alt="அம்மன் திருவுருவம்"
                referrerPolicy="no-referrer"
                className="block h-auto w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>

            <h1 className="mt-7 text-balance font-tamil text-[clamp(1.75rem,6vw,3.3rem)] font-semibold leading-[1.35] text-[#351b25] sm:mt-8">
              {TAMIL_CONTENT.title}
            </h1>

            <div className="my-4 h-px w-24 bg-[#d9b879] sm:my-5 sm:w-32" />

            <div className="max-w-2xl space-y-4 text-balance font-tamil text-[clamp(1.05rem,3.8vw,1.42rem)] leading-[1.95] text-[#3f1f2c]">
              <p>{TAMIL_CONTENT.paragraph1}</p>
              <p>{TAMIL_CONTENT.paragraph2}</p>
            </div>

            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-y border-[#d9b879]/75 px-5 py-3.5 sm:mt-8 sm:gap-x-4 sm:px-8 sm:py-4">
              <span className="font-tamil text-sm font-medium text-[#7d5766] sm:text-base">
                {TAMIL_CONTENT.dateLabel}
              </span>
              <span className="font-tamil text-[clamp(1.1rem,4vw,1.65rem)] font-semibold text-[#8f5f1e] tabular-nums">
                {TAMIL_CONTENT.dateValue}
              </span>
            </div>

            <div className="mt-7 sm:mt-8">
              <p className="font-tamil text-sm text-[#5e3a48] sm:text-base">
                {TAMIL_CONTENT.signOffLabel}
              </p>
              <p className="mt-1.5 font-tamil text-[clamp(1.2rem,4.4vw,1.85rem)] font-semibold leading-snug text-[#8f3f58]">
                {TAMIL_CONTENT.hostName}
              </p>
            </div>

            <div className="relative mt-7 w-full max-w-[240px] sm:mt-8 sm:max-w-[320px]">
              <button
                type="button"
                onClick={() =>
                  setZoomImage({
                    src: INVITATION_ASSETS.coupleIllustration,
                    alt: 'புதிய இல்லத்தின் வாசலில் தம்பதியர் மற்றும் பசு',
                  })
                }
                className="group block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9a6d28]"
              >
                <img
                  src={INVITATION_ASSETS.coupleIllustration}
                  alt="புதிய இல்லத்தின் வாசலில் தம்பதியர் மற்றும் பசு"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>

          {/* Bottom: Temple Gopuram & Baby Murugan with Peacock */}
          <div className="relative mt-2 w-full overflow-hidden bg-[#feeef1]">
            <div className="relative mx-auto aspect-[100/69] w-full max-w-[736px] overflow-hidden">
              <img
                src={INVITATION_ASSETS.pastelRoseTheme}
                alt="கோயில் கோபுரம் மற்றும் மயிலுடன் குழந்தை முருகன்"
                referrerPolicy="no-referrer"
                className="absolute inset-x-0 bottom-0 block h-auto w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#feeef1] via-[#feeef1]/70 to-transparent sm:h-16" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#feeef1] to-transparent sm:w-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#feeef1] to-transparent sm:w-10" />
            </div>
          </div>
        </article>
      )}

      {/* Lightbox */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomImage.alt}
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231218]/85 p-4 backdrop-blur-sm no-print"
        >
          <button
            type="button"
            onClick={() => setZoomImage(null)}
            aria-label="படத்தை மூடு"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#351b25] shadow-md hover:bg-[#feeef1]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={zoomImage.src}
            alt={zoomImage.alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] max-w-[92vw] rounded-xl bg-white object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
