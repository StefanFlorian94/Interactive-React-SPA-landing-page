import type { JSX } from "react";
import AdminModule from "../admin/AdmineModule";

export default function Homepage(): JSX.Element {
  return (
    <>
      <div>
        {/* HERO SECTION */}
        <div>
          <AdminModule />
        </div>
      </div>
    </>
  );
}
