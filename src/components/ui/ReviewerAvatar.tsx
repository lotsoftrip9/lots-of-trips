import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { initials } from "@/lib/utils/format";

const SIZES = {
  sm: { className: "size-6 text-[10px]", px: 24 },
  md: { className: "size-11 text-[13px]", px: 44 },
  lg: { className: "size-14 text-[15px]", px: 56 },
} as const;

interface ReviewerAvatarProps {
  name: string;
  src?: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function ReviewerAvatar({ name, src, size = "md", className }: ReviewerAvatarProps) {
  const { className: sizeClass, px } = SIZES[size];

  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-paper font-medium tracking-wide text-ink-soft ring-1 ring-line",
        sizeClass,
        className,
      )}
    >
      {src ? (
        <Image src={src} alt="" width={px * 2} height={px * 2} className="size-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  );
}
