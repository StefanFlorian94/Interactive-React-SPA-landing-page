import { type JSX } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import MouseParallax from "../../MouseParallax"; // ↔️ adatta il path al tuo progetto
import Skeleton from "../../skeleton/Skeleton"; // ↔️ adatta il path al tuo progetto

/**
 * Tipi di dato attesi dal server (nessun testo hardcoded nel componente).
 */
export type BookData = {
  coverUrl: string; // URL assoluto o relativo dell'immagine di copertina
  title?: string;
  subtitle?: string;
  description?: string;
  rating?: number; // 0..5 (es. 4.5)
  reviewsCount?: number; // es. 60
  cta?: { label: string; href?: string; onClick?: () => void };
  badge?: { text: string };
};

export type LastBookProps = {
  /** Stato di caricamento controllato dal chiamante (server). */
  loading: boolean;
  /** Dati del libro. Possono arrivare anche parziali; le sezioni mancanti non vengono renderizzate. */
  data?: BookData | null;
  /** Classi extra opzionali per il contenitore root. */
  className?: string;
};

/**
 * Funzione di utilità: renderizza stelle piene / mezze / vuote da un rating 0..5.
 */
function Stars({ rating = 0 }: { rating?: number }): JSX.Element {
  const safe = Math.max(0, Math.min(5, rating));
  const full = Math.floor(safe);
  const frac = safe - full;
  const half = frac >= 0.25 && frac < 0.75 ? 1 : 0; // soglia morbida
  const empty = 5 - full - half;

  return (
    <div
      className="flex items-center text-yellow-400"
      aria-label={`Rating ${safe.toFixed(1)} su 5`}
    >
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`full-${i}`} />
      ))}
      {half === 1 && <FaStarHalfAlt key="half" />}
      {Array.from({ length: empty }).map((_, i) => (
        <FaRegStar key={`empty-${i}`} />
      ))}
    </div>
  );
}

export default function LastBook({
  loading,
  data,
  className = "",
}: LastBookProps): JSX.Element {
  const hasData = !!data && !loading;

  return (
    <section
      className={[
        "min-h-[60vh] flex flex-col sm:flex-row sm:items-center sm:justify-center gap-6 md:gap-12",
        "px-4 sm:px-8 lg:px-16",
        className,
      ].join(" ")}
      aria-busy={loading}
    >
      {/* BOOK IMAGE */}
      <div className="flex-shrink-0">
        {hasData ? (
          <MouseParallax strength={36} invert className="block">
            <img
              src={data!.coverUrl}
              alt={data?.title ? `Cover: ${data.title}` : "Book cover"}
              className="w-40 h-60 sm:w-52 sm:h-80 md:w-64 md:h-96 lg:w-72 lg:h-[420px] object-cover rounded-xl shadow-lg select-none"
              draggable={false}
            />
          </MouseParallax>
        ) : (
          <Skeleton
            width="w-40 sm:w-52 md:w-64 lg:w-72"
            height="h-60 sm:h-80 md:h-96 lg:h-[420px]"
            rounded="rounded-xl"
            className="shadow-lg"
          />
        )}
      </div>

      {/* BOOK INFORMATION */}
      <div className="sm:w-[380px] md:w-[480px] lg:w-[560px]">
        {hasData ? (
          <div className="flex flex-col justify-center">
            {/* BADGE opzionale */}
            {data?.badge?.text && (
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-400 rounded-full flex-shrink-0" />
                <p className="ml-3 text-sm sm:text-base">{data.badge.text}</p>
              </div>
            )}

            {/* TITLE + SUBTITLE opzionali */}
            {data?.title && (
              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold leading-snug">
                {data.title}
              </h1>
            )}
            {data?.subtitle && (
              <h2 className="mt-1 text-lg sm:text-xl text-gray-700 font-medium">
                {data.subtitle}
              </h2>
            )}

            {/* DESCRIPTION opzionale */}
            {data?.description && (
              <p className="mt-3 text-gray-600 leading-relaxed">
                {data.description}
              </p>
            )}

            {/* ACTIONS: CTA + RATING (solo se presenti) */}
            {(data?.cta || typeof data?.rating === "number") && (
              <div className="flex flex-wrap items-center mt-6 gap-4">
                {data?.cta &&
                  (data.cta.href ? (
                    <a
                      href={data.cta.href}
                      onClick={data.cta.onClick}
                      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
                    >
                      {data.cta.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={data.cta.onClick}
                      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
                    >
                      {data.cta.label}
                    </button>
                  ))}

                {typeof data?.rating === "number" && (
                  <div className="flex items-center">
                    <Stars rating={data.rating} />
                    {typeof data.reviewsCount === "number" && (
                      <span className="ml-2 text-sm text-gray-500">
                        {data.reviewsCount} reviews
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          // SKELETON: ricalca le forme tipiche senza hardcoded content
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton
                width="w-10 sm:w-12"
                height="h-10 sm:h-12"
                rounded="rounded-full"
              />
              <Skeleton
                width="w-40 sm:w-56 md:w-64"
                height="h-5"
                rounded="rounded-md"
              />
            </div>
            <Skeleton width="w-3/4" height="h-8 sm:h-9" rounded="rounded-md" />
            <Skeleton width="w-full" height="h-5" rounded="rounded-md" />
            <Skeleton width="w-5/6" height="h-5" rounded="rounded-md" />
            <div className="flex items-center gap-4 pt-2">
              <Skeleton width="w-28" height="h-10" rounded="rounded-lg" />
              {/* stelle skeleton */}
              <div className="flex items-center gap-1">
                <Skeleton width="w-5" height="h-5" rounded="rounded" />
                <Skeleton width="w-5" height="h-5" rounded="rounded" />
                <Skeleton width="w-5" height="h-5" rounded="rounded" />
                <Skeleton width="w-5" height="h-5" rounded="rounded" />
                <Skeleton width="w-5" height="h-5" rounded="rounded" />
                <Skeleton
                  width="w-16"
                  height="h-4"
                  rounded="rounded"
                  className="ml-2"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
