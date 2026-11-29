// Pause videos when they leave the viewport; playback remains user-controlled.
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (!entry.isIntersecting) entry.target.pause();
}, { threshold: 0.05 });
document.querySelectorAll('video').forEach(video => observer.observe(video));
