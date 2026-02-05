self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("shooter-cache").then(cache =>
      cache.addAll([
        "index.html",
        "style.css",
        "game.js"
      ])
    )
  );
});