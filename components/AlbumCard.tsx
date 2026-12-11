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
             width={100}
             height={100}
             sizes="(max-width: 100px) (max-height: auto)"
             className="h-100 w-100"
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