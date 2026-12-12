import { FormEvent } from "react"
import AlbumList from "./AlbumList";
import { albums } from "@/lib/albums";

interface SearchFormProps {
    search: string;
    setSearch: (value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}


const SearchForm = ({search, setSearch, onSubmit}: SearchFormProps) => {


  return (
    <div>
        <form onSubmit={onSubmit} className="flex justify-center gap-10">
            <button onClick={() => {
                setSearch("hyperpop")
            }} type="submit" className="border border-amber-300 rounded-sm p-2 hover:bg-pink-400">hyperpop</button>
            <button onClick={() => {
                setSearch("pop-punk")
            }} type="submit" className="border border-amber-300 rounded-sm p-2 hover:bg-green-800">pop-punk</button>
            <button onClick={() => {
                setSearch("metal")
            }} type="submit" className="border border-amber-300 rounded-sm p-2 hover:bg-red-500">metal</button>
            <button onClick={() => {
                setSearch("game")
            }} type="submit" className="border border-amber-300 rounded-sm p-2 hover:bg-cyan-500">game</button>
            <button onClick={() => {
                setSearch("")
            }} type="submit" className="border border-amber-300 rounded-sm p-2 hover:bg-amber-50 hover:text-black">all</button>
        </form>
    </div>
  )
}

export default SearchForm