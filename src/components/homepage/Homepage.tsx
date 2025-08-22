import type { JSX } from "react";
import HeroSection from "./components/HeroSection";

export default function Homepage(): JSX.Element {
  return (
    <>
      <div>
        {/* HERO SECTION */}
        <div>
          <HeroSection />
        </div>
      </div>
    </>
  );
}
