// Marrow as a program of its own: one window on the same page the browser gets, read from inside the program and from nowhere else.
const { app, BrowserWindow, Menu, protocol, session, shell, systemPreferences } = require('electron'), fs = require('node:fs'), path = require('node:path'), folder = require('./folder.cjs');
const ROOT = path.join(__dirname, 'web'), HOME = 'marrow://app/', TY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon' };
protocol.registerSchemesAsPrivileged([{ scheme: 'marrow', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (process.env.MARROW_DATA) app.setPath('userData', process.env.MARROW_DATA);
let win = null;
if (!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(() => {
    protocol.handle('marrow', q => { let f; try { f = path.normalize(path.join(ROOT, decodeURIComponent(new URL(q.url).pathname))); } catch { return new Response('no', { status: 400 }); } if (f === ROOT || f === ROOT + path.sep) f = path.join(ROOT, 'index.html'); if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return new Response('not here', { status: 404 }); return new Response(fs.readFileSync(f), { headers: { 'content-type': TY[path.extname(f)] || 'application/octet-stream' } }); });
    const may = new Set(['media', 'midi', 'midiSysex', 'fullscreen']), ours = wc => !!wc && wc.getURL().startsWith(HOME);
    session.defaultSession.setPermissionRequestHandler((wc, what, cb) => { const yes = ours(wc) && may.has(what); if (yes && what === 'media' && process.platform === 'darwin') systemPreferences.askForMediaAccess('microphone').then(cb, () => cb(false)); else cb(yes); }); session.defaultSession.setPermissionCheckHandler((wc, what) => ours(wc) && may.has(what));
    if (process.platform === 'darwin') Menu.setApplicationMenu(Menu.buildFromTemplate([{ label: 'marrow', submenu: [{ role: 'about' }, { type: 'separator' }, { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' }, { type: 'separator' }, { role: 'quit' }] }, { label: 'Edit', submenu: [{ role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] }, { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'togglefullscreen' }] }])); else Menu.setApplicationMenu(null);
    win = new BrowserWindow({ width: 1560, height: 960, minWidth: 720, minHeight: 480, title: 'marrow', backgroundColor: '#f1ede3', icon: path.join(__dirname, 'icon.ico'), show: !process.env.MARROW_HIDE, webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false } });
    win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(HOME)) e.preventDefault(); });
    win.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && k.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } if (k.type === 'keyDown' && k.key === 'F12') win.webContents.toggleDevTools(); });
    session.defaultSession.on('will-download', (e, item) => { if (/\.json$/i.test(item.getFilename())) item.setSaveDialogOptions({ defaultPath: path.join(folder.where(), item.getFilename()) }); }); folder.start(HOME, () => win); win.on('closed', () => { win = null; }); win.loadURL(HOME);
  });
}
