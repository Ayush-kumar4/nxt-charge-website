/** Small play/pause button that sits in the corner of an animation. */
export function PlayButton({ playing, what, onClick }: { playing: boolean; what: string; onClick: () => void }) {
  return (
    <button className="play" onClick={onClick} aria-label={`${playing ? "Pause" : "Play"} ${what} animation`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} /></svg>
    </button>
  );
}
