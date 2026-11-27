import React from "react";
import { Button } from "./common/Button";

export const Songrow = ({
  song,
  playSong,
  addSongToPlaylist,
  formatDuration,
}) => {
  // Check that the function was received
  if (typeof formatDuration !== "function") {
    console.error("formatDuration prop is missing in Songrow");
    return null;
  }

  return (
    <div className="flex min-h-[122px] flex-col justify-between gap-4 rounded-xl border border-white/[0.03] bg-[#202124] p-4 transition hover:bg-[#292a2e] sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#344333] text-xl text-lime-300">
          ♫
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold">{song.title}</h3>

          <p className="mt-1 truncate text-sm text-gray-400">
            {song.artist} · {song.genre}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <span className="text-sm text-gray-400">
          {formatDuration(Number(song.duration))}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => playSong(song)}
            className="rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold transition hover:bg-purple-500"
          >
            ▶ Play
          </button>

          <button
            onClick={() => addSongToPlaylist(song)}
            className="rounded-xl bg-[#064b35] px-4 py-2 text-sm font-semibold transition hover:bg-[#08734e]"
          >
            + Add to Playlist
          </button>
        </div>
      </div>
    </div>
  );
};
