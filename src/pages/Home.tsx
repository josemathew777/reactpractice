import Gitgrid from "@/components/Gitgrid"
import Searchbit from "@/components/Searchbit"
import React from "react"

const Home = () => {

  const [query, setQuery] = React.useState("");

  return (
    <div className="w-full max-w-4xl max-auto text-center  ">
      <h1 className="text-4xl font-bold"  >Gif Request</h1>
        <Searchbit query={query} setQuery={setQuery}/>
      <Gitgrid  query={query} />    
    </div>
  )
}

export default Home