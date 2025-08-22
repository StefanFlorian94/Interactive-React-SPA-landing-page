import { useState, useEffect, type JSX } from "react";
import Skeleton from "./skeleton/Skeleton";

export default function Header(): JSX.Element {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1200);

    return () => {
      clearTimeout(timer);
      setLoaded(false);
    };
  }, []);

  return (
    <header className="flex items-center justify-between py-6 mx-2 sm:mx-4 md:mx-12">
      {/* LOGO */}
      <div>
        {loaded ? (
          <h2 className="text-2xl font-semibold sm:text-3xl">📚 BookLand</h2>
        ) : (
          <Skeleton width="w-32" height="h-10" rounded />
        )}
      </div>

      {/* NAVBAR LINKS */}
      <nav className="hidden sm:block">
        <ul className="flex items-center justify-between">
          {[1, 2, 3].map((i) => (
            <li key={i} className="mx-2">
              {loaded ? (
                i === 1 ? (
                  "Book"
                ) : i === 2 ? (
                  "Story"
                ) : (
                  "PDF"
                )
              ) : (
                <Skeleton width="w-16" height="h-6" rounded />
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
