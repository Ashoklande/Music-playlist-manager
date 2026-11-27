import React from "react";

const PlaylistRow = ({
  song,
  index,
  moveSong,
  formatDuration,
  playSong,
  removeSongFromPlaylist,
  totalSongs
}) => {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#292a2e] p-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#344333] text-xl text-lime-300">
          ♫
        </div>

        <div className="min-w-0">
          <h3 className="truncate font-semibold">{song.title}</h3>

          <p className="mt-1 truncate text-sm text-gray-400">
            {song.artist} · {song.genre}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
        <span className="text-sm text-gray-400">
          {formatDuration(Number(song.duration))}
        </span>

        {/* Reorder Buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => moveSong(index, -1)}
            // disable move up button if song is at first position
            disabled={index === 0}
            title="Move up"
            className="rounded-lg bg-[#3b3b42] px-3 py-2 text-sm transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ↑
          </button>

          <button
            onClick={() => moveSong(index, 1)}
            //disable arrow down button if song is at last position
            disabled={index === totalSongs - 1}
            title="Move down"
            className="rounded-lg bg-[#3b3b42] px-3 py-2 text-sm transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ↓
          </button>
        </div>

        <button
          onClick={() => playSong(song)}
          className="rounded-lg bg-purple-600 px-3 py-2 text-sm hover:bg-purple-500"
        >
          ▶
        </button>

        <button
          onClick={() => removeSongFromPlaylist(song.id)}
          className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default PlaylistRow;
