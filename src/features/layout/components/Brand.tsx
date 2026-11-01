import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Brand() {
  return (
    <Link
      href="/"
      aria-label="بیداکو، صفحه اصلی"
      className="inline-flex shrink-0 items-center gap-1 text-[28px] font-extrabold tracking-tight text-[#123f35]"
    >
      <span>بیداکو</span>
      <Leaf
        size={22}
        strokeWidth={2.5}
        className="fill-[#276b53] text-[#276b53]"
      />
    </Link>
  );
}
