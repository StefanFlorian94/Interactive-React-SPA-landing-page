import { type JSX } from "react";
import clsx from "clsx";

type SkeletonProps = {
  width?: string | number;
  height?: string | number;
  rounded?: boolean;
  circle?: boolean;
  className?: string;
};

export default function Skeleton({
  width = "w-full",
  height = "h-6",
  rounded = true,
  circle = false,
  className,
}: SkeletonProps): JSX.Element {
  const baseClasses = clsx(
    "bg-gray-300 animate-pulse",
    rounded && !circle && "rounded-md",
    circle && "rounded-full",
    width,
    height,
    className
  );

  return <div className={baseClasses}></div>;
}
