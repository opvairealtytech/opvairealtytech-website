"use client";

import Image from "next/image";
import { useIsFestiveActive } from "@/lib/festive";

type BrandLogoProps = {
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
};

const festiveSizeClasses: Record<
  NonNullable<BrandLogoProps["size"]>,
  string
> = {
  header: "h-[50px] w-[150px] sm:h-[58px] sm:w-[174px]",
  footer: "h-[58px] w-[174px] sm:h-[68px] sm:w-[204px]",
};

const classicSizeClasses: Record<
  NonNullable<BrandLogoProps["size"]>,
  string
> = {
  header: "h-[44px] w-[136px] sm:h-[52px] sm:w-[160px]",
  footer: "h-[54px] w-[166px] sm:h-[64px] sm:w-[197px]",
};

export default function BrandLogo({
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const isFestive = useIsFestiveActive();
  const isFooter = size === "footer";

  const src = isFestive ? "/images/logo2.png" : "/images/logo-classic.png";
  const width = isFestive ? 1600 : 1462;
  const height = isFestive ? 534 : 474;
  const sizeClass = isFestive
    ? festiveSizeClasses[size]
    : classicSizeClasses[size];

  return (
    <div
      className={`${
        !isFestive && isFooter ? "rounded-xl bg-[#F8F6F0] py-1" : ""
      } inline-flex items-center justify-start ${className}`.trim()}
    >
      <Image
        src={src}
        alt="OPV AI Realty Tech"
        width={width}
        height={height}
        unoptimized
        loading="eager"
        decoding="sync"
        fetchPriority={priority ? "high" : undefined}
        className={`object-contain object-left ${sizeClass}`.trim()}
      />
    </div>
  );
}
