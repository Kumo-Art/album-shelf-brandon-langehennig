"use client"
import { Album } from "@/types/album";
import { useEffect, useState } from "react";
import { albums } from "@/lib/albums";
import Image from "next/image";
import AlbumCard from "./AlbumCard";

const AlbumList = () => {

    
    const [albumList, setAlbumList] = useState<Album[]>([])

    



    useEffect(() => {
         const loadAlbums = () => {
            const data = albums;
            console.log(data);

            setAlbumList(data);
         }
         loadAlbums();
    }, []);


















  return (
    <div>
        <ul>
            {
            albumList.map((albums) => (
                <AlbumCard key={albums.artist} artist={albums.artist} album={albums.album} releaseyear={albums.releaseyear} genre={albums.genre} rating={albums.rating} img={albums.img}/>
            ))
        }
        </ul>
    </div>
  )
}

export default AlbumList