"use client";

import { useEffect } from "react";
import { activatePreview } from "./interactions.mjs";

export default function PreviewInteractions() {
  useEffect(activatePreview, []);
  return null;
}
