import { GiftCard } from "@/components/site/GiftCard";
import { Shell } from "@/components/site/Shell";
export default function Art() {
  return <Shell><style>{`.hdr,.ftr,.bar{display:none!important}.gc-in{border-radius:0!important;box-shadow:none!important;border:0!important}`}</style><div style={{ width: 1280, height: 800 }}><GiftCard design="rosso" priority /></div></Shell>;
}
