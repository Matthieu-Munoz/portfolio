"use client";

import { type ReactNode, useRef } from "react";
import { Button } from "@/tuiles/components/Button";
import { layAgain } from "@/tuiles/motion";

/** Styleguide only: shows laid blocks and lays them again on demand. */
export function LayReplay({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className={className}>
      <div ref={ref}>{children}</div>
      <p>
        <Button
          variant="secondary"
          onClick={() => {
            if (ref.current) layAgain(ref.current);
          }}
        >
          {label}
        </Button>
      </p>
    </div>
  );
}
