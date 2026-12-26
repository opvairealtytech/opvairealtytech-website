import Image from "next/image";

type BrandLogoProps = {
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  header: "h-[44px] w-[136px] sm:h-[52px] sm:w-[160px]",
  footer: "h-[54px] w-[166px] sm:h-[64px] sm:w-[197px]",
};

export default function BrandLogo({
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const isFooter = size === "footer";

  return (
    <div
      className={`${
        isFooter ? "rounded-xl bg-[#F8F6F0] py-1" : ""
      } inline-flex items-center justify-start ${className}`.trim()}
    >
      <Image
        src="/images/logo2.png"
        alt="OPV AI Realty Tech"
        width={1462}
        height={474}
        unoptimized
        loading="eager"
        decoding="sync"
        fetchPriority={priority ? "high" : undefined}
        className={`object-contain object-left ${sizeClasses[size]}`.trim()}
      />
    </div>
  );
}
