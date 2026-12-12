import Image from "next/image";

interface AlbumCardProps {
    artist: string;
    album: string;
    releaseyear: number;
    genre: string;
    rating: number;
    img: string;
}




const AlbumCard = ({artist, album, releaseyear, genre, rating, img}: AlbumCardProps) => {
  return (
    <li className="border-4 border-amber-300 m-10">
      
       <Image 
             src={img}
             alt="album image"
             width={100}
             height={100}
             sizes="(max-width: 300px) (max-height: 300px)"
             className="h-100 w-100"
       />
        
         <span className="m-10 flex flex-wrap text-2xl font-bold">Artist:   {artist}</span>
         <span className="m-10 flex flex-wrap text-xl" >Album Name: {album}</span>
         <span className="m-10 flex flex-wrap text-xl" >Release Year: {releaseyear}</span>
         <span className="m-10 flex flex-wrap text-xl" >Genre: {genre}</span>
         <span className="m-10 flex flex-wrap text-xl" >Rating: {rating}</span>
          







    </li>
  )
}

export default AlbumCard