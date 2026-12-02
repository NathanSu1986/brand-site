import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// 會自動帶上語系前綴的 Link / redirect / usePathname / useRouter。
// 站內連結請一律從這裡 import，不要直接用 next/link。
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
