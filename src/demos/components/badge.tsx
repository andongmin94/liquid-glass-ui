"use client";

import { useState } from "react";
import { Badge } from "../../components/liquid-glass/badge";
import { Button } from "../../components/liquid-glass/button";

export default function BadgeDemo() {
  const [review, setReview] = useState(false);
  return <div className="grid justify-items-start gap-3">
    <div className="flex flex-wrap items-center gap-2"><strong>Release notes</strong>
      <Badge variant={review ? "primary" : "outline"} role="status">{review ? "In review" : "Draft"}</Badge>
    </div>
    <Button size="sm" variant="outline" complete={review} completeLabel="Return to draft" onClick={() => setReview(!review)}>Request review</Button>
  </div>;
}
