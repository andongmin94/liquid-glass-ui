"use client";

import * as Avatar from "../../components/liquid-glass/avatar";

export default function AvatarDemo() {
  return <Avatar.AvatarGroup>{["MJ", "ET", "YK"].map(name => <Avatar.Avatar key={name} size="lg"><Avatar.AvatarFallback>{name}</Avatar.AvatarFallback>{name === "MJ" && <Avatar.AvatarBadge />}</Avatar.Avatar>)}</Avatar.AvatarGroup>;
}
