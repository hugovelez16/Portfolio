import HomeClient from "@/components/home/home-client";
import { loadCv } from "@/lib/cv/load";
import { toWebCv } from "@/lib/cv/localize";

export default function Home() {
  return <HomeClient cv={toWebCv(loadCv())} />;
}
