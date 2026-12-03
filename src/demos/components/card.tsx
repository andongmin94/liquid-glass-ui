"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as Card from "../../components/liquid-glass/card";

export default function CardDemo() {
  const [saved, setSaved] = React.useState(false);
  return <Card.Card className="w-full max-w-xs" variant="raised">
    <Card.CardHeader><Card.CardTitle>At a glance</Card.CardTitle><Card.CardDescription>Monthly workspace activity</Card.CardDescription></Card.CardHeader>
    <Card.CardContent><span className="text-3xl font-semibold tabular-nums">2,480</span> visits</Card.CardContent>
    <Card.CardFooter><Button.Button variant="outline" complete={saved} completeLabel="Remove bookmark" onClick={() => setSaved(value => !value)}>Bookmark report</Button.Button></Card.CardFooter>
  </Card.Card>;
}
