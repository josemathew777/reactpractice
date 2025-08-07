import { fetchGifs } from "@/lib/giphy";
import React from "react";

interface Props {
  query: string;
}

const Gitgrid: React.FC<Props> = ({ query }) => {
  const [gifs, setGifs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const getGifs = async () => {
      setLoading(true);

      try {
        const res = await fetchGifs(query);
        setGifs(res);
      } catch (error) {
        console.log("Error in Fetching GIFs..", error);
      } finally {
        setLoading(false);
      }
    };

    getGifs();
  }, [query]); // <-- Include `query` here!

  if (loading) return <p>Loading GIFs...</p>;

  return (
    <div className="grid grid-col-2 md:grid-cols-4 gap-4 p-4">
      {gifs.map((gif) => (
        <img key={gif.id} src={gif.images.fixed_height.url} alt="GIF" />
      ))}
    </div>
  );
};

export default Gitgrid;
