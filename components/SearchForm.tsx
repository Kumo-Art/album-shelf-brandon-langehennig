import { FormEvent } from "react"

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
            }} type="submit" className="border border-amber-300 rounded-sm p-2">hyperpop</button>
            <button onClick={() => {
                setSearch("pop-punk")
            }} type="submit" className="border border-amber-300 rounded-sm p-2">pop-punk</button>
            <button onClick={() => {
                setSearch("metal")
            }} type="submit" className="border border-amber-300 rounded-sm p-2">metal</button>
            <button onClick={() => {
                setSearch("game")
            }} type="submit" className="border border-amber-300 rounded-sm p-2">game</button>
            <button onClick={() => {
                setSearch("all")
            }} type="submit" className="border border-amber-300 rounded-sm p-2">all</button>
        </form>
    </div>
  )
}

export default SearchForm