"use client";

import { BlueprintRenderer } from "@blueprint-ai/renderer";
import { exampleBlueprint } from "@/lib/example-blueprint";

export default function Home() {
  return <BlueprintRenderer document={exampleBlueprint} />;
}
