import { Input } from "@/components/ui/input"
import { Button } from "./ui/button"
import React  from "react"

interface Props {
  query:string,
  setQuery: (value:string) => void
}


const Searchbit : React.FC<Props>= ({query,setQuery}) => {
    
  const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  return (
    <div>
        <div className="flex-grid items-center justify-center rounded-lg shadow ">
           <div><Input className="w-full px-4 py-2 border rounded-md shadow-sm"
           type="text"
            placeholder="Type Here....."
            value={query}
            onChange={handleChange}
            /></div> 
            <Button>🔍 Search</Button>
            </div>
    </div>
  )
}

export default Searchbit