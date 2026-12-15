import Image from "next/image";

type BrandLogoProps = {
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  header: "h-[48px] w-[114px] sm:h-[60px] sm:w-[142px]",
  footer: "h-[56px] w-[133px] sm:h-[64px] sm:w-[152px]",
};

export default function BrandLogo({
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const hasCreamBackground = size === "footer";

  return (
    <div className={`${hasCreamBackground ? "rounded-lg bg-[#F8F6F0] p-4" : ""} ${hasCreamBackground ? "h-[80px] w-[190px] sm:h-[88px] sm:w-[210px]" : ""} flex items-center justify-center ${className}`.trim()}>
      <Image
        src="/images/logo2.png"
        alt="OPV AI Realty Tech"
        width={708}
        height={299}
        unoptimized
        loading="eager"
        decoding="sync"
        fetchPriority={priority ? "high" : undefined}
        className={`object-contain object-left ${sizeClasses[size]}`.trim()}
      />
    </div>
  );
}
