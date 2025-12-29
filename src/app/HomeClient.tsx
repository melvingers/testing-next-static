"use client";

import { Render } from "@measured/puck";
import { puckConfig } from "@/puck/config/config";

export default function HomeClient({ data }: { data: any }) {
  return <Render config={puckConfig} data={data} />;
}
