"use client";
import dynamic from "next/dynamic";

import { decoration } from "@/components/decoration";

export default decoration(
  dynamic(() => import("@/components/Hyperspeed"), { ssr: false })
);
