// "use client";

// export function Footer() {
//   return (
//     <footer className="py-6 text-center text-gray-500 text-sm md:text-base">
//       <p>
//         Todos reservados © {new Date().getFullYear()} -{" "}
//         <span className="hover:text-black duration-300">
//           @sujeitoprogramador
//         </span>
//       </p>
//     </footer>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-6 text-center text-gray-500 text-sm md:text-base">
      <p>
        Todos os direitos reservados © {year ?? ""} -{" "}
        <span className="hover:text-black duration-300">
          @sujeitoprogramador
        </span>
      </p>
    </footer>
  );
}
