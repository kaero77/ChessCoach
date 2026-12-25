const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const { autoUpdater } = require("electron-updater");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

let server;
let updateFeed = "";
let updateWindow;
const distDir = path.join(__dirname, "dist");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
  ".onnx": "application/octet-stream",
  ".svg": "image/svg+xml",
};

function serve() {
  server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const requested = pathname === "/" ? "/index.html" : pathname;
    const file = path.resolve(distDir, `.${requested}`);
    if (!file.startsWith(`${distDir}${path.sep}`)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) {
        res.writeHead(404).end("Not found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": mime[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Content-Length": stat.size,
        "X-Content-Type-Options": "nosniff",
      });
      fs.createReadStream(file).pipe(res);
    });
  });
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    const window = new BrowserWindow({
      width: 1320,
      height: 980,
      minWidth: 860,
      minHeight: 680,
      backgroundColor: "#0b1117",
      webPreferences: { preload: path.join(__dirname, "preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: true },
    });
    updateWindow = window;
    Menu.setApplicationMenu(null);
    window.loadURL(`http://127.0.0.1:${address.port}/`);
  });
}

function sendUpdate(type, data = {}) {
  if (updateWindow && !updateWindow.isDestroyed()) updateWindow.webContents.send("updates:status", { type, ...data });
}
function configureFeed(value) {
  const url = new URL(value);
  const isLoopback = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !isLoopback) throw new Error("Use an HTTPS feed, or HTTP on this computer only.");
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  updateFeed = url.toString();
  autoUpdater.setFeedURL({ provider: "generic", url: updateFeed });
  require("node:fs").mkdirSync(app.getPath("userData"), { recursive: true });
  require("node:fs").writeFileSync(path.join(app.getPath("userData"), "update-feed.json"), JSON.stringify({ url: updateFeed }, null, 2));
  return updateFeed;
}

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;
autoUpdater.on("checking-for-update", () => sendUpdate("checking"));
autoUpdater.on("update-available", info => sendUpdate("available", { version: info.version }));
autoUpdater.on("update-not-available", info => sendUpdate("current", { version: info.version }));
autoUpdater.on("download-progress", progress => sendUpdate("progress", { percent: Math.round(progress.percent) }));
autoUpdater.on("update-downloaded", info => sendUpdate("downloaded", { version: info.version }));
autoUpdater.on("error", error => sendUpdate("error", { message: error.message }));

ipcMain.handle("updates:feed:get", () => updateFeed);
ipcMain.handle("updates:feed:set", (_event, value) => {
  if (typeof value !== "string" || value.length > 2048) throw new Error("Enter a valid update feed URL.");
  return configureFeed(value);
});
ipcMain.handle("updates:check", async () => {
  if (!updateFeed) throw new Error("Set an update feed URL first.");
  await autoUpdater.checkForUpdates();
  return true;
});
ipcMain.handle("updates:download", async () => {
  await autoUpdater.downloadUpdate();
  return true;
});
ipcMain.handle("updates:install", () => autoUpdater.quitAndInstall());
ipcMain.handle("updates:version", () => app.getVersion());

app.whenReady().then(() => {
  let builtFeed = "";
  try { builtFeed = JSON.parse(require("node:fs").readFileSync(path.join(__dirname, "update-source.json"), "utf8")).url || ""; } catch {}
  try {
    const saved = JSON.parse(require("node:fs").readFileSync(path.join(app.getPath("userData"), "update-feed.json"), "utf8"));
    if (saved.url) configureFeed(saved.url);
    else if (builtFeed) configureFeed(builtFeed);
  } catch { if (builtFeed) configureFeed(builtFeed); }
  serve();
});
app.on("window-all-closed", () => app.quit());
app.on("before-quit", () => server?.close());
