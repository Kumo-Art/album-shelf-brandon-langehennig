"use client"
import { Album } from "@/types/album";
import { FormEvent, useEffect, useState } from "react";
import { albums } from "@/lib/albums";
import Image from "next/image";
import AlbumCard from "./AlbumCard";
import SearchForm from "./SearchForm";

const AlbumList = () => {


    const [albumList, setAlbumList] = useState<Album[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");



    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setQuery(search);
    }

    const matches = albumList.filter((albums) =>
        albums.genre.includes(search)
    );


    useEffect(() => {
        const loadAlbums = () => {
            const data = albums;
            console.log(data);

            setAlbumList(data);
            setLoading(false);
        }
        loadAlbums();
    }, []);


    if (loading) {
        return <p className="text-zinc-500">Loading the Albums.....</p>
    }

    if (albumList.length === 0) {
        return <p className="text-zinc-500">No Albums came back</p>
    }















    return (


        <div>
            <SearchForm search={search} setSearch={setSearch} onSubmit={handleSubmit} />

            <ul className=" grid grid-cols-2 m-10">
                {
                    matches.map((albums, index) => (
                        <AlbumCard key={index} artist={albums.artist} album={albums.album} releaseyear={albums.releaseyear} genre={albums.genre} rating={albums.rating} img={albums.img} />
                    ))}

            </ul>

        </div>
    )
}

export default AlbumList