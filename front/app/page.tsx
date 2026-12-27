"use client";

import { useEffect, useState } from "react";
import Board from "@/app/components/Board/Board";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <Board />;
}
