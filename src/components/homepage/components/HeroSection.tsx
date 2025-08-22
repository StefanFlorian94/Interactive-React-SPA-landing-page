import { useEffect, useState, type JSX } from "react";
import bookImg from "./../../../assets/images/book.png";
import Skeleton from "../../skeleton/Skeleton";
import MouseParallax from "../../MouseParallax";

export default function HeroSection(): JSX.Element {
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="md:ml-6 sm:flex sm:justify-center sm:items-center min-h-[70vh] gap-6 md:gap-12">
      {/* BOOK IMAGE */}
      <div className="sm:w-280px]  sm:h-auto">
        {loaded ? (
          <MouseParallax strength={36} invert className="w-full h-full">
            <img
              src={bookImg}
              alt="book"
              className="mx-auto w-auto object-contain rounded-xl"
            />
          </MouseParallax>
        ) : (
          <Skeleton width="w-60" height="h-80" rounded className="mt-2" />
        )}
      </div>

      {/* BOOK INFORMATION */}
      <div className="sm:w-[400px] md:w-[500px] sm:h-auto">
        {loaded ? (
          <div className="flex flex-col justify-center">
            <div className="flex items-center justify-start my-2 text-start">
              <div className="w-12 h-12 bg-yellow-400 rounded-full"></div>
              <p className="mx-2 text-sm">
                FROM THE <span className="text-semibold">AMAZON </span>
                BEST-SELLING AUTHOR
              </p>
            </div>
            <h1 className="text-4xl md:text-[44px] font-extrabold">
              Generate Product Ideas for Your New Small Business
            </h1>
            <p>
              Learn how to find ideas for your next business, side hustle, or
              indie startup using 17 highly actionable techniques.
            </p>
          </div>
        ) : (
          <Skeleton width="w-full" height="h-14" rounded className="mt-10" />
        )}
      </div>
    </div>
  );
}
