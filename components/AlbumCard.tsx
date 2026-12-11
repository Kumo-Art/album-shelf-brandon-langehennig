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
    <li>
       <Image 
             src={img}
             alt="album image"
             fill
             sizes="(max-width: 100px) (max-height: auto)"
             className="h-10 w-10"
       
       
       
       />
         <span>{artist}</span>
         <span>{album}</span>
         <span>{releaseyear}</span>
         <span>{genre}</span>
         <span>{rating}</span>








    </li>
  )
}

export default AlbumCard