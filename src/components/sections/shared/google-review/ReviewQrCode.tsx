import Image from "next/image";
import { googleReviewCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";

const QR_SIZE = 128;

export function ReviewQrCode({ className }: { className?: string }) {
  const { qrAlt, qrTitle, qrDescription } = googleReviewCopy;

  return (
    <div className={cn("flex items-center gap-5", className)}>
      <Image
        src={siteConfig.reviews.qrSrc}
        alt={qrAlt}
        width={QR_SIZE}
        height={QR_SIZE}
        className="size-32 shrink-0 rounded-xl bg-white"
      />
      <div>
        <p className="text-[15px] font-medium">{qrTitle}</p>
        <p className="mt-1 max-w-60 text-[13px] text-white/60">{qrDescription}</p>
      </div>
    </div>
  );
}
