import AlbumList from "@/components/AlbumList";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-9xl font-bold text-center m-30">Album Shelf</h1>
      <AlbumList />
    </main>
  );
}
