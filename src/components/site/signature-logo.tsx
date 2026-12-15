import Image from "next/image";

/**
 * Business Doctor brand logo wordmark displayed in the site navigation header.
 */
export function SignatureLogo({ className = "h-9 w-auto sm:h-10 md:h-11" }: { className?: string }) {
  return (
    <Image
      src="/business-doctor-logo.png"
      alt="Business Doctor — Lokesh Rohilla"
      width={860}
      height={298}
      priority
      unoptimized
      className={`block object-contain ${className}`}
    />
  );
}
