import Image from "next/image";
import { LogoProps } from "./types";

const basePath = "/Arcline";

export const Logo = ({ className = "" }: LogoProps) => (
  <Image
    src={`${basePath}/logo.svg`}
    alt="Arcline Build"
    width={343}
    height={264}
    className={`block ${className}`}
    unoptimized
    priority
  />
);
