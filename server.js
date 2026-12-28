const path = require("path");
const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const ROOT = __dirname;

app.disable("x-powered-by");

const NO_CACHE = "no-store, no-cache, must-revalidate";
const PUBLIC_FILES = new Map([
  ["/", { file: "index.html", type: "text/html; charset=utf-8", cache: NO_CACHE }],
  ["/index.html", { file: "index.html", type: "text/html; charset=utf-8", cache: NO_CACHE }],
  ["/style.css", { file: "style.css", type: "text/css; charset=utf-8", cache: NO_CACHE }],
  ["/app.js", { file: "app.js", type: "application/javascript; charset=utf-8", cache: NO_CACHE }],
  ["/mood.js", { file: "mood.js", type: "application/javascript; charset=utf-8", cache: NO_CACHE }],
  ["/sw.js", { file: "sw.js", type: "application/javascript; charset=utf-8", cache: NO_CACHE }],
  ["/manifest.webmanifest", { file: "manifest.webmanifest", type: "application/manifest+json; charset=utf-8", cache: NO_CACHE }]
]);

for (const [route, meta] of PUBLIC_FILES.entries()) {
  app.get(route, (req, res) => {
    res.type(meta.type);
    if (meta.cache) res.setHeader("Cache-Control", meta.cache);
    res.sendFile(path.join(ROOT, meta.file));
  });
}

app.use("/icons", express.static(path.join(ROOT, "icons"), { dotfiles: "ignore" }));

app.use((req, res) => {
  if (req.method === "GET" && req.accepts("html") && !path.extname(req.path)) {
    res.setHeader("Cache-Control", "no-cache");
    return res.sendFile(path.join(ROOT, "index.html"));
  }
  return res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`CineMate running at http://${HOST}:${PORT}`);
});
