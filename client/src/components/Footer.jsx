import { useState } from "react";

const SPOTIFY_EMBED_URL =
  "https://open.spotify.com/embed/playlist/1aL6dFocQkHcoiMUPY5YCd?utm_source=generator&si=3766740065ff4dfb";

export default function Footer() {
  const [playerLoaded, setPlayerLoaded] = useState(false);

  return (
    <footer className="footer">
      {playerLoaded ? (
        <iframe
          data-testid="embed-iframe"
          title="Reuben Ashefor Coding Playlist on Spotify"
          src={SPOTIFY_EMBED_URL}
          width="100%"
          height="352"
          style={{ border: 0, borderRadius: "14px" }}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      ) : (
        <div className="spotify-facade">
          <div className="spotify-facade-info">
            <span className="spotify-facade-eyebrow">NOW PLAYING</span>
            <p className="spotify-facade-title">Developer Focus Playlist</p>
            <p className="spotify-facade-copy">
              Load the embedded Spotify player on demand to keep page loads fast.
            </p>
          </div>
          <button
            type="button"
            className="button spotify-facade-button"
            onClick={() => setPlayerLoaded(true)}
          >
            Load Spotify Player
          </button>
        </div>
      )}

      <div className="inner-footer">
        <div>
          <strong>RA</strong>
          <span>© {new Date().getFullYear()} Reuben Ashefor</span>
        </div>
        <span>React Portfolio · COMP229</span>
      </div>
    </footer>
  );
}
