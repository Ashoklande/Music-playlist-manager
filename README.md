# Music Playlist Manager

A responsive Music Playlist Manager built using **React, Tailwind CSS, and JavaScript**. Users can browse songs, search and filter the music library, create playlists, manage songs, and control simulated playback.

## Features

- **Song Library:** Display songs with title, artist, genre, and duration.
- **Search:** Search songs by title, artist, or genre.
- **Genre Filter:** Filter songs based on their genre.
- **Create Playlist:** Create playlists with unique names.
- **Rename Playlist:** Rename an existing playlist.
- **Delete Playlist:** Delete playlists with confirmation.
- **Add Songs:** Add songs to a selected playlist without duplicates.
- **Remove Songs:** Remove songs from playlists.
- **Reorder Songs:** Move songs up or down within a playlist.
- **Playlist Information:** Display the total number of songs and total duration.
- **Now Playing:** Simulated Play, Pause, Next, and Previous controls.
- **Local Storage:** Save playlists so they remain available after refreshing the page.
- **Responsive Design:** Support desktop, tablet, and mobile screen sizes.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- HTML5
- CSS3
- Browser Local Storage

## Project Setup and Installation

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project folder

```bash
cd music-playlist-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Project Structure

```text
music-playlist-manager/
│
├── public/
│   └── songs.json
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── Button.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Loading.jsx
│   │   │   └── Error.jsx
│   │   │
│   │   ├── Songrow.jsx
│   │   └── PlaylistRow.jsx
│   │
│   ├── services/
│   │   └── Songservice.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

## Assumptions Made

1. **Mock Song Data:** Song information is loaded from a local `public/songs.json` file using Axios. A backend API is not required for this assignment.

2. **Song Duration:** Song durations are stored in seconds and converted into `mm:ss` format for display.

3. **Simulated Music Player:** The player controls simulate Play, Pause, Next, and Previous functionality. Actual audio playback is not implemented.

4. **Playlist Persistence:** Playlists are stored in browser Local Storage, so they remain available after refreshing the page on the same browser.

5. **Unique Playlist Names:** Playlist names cannot be empty or duplicated. Name comparison is case-insensitive.

6. **Duplicate Songs:** A song can only be added once to the same playlist, but it can exist in multiple different playlists.

7. **Song Reordering:** Songs can be reordered using the up and down buttons.

8. **No Authentication:** The application is designed for a single local user and does not include login or user accounts.

## What I Would Improve

If I had more time to extend this project, I would consider the following improvements:

1. **Real Audio Playback:** Integrate actual audio files and use the HTML Audio API for playback, pause, and track navigation.

2. **Drag-and-Drop Reordering:** Allow users to rearrange playlist songs by dragging and dropping them instead of using only up and down buttons.

3. **Backend Integration:** Connect the application to a backend API and database to store songs and playlists permanently.

4. **User Authentication:** Add registration and login functionality so different users can maintain their own playlists.

5. **Improved UI:** Add album artwork, playback progress, volume control, and a more detailed player interface.

6. **Testing:** Add unit and component tests to verify playlist creation, song management, filtering, and player controls.

7. **Accessibility:** Improve keyboard navigation, focus states, and screen-reader support.

## Conclusion

This project demonstrates React component-based development, state management, reusable components, API data fetching, Local Storage, and responsive UI design.

The main goal was to create a simple and user-friendly music playlist management application while keeping the code organized and reusable

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a5b458a1-65f4-482c-a256-81ecf04a4587" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/71ca4178-3699-4012-84f8-ba7c74dcc997" />

.
