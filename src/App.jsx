
import { useEffect, useState } from "react";
import { getSongs } from "./services/songService";
import { Loading } from "./components/layout/Loading";
import { Error } from "./components/layout/Error";
import { Button } from "./components/common/Button";
import { SongRow } from "./components/SongRow";
import PlaylistRow from "./components/PlaylistRow";
import InputBox from "./components/common/InputBox";

function App() {
  //songs states
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Playlist states
  const [playlists, setPlaylists] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("playlists")) || [];
    } catch {
      return [];
    }
  });
    //playlist states
  const [selectedPlaylistId, setSelectedPlaylistId] = useState("");
  const [playlistName, setPlaylistName] = useState("");

  //  Playing states
  const [currentSongId, setCurrentSongId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Fetch songs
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

  // Save playlists in localStorage
  useEffect(() => {
    localStorage.setItem("playlists", JSON.stringify(playlists));
  }, [playlists]);

  // Get selected playlist
  const selectedPlaylist = playlists.find(
    (playlist) => playlist.id === selectedPlaylistId
  );

  // Get currently playing song
  const currentSong = songs.find(
    (song) => song.id === currentSongId
  );

  // Format duration
  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Get genres
  const genres = [
    "All",
    ...new Set(songs.map((song) => song.genre)),
  ];

  // Search and filter songs
  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.genre.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" || song.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  // Calculate total playlist duration
  const totalDuration = selectedPlaylist
    ? selectedPlaylist.songs.reduce(
        (total, song) => total + Number(song.duration),
        0
      )
    : 0;

  // Create playlist
  const createPlaylist = () => {
    const name = playlistName.trim();

    if (!name) {
      alert("Please enter playlist name");
      return;
    }

    const alreadyExists = playlists.some(
      (playlist) =>
        playlist.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("Playlist already exists");
      return;
    }

    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
    setSelectedPlaylistId(newPlaylist.id);
    setPlaylistName("");
  };

  // Rename playlist
  const renamePlaylist = () => {
    if (!selectedPlaylist) {
      alert("Please select a playlist first");
      return;
    }

    const newName = prompt(
      "Enter new playlist name:",
      selectedPlaylist.name
    );

    if (newName === null) return;

    const name = newName.trim();

    if (!name) {
      alert("Playlist name cannot be empty");
      return;
    }

    const alreadyExists = playlists.some(
      (playlist) =>
        playlist.id !== selectedPlaylistId &&
        playlist.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("Playlist name already exists");
      return;
    }

    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === selectedPlaylistId
          ? { ...playlist, name }
          : playlist
      )
    );
  };

  // Delete playlist
  const deletePlaylist = () => {
    if (!selectedPlaylist) {
      alert("Please select a playlist first");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${selectedPlaylist.name}"?`
    );

    if (!confirmed) return;

    setPlaylists((prev) =>
      prev.filter(
        (playlist) => playlist.id !== selectedPlaylistId
      )
    );

    setSelectedPlaylistId("");
  };

  // Add song to playlist
  const addSongToPlaylist = (song) => {
    if (!selectedPlaylistId) {
      alert("Please select or create a playlist first");
      return;
    }

    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== selectedPlaylistId) {
          return playlist;
        }

        const alreadyAdded = playlist.songs.some(
          (item) => item.id === song.id
        );

        if (alreadyAdded) {
          alert("Song already exists in this playlist");
          return playlist;
        }

        return {
          ...playlist,
          songs: [...playlist.songs, song],
        };
      })
    );
  };

  // Remove song from playlist
  const removeSongFromPlaylist = (songId) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === selectedPlaylistId) {
          return {
            ...playlist,
            songs: playlist.songs.filter(
              (song) => song.id !== songId
            ),
          };
        }

        return playlist;
      })
    );
  };

  // Move song up or down
  const moveSong = (index, direction) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== selectedPlaylistId) {
          return playlist;
        }

        const newSongs = [...playlist.songs];
        const newIndex = index + direction;

        if (newIndex < 0 || newIndex >= newSongs.length) {
          return playlist;
        }

        [newSongs[index], newSongs[newIndex]] = [
          newSongs[newIndex],
          newSongs[index],
        ];

        return {
          ...playlist,
          songs: newSongs,
        };
      })
    );
  };

  // Play a song
  const playSong = (song) => {
    setCurrentSongId(song.id);
    setIsPlaying(true);
  };

  // Play or pause
  const togglePlayPause = () => {
    if (!currentSong && songs.length > 0) {
      playSong(songs[0]);
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  // Play next song
  const nextSong = () => {
    if (songs.length === 0) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSongId
    );

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) % songs.length;

    setCurrentSongId(songs[nextIndex].id);
    setIsPlaying(true);
  };

  // Play previous song
  const previousSong = () => {
    if (songs.length === 0) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSongId
    );

    const previousIndex =
      currentIndex <= 0
        ? songs.length - 1
        : currentIndex - 1;

    setCurrentSongId(songs[previousIndex].id);
    setIsPlaying(true);
  };
    // show loadind until we fetching data 
  if (loading) {
   return <Loading />
  }
    //return from here error if contain any error during page loading
  if (error) {
   return <Error error={error}/>
  }

  return (
    <div className="min-h-screen bg-[#090909] p-3 pb-32 text-white sm:p-5 sm:pb-32">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Music Playlist Manager
          </h1>

        </header>

        {/* Playlist Management */}
        <section className="mb-6 rounded-2xl bg-[#202124] p-4 sm:p-5">

          <h2 className="mb-4 text-xl font-semibold">
            My Playlists
          </h2>

          <div className="mb-3 flex flex-col gap-3 sm:flex-row">
            <InputBox 
            type={"text"}
            placeholder={"Enter playlist name..."}
            value={playlistName}
            onchangeEvent = {setPlaylistName}
            keyDownEvent = {createPlaylist}
            style={"min-w-0 flex-1 rounded-xl border border-white/5 bg-[#303139] px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-purple-500"}
            />
            
            <Button 
            style = {"rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-500"}
            text = {"Create Playlist"}
            onClickEvent={createPlaylist}
            />
            

          </div>

          <select
            value={selectedPlaylistId}
            onChange={(e) =>
              setSelectedPlaylistId(
                e.target.value ? Number(e.target.value) : ""
              )
            }
            className="w-full rounded-xl border border-white/5 bg-[#303139] px-3 py-3 text-sm outline-none focus:border-purple-500"
          >
            <option value="">Select Playlist ▼</option>

            {playlists.map((playlist) => (
              <option key={playlist.id} value={playlist.id}>
                {playlist.name}
              </option>
            ))}
          </select>

        </section>

        {/* Selected Playlist show only if selectet */}
        {selectedPlaylist && (
          <section className="mb-6 rounded-2xl bg-[#202124] p-4 sm:p-5">

            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-semibold">
                  {selectedPlaylist.name}
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  {selectedPlaylist.songs.length} songs · Total duration:{" "}
                  {formatDuration(totalDuration)}
                </p>
              </div>

              <div className="flex gap-2">
              {/* Rename Playlist Button */}
                <Button 
                onClickEvent={renamePlaylist}
                style={"rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold hover:bg-purple-500"}
                text ={"✏ Rename"}
                />
                
                <Button 
                onClickEvent={deletePlaylist}
                style={"rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-500"}
                text={"🗑 Delete"}
                />
              </div>

            </div>

            {/* to show all the songs from selected playlist */}
            {selectedPlaylist.songs.length > 0 ? (
              <div className="space-y-3">
                
                {selectedPlaylist.songs.map((song, index) => (
                   <PlaylistRow
                      key={song.id}
                      song={song}
                      index={index}
                      formatDuration={formatDuration}
                      playSong={playSong}
                      moveSong={moveSong}
                      removeSongFromPlaylist={removeSongFromPlaylist}
                      totalSongs={selectedPlaylist.songs.length}
                    />
                ))}

              </div>
            ) : (
              <p className="rounded-xl bg-[#292a2e] p-5 text-center text-sm text-gray-400">
                This playlist is empty. Add songs from the library below.
              </p>
            )}

          </section>
        )}

        {/* Song Library */}
        <section>

          <h2 className="mb-4 text-xl font-semibold">
            Song Library ({filteredSongs.length})
          </h2>

          {/* Search and Genre Filter */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <InputBox 
            type={"text"}
            placeholder={"Search by song, artist or genre..."}
            value={searchTerm}
            onchangeEvent ={setSearchTerm}
            style={"min-w-0 flex-1 rounded-xl border border-white/5 bg-[#202124] px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-purple-500"}
            />

            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="rounded-xl border border-white/5 bg-[#202124] px-4 py-3 text-sm outline-none focus:border-purple-500"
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
                //Each Row of song 
                <SongRow 
                key={song.id}
                addSongToPlaylist={addSongToPlaylist}
                playSong={playSong}
                formatDuration = {formatDuration}
                song = {song} />
              ))
            ) : (
              <div className="rounded-xl bg-[#202124] p-8 text-center">

                <div className="mb-2 text-3xl">♫</div>

                <h3 className="font-semibold">
                  No songs found
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Try another search or select a different genre.
                </p>

              </div>
            )}

          </div>

        </section>

      </div>

      {/*  Playing Bar fixed on bottom */}
      <div className="fixed bottom-0 left-0 z-50 w-full border-t border-white/10 bg-[#151515]/95 p-3 shadow-2xl backdrop-blur-lg sm:p-4">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

          {/* Current Song */}
          <div className="flex min-w-0 flex-1 items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#344333] text-xl text-lime-300 sm:h-12 sm:w-12">
              ♫
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {currentSong ? currentSong.title : "No song selected"}
              </p>

              <p className="truncate text-xs text-gray-400">
                {currentSong ? currentSong.artist : "Choose a song to play"}
              </p>
            </div>

          </div>

          {/* Player Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">

            {/* play previous song button */}
            <Button 
              onClickEvent={previousSong}
              title = {"Previous"}
              disabled = {songs.length === 0}
              text = {"⏮"}
              style = {"rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white disabled:opacity-30"}
            />

            
              {/* pause song Button */}
              <Button 
                onClickEvent={togglePlayPause}
                disable={songs.length === 0}
                title={playSong ? "Pause" : "Play"}
                style ={"flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-lg font-bold text-white transition hover:bg-purple-500 disabled:opacity-30"}
                text=  {isPlaying ? "Ⅱ" : "▶"}
             />

              {/* next song play Button */}
              <Button 
              onClickEvent = {nextSong}
              disable={songs.length === 0}
              title = {"Next"}
              style = {"rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white disabled:opacity-30"}
             text = {"⏭"}
             />

           

          </div>
          {/* to show status of song such as playing or pused */}
          <div className="hidden min-w-0 flex-1 text-right sm:block">
            <span className="text-xs text-gray-500">
              {isPlaying ? "Now Playing" : "Paused"}
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;
