
import { useEffect, useState } from "react";
import { getSongs } from "./services/Songservice";

function App() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  console.log(songs)
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const data = await getSongs();
        setSongs(data.data);
      } catch (error) {
        setError("Failed to load songs");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  //filter logic of song by title and genere
  const genres = ["All", ...new Set(songs.map((song) => song.genre))];

  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" || song.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  if (loading) {
    return <h2>Loading songs...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

 
return (
  <div className="min-h-screen bg-gray-950 p-6 text-white md:p-8">
    <h1 className="mb-6 text-3xl font-bold">
      Music Playlist Manager
    </h1>

    <h2 className="mb-4 text-xl font-semibold">
      Song Library ({filteredSongs.length})
    </h2>

    {/* Search and Genre Filter */}
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="Search by song or artist..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-purple-500"
      />

      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
        className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white"
      >
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>

    {/* Song List */}
    <div className="space-y-3">
      {filteredSongs.length > 0 ? (
        filteredSongs.map((song) => (
          <div
            key={song.id}
            className="rounded-lg bg-gray-800 p-4"
          >
            <h3 className="font-semibold">{song.title}</h3>
            <p className="text-gray-400">{song.artist}</p>
            <p className="text-sm text-gray-500">
              {song.genre} · {song.duration} seconds
            </p>
          </div>
        ))
      ) : (
        <p className="rounded-lg bg-gray-800 p-6 text-center text-gray-400">
          No songs found. Try another search.
        </p>
      )}
    </div>
  </div>
);

}

export default App;
