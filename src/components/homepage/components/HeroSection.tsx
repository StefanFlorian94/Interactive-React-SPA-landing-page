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
    <div className="flex flex-col justify-center items-center md:flex-row md:justify-center md:items-center min-h-[70vh] gap-6 md:gap-12 px-4">
      {/* BOOK IMAGE */}
      <div className="flex-shrink-0">
        {loaded ? (
          <MouseParallax strength={36} invert className="w-full h-full">
            <img
              src={bookImg}
              alt="book"
              className="w-56 [@media(min-width:640px)]:w-72 [@media(min-width:768px)]:w-96 sm:w-96 md:w-[28rem] object-contain rounded-xl"
            />
          </MouseParallax>
        ) : (
          <Skeleton width="w-60" height="h-80" rounded className="mt-2" />
        )}
      </div>

      {/* BOOK INFORMATION */}
      <div className="flex flex-col justify-center w-full max-w-md lg:max-w-lg text-center md:text-left">
        {loaded ? (
          <h1 className="text-3xl sm:text-4xl font-bold">
            From the Amazon best selling author
          </h1>
        ) : (
          <Skeleton width="w-full" height="h-14" rounded className="mt-10" />
        )}
      </div>
    </div>
  );
}
