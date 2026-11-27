// "use client";

// import { SessionProvider } from "next-auth/react";

// export default function SessionAuthProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return <SessionAuthProvider>{children}</SessionAuthProvider>;
// }
"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

interface SessionAuthProviderProps {
  children: ReactNode;
}

export default function SessionAuthProvider({
  children,
}: SessionAuthProviderProps) {
  return <SessionProvider>{children}</SessionProvider>;
}
