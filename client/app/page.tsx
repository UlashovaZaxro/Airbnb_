import Image from "next/image";
import Listings from "../features/components/Listings";
import Filter from "../features/components/Filter";

export default function Home() {
  return <div className="flex gap-2">
        <Filter />
        <Listings />
    </div>
}
