import React from "react";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-slate-800/60 rounded border border-slate-700/30 ${className}`}
    />
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="glass-panel p-4 rounded flex flex-col gap-3 min-h-[300px]">
      <Skeleton className="h-44 w-full rounded" />
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
      <div className="flex gap-2 items-center mt-auto">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function ShopCardSkeleton() {
  return (
    <div className="glass-panel p-4 rounded flex flex-col gap-3 border-white/5">
      <Skeleton className="h-48 w-full rounded" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-10 w-full mt-2" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex gap-4 p-4 border-b border-white/5 items-center w-full">
      <Skeleton className="h-5 w-8" />
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-5 w-1/4" />
      <Skeleton className="h-5 w-1/4" />
      <Skeleton className="h-5 w-1/6 ml-auto" />
    </div>
  );
}
