"use client";

import { useState } from "react";
import { Button } from "@liquid-glass/registry/components/button";
import { ImageCard } from "@liquid-glass/registry/components/image-card";

export default function ImageCardDemo() {
  const [overlay, setOverlay] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <ImageCard
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=82"
        alt="Mountain ridges reflected in a lake"
        captionPlacement={overlay ? "overlay" : "below"}
        caption={
          <>
            <strong>Alpine reflections</strong>
            <span className="ms-2">Field notes</span>
          </>
        }
      />
      <Button
        className="w-fit"
        variant="outline"
        size="sm"
        complete={!overlay}
        completeLabel="Float caption on image"
        onClick={() => setOverlay(!overlay)}
      >
        Move caption below
      </Button>
    </div>
  );
}
