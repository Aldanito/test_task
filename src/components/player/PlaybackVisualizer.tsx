interface PlaybackVisualizerProps {
  isPlaying: boolean;
}

export function PlaybackVisualizer({ isPlaying }: PlaybackVisualizerProps) {
  return (
    <div
      className={`playback-visualizer ${isPlaying ? 'playback-visualizer--playing' : ''}`}
      aria-hidden
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="playback-visualizer__bar" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
    </div>
  );
}
