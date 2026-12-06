import { useEffect, useState } from 'react';
import type { GameInterestItem, InterestItem } from '../content/translations/types';
import { PlaceholderImage } from './PlaceholderImage';

interface InterestOverlayProps {
  item: InterestItem;
  closeLabel: string;
  onClose: () => void;
}

function GameIcon({ id }: { id: GameInterestItem['id'] }) {
  return (
    <span className="game-icon" aria-hidden="true">
      <img
        src={`./images/icon-${id}.png`}
        alt=""
        className="game-icon-img"
        loading="lazy"
      />
    </span>
  );
}

export function InterestOverlay({
  item,
  closeLabel,
  onClose,
}: InterestOverlayProps) {
  const [highlightedGenreId, setHighlightedGenreId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleJumpToGenre = (genreId: string) => {
    setHighlightedGenreId(genreId);
    const target = document.getElementById(`genre-${genreId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div
      className="interests-overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        id="interest-overlay-panel"
        className="card interests-overlay-panel"
        role="dialog"
        aria-labelledby="interest-overlay-title"
      >
        <div className="overlay-header">
          <div>
            <h3 id="interest-overlay-title" className="overlay-title">
              {item.title}
            </h3>
            <p className="interest-desc">{item.description}</p>
          </div>

          <button
            type="button"
            className="overlay-close-btn"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="overlay-body">
          {item.musicDetails && (
            <div className="music-details">
              <div>
                <h4 className="interest-detail-label">
                  {item.musicDetails.bandsLabel}
                </h4>
                <div className="bands-grid">
                  {item.musicDetails.bands.map((band) => (
                    <div key={band.name} className="sub-card">
                      <div className="band-header">
                        <strong className="sub-card-title">{band.name}</strong>
                        <button
                          type="button"
                          className="tag tag-neutral genre-jump-btn"
                          onClick={() => handleJumpToGenre(band.genreId)}
                        >
                          {band.genre}
                        </button>
                      </div>
                      <p className="sub-card-meta">
                        {item.musicDetails!.songsLabel}:
                      </p>
                      <ul className="song-list">
                        {band.songs.map((song) => (
                          <li key={song}>{song}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="interest-detail-label">
                  {item.musicDetails.genresLabel}
                </h4>
                <div className="genre-grid">
                  {item.musicDetails.genres.map((genre) => (
                    <div
                      key={genre.id}
                      id={`genre-${genre.id}`}
                      className={`sub-card ${
                        highlightedGenreId === genre.id
                          ? 'sub-card-highlighted'
                          : ''
                      }`}
                    >
                      <strong className="sub-card-title">{genre.name}</strong>
                      <p className="sub-card-text">{genre.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {item.gamesDetails && (
            <div className="games-grid">
              {item.gamesDetails.games.map((game) => (
                <div key={game.id} className="sub-card">
                  <div className="band-header">
                    <div className="game-title-wrap">
                      <GameIcon id={game.id} />
                      <strong className="sub-card-title">{game.name}</strong>
                    </div>
                    <span className="tag">{game.hours}</span>
                  </div>
                  <span className="tag tag-neutral game-genre-tag">
                    {game.genre}
                  </span>
                  <p className="sub-card-text">{game.description}</p>
                  <p className="sub-card-skills">
                    <strong>{item.gamesDetails!.skillsLabel}:</strong>{' '}
                    {game.skills}
                  </p>
                </div>
              ))}
            </div>
          )}

          {item.linkAction && (
            <div className="interest-action-block">
              <p className="interest-detail-text">{item.linkAction.note}</p>
              <a
                href={item.linkAction.href}
                className="btn btn-primary"
                onClick={onClose}
              >
                {item.linkAction.label}
              </a>
            </div>
          )}

          {item.aikidoDetails && (
            <div className="aikido-details">
              <div className="sub-card">
                <h4 className="interest-detail-label">
                  {item.aikidoDetails.explanationLabel}
                </h4>
                <p className="interest-detail-text">
                  {item.aikidoDetails.explanation}
                </p>
              </div>

              <div className="aikido-stats-grid">
                <div className="sub-card">
                  <h4 className="interest-detail-label">
                    {item.aikidoDetails.experienceLabel}
                  </h4>
                  <p className="sub-card-title">
                    {item.aikidoDetails.experienceValue}
                  </p>
                </div>

                <div className="sub-card">
                  <h4 className="interest-detail-label">
                    {item.aikidoDetails.achievementsLabel}
                  </h4>
                  <p className="sub-card-title">
                    {item.aikidoDetails.achievementsValue}
                  </p>
                </div>

                <div className="sub-card">
                  <h4 className="interest-detail-label">
                    {item.aikidoDetails.associationLabel}
                  </h4>
                  <a
                    href={item.aikidoDetails.associationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sub-card-link"
                  >
                    {item.aikidoDetails.associationLinkText}
                  </a>
                  <p className="sub-card-text">
                    {item.aikidoDetails.associationNote}
                  </p>
                </div>
              </div>

              <div className="aikido-images">
                {item.aikidoDetails.images.map((img) => (
                  <div key={img.src} className="aikido-image-wrap">
                    <PlaceholderImage
                      src={img.src}
                      alt={img.alt}
                      fallbackText={img.fallbackText}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
