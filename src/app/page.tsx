import { loadSiteData } from "@/lib/load-content";
import HomeClient from "./HomeClient";

export default function Home() {
  const data = loadSiteData();

  return <HomeClient data={data} />;
}
