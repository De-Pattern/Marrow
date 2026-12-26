// Marrow on an iPhone or iPad: the same page the browser gets, carried inside the app and shown in the phone's own web view. Nothing is fetched: every file is
// answered from the app's own bundle under an address that leads nowhere on the network (marrow://app/...). The microphone is asked for only when "mic" or
// "record one" is pressed. Files are put with the app's documents (the Files app shows them) and offered to be sent on. One file, no Xcode project: ios/build.sh.
import UIKit
import WebKit
import AVFoundation

let SCHEME = "marrow", HOME = "marrow://app/index.html"
let DOCS = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
let TESTING = ProcessInfo.processInfo.arguments.contains("-marrowTest")

// what is said, kept in a small file beside the documents: the test reads it, and so can anyone looking for what went wrong
final class Journal {
    let url = DOCS.appendingPathComponent("marrow-log.txt"); var n = 0
    init() { try? "".write(to: url, atomically: true, encoding: .utf8) }
    func say(_ s: String) { n += s.utf8.count; if n > 400_000 { return }; NSLog("Marrow: %@", s); if let h = try? FileHandle(forWritingTo: url) { h.seekToEndOfFile(); h.write((s + "\n").data(using: .utf8)!); try? h.close() } }
}
let journal = Journal()

// every file the page asks for, from the bundle
final class Files: NSObject, WKURLSchemeHandler {
    let root = Bundle.main.bundleURL.appendingPathComponent("www").standardizedFileURL
    static let types: [String: String] = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "mjs": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
        "json": "application/json", "webmanifest": "application/manifest+json", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "webp": "image/webp", "ico": "image/x-icon",
        "svg": "image/svg+xml", "glb": "model/gltf-binary", "gltf": "model/gltf+json", "ktx2": "image/ktx2", "wasm": "application/wasm", "wav": "audio/wav", "txt": "text/plain; charset=utf-8", "woff2": "font/woff2"]
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { task.didFailWithError(NSError(domain: "marrow", code: 400)); return }
        var path = url.path; if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL
        guard file.path.hasPrefix(root.path), let data = try? Data(contentsOf: file, options: .mappedIfSafe) else {
            journal.say("missing " + path)
            task.didReceive(HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain", "Content-Length": "0"])!); task.didReceive(Data()); task.didFinish(); return
        }
        let type = Files.types[file.pathExtension.lowercased()] ?? "application/octet-stream"
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": type, "Content-Length": String(data.count), "Cache-Control": "no-cache"])!)
        task.didReceive(data); task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

final class Main: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, UIScrollViewDelegate {
    var web: WKWebView!
    var parts: [Int: (FileHandle, URL)] = [:]
    var ticks = 0
    var falls: [Date] = []

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .all }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 241 / 255, green: 237 / 255, blue: 227 / 255, alpha: 1)
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Files(), forURLScheme: SCHEME)
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(self, name: "marrow")
        // before the page: it is told what it is in, what goes wrong is passed here, and a finger held down selects nothing
        let first = """
        window.MarrowIOS = true;
        (function () { var say = function (k, a) { try { webkit.messageHandlers.marrow.postMessage({ op: 'log', s: k + ' ' + Array.prototype.map.call(a, function (x) { return x && x.stack ? x.stack : String(x); }).join(' ').slice(0, 700) }); } catch (e) {} };
          var ce = console.error; console.error = function () { say('error', arguments); ce.apply(console, arguments); };
          addEventListener('error', function (e) { say('pageerror', [e.message, e.filename, e.lineno]); });
          addEventListener('unhandledrejection', function (e) { say('rejection', [e.reason]); });
          document.addEventListener('DOMContentLoaded', function () { var s = document.createElement('style'); s.textContent = '*{-webkit-touch-callout:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}input,textarea{-webkit-user-select:auto}html,body{overscroll-behavior:none}'; document.head.appendChild(s); });
        })();
        """
        c.userContentController.addUserScript(WKUserScript(source: first, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        web = WKWebView(frame: .zero, configuration: c)
        web.navigationDelegate = self; web.uiDelegate = self
        web.isOpaque = false; web.backgroundColor = view.backgroundColor; web.scrollView.backgroundColor = view.backgroundColor
        web.scrollView.isScrollEnabled = false; web.scrollView.bounces = false; web.scrollView.contentInsetAdjustmentBehavior = .never; web.scrollView.delegate = self
        web.allowsLinkPreview = false; web.allowsBackForwardNavigationGestures = false
        if #available(iOS 16.4, *) { web.isInspectable = true }
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        // the page keeps clear of the notch and the corners by itself
        NSLayoutConstraint.activate([web.leadingAnchor.constraint(equalTo: view.leadingAnchor), web.trailingAnchor.constraint(equalTo: view.trailingAnchor), web.topAnchor.constraint(equalTo: view.topAnchor), web.bottomAnchor.constraint(equalTo: view.bottomAnchor)])
        let nc = NotificationCenter.default
        nc.addObserver(self, selector: #selector(away), name: UIApplication.willResignActiveNotification, object: nil)
        nc.addObserver(self, selector: #selector(back), name: UIApplication.didBecomeActiveNotification, object: nil)
        journal.say("start " + (Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "?") + " ios " + UIDevice.current.systemVersion + " " + UIDevice.current.model + (TESTING ? " testing" : ""))
        web.load(URLRequest(url: URL(string: HOME)!))
        if TESTING { Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { [weak self] _ in self?.test() } }
    }

    // the page stays at its own size. Turning the pinch off is not enough, for a pinch cut short leaves the page as large as it had become: whatever makes it larger, it is put back
    func hold(_ s: UIScrollView) {
        s.pinchGestureRecognizer?.isEnabled = false
        if abs(s.zoomScale - 1) > 0.001 { s.minimumZoomScale = 1; s.maximumZoomScale = 1; s.setZoomScale(1, animated: false); s.setContentOffset(.zero, animated: false) }
    }
    func scrollViewWillBeginZooming(_ scrollView: UIScrollView, with view: UIView?) { hold(scrollView) }
    func scrollViewDidZoom(_ scrollView: UIScrollView) { hold(scrollView) }
    func scrollViewDidEndZooming(_ scrollView: UIScrollView, with view: UIView?, atScale scale: CGFloat) { hold(scrollView) }

    @objc func away() { web.evaluateJavaScript("window.marrow && marrow.host.quiet()", completionHandler: nil) }
    @objc func back() { try? AVAudioSession.sharedInstance().setActive(true); web.evaluateJavaScript("window.marrow && marrow.host.ac && marrow.host.ac.resume()", completionHandler: nil) }

    // ---- what the page says to the app: a line for the journal, or a file in pieces
    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: Any], let op = d["op"] as? String else { return }
        if op == "log" { journal.say("page: " + (d["s"] as? String ?? "")); return }
        guard let id = d["id"] as? Int else { return }
        if op == "begin" {
            var name = ((d["name"] as? String) ?? "marrow").replacingOccurrences(of: "/", with: "-").replacingOccurrences(of: ":", with: "-"); if name.isEmpty || name.hasPrefix(".") { name = "marrow" }
            var url = DOCS.appendingPathComponent(name), k = 1
            while FileManager.default.fileExists(atPath: url.path) { k += 1; let e = (name as NSString).pathExtension, b = (name as NSString).deletingPathExtension; url = DOCS.appendingPathComponent(b + " " + String(k) + (e.isEmpty ? "" : "." + e)) }
            FileManager.default.createFile(atPath: url.path, contents: nil); if let h = try? FileHandle(forWritingTo: url) { parts[id] = (h, url) }
        } else if op == "piece", let p = parts[id], let b = d["b"] as? String, let data = Data(base64Encoded: b) { p.0.write(data) }
        else if op == "end", let p = parts[id] {
            try? p.0.close(); parts[id] = nil; journal.say("kept " + p.1.lastPathComponent)
            if TESTING { return }
            let s = UIActivityViewController(activityItems: [p.1], applicationActivities: nil)
            if let pop = s.popoverPresentationController { pop.sourceView = view; pop.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1); pop.permittedArrowDirections = [] }
            present(s, animated: true)
        }
    }

    // ---- the page stays the page; a link to the world opens in the phone's browser
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = a.request.url else { decisionHandler(.cancel); return }
        if url.scheme == SCHEME || url.scheme == "blob" || url.scheme == "about" || url.scheme == "data" { decisionHandler(.allow); return }
        if url.scheme == "https" || url.scheme == "http" || url.scheme == "mailto" { UIApplication.shared.open(url) }
        decisionHandler(.cancel)
    }
    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = a.request.url, url.scheme == "https" || url.scheme == "http" { UIApplication.shared.open(url) }; return nil
    }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) { hold(w.scrollView); journal.say("page loaded") }
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { journal.say("page failed " + e.localizedDescription) }
    func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { journal.say("page failed early " + e.localizedDescription) }
    // if the phone takes the page's memory away, it is begun again rather than left blank; the patch keeps itself after every change
    // Put out three times inside two minutes, it is left alone and the reason said, rather than begun again for ever.
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) {
        let now = Date(); falls = falls.filter { now.timeIntervalSince($0) < 120 } + [now]; journal.say("the page was put out by the phone (" + String(falls.count) + ")")
        if falls.count >= 3 { let a = UIAlertController(title: "Marrow", message: "The phone keeps closing the page, most likely for want of memory. Close other apps, then try again.", preferredStyle: .alert); a.addAction(UIAlertAction(title: "Try again", style: .default) { [weak self] _ in self?.falls = []; w.load(URLRequest(url: URL(string: HOME)!)) }); present(a, animated: true); return }
        w.load(URLRequest(url: URL(string: HOME)!))
    }

    @available(iOS 15.0, *)
    func webView(_ w: WKWebView, requestMediaCapturePermissionFor o: WKSecurityOrigin, initiatedByFrame f: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) { decisionHandler(type == .microphone ? .grant : .deny) }

    // ---- the page's three questions
    func webView(_ w: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert); a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done() }); present(a, animated: true)
    }
    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in done(false) }); a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done(true) }); present(a, animated: true)
    }
    func webView(_ w: WKWebView, runJavaScriptTextInputPanelWithPrompt m: String, defaultText t: String?, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping (String?) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert); a.addTextField { $0.text = t; $0.keyboardType = .numbersAndPunctuation }
        a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in done(nil) }); a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done(a.textFields?.first?.text) }); present(a, animated: true)
    }

    // ---- the test (ios/sim.sh starts the app with -marrowTest): a voice is opened on its face, a key is held, a file is sent, and what happened is said
    func test() {
        ticks += 1
        if ticks == 2 { let s = web.scrollView; s.maximumZoomScale = 3; s.setZoomScale(2, animated: false); DispatchQueue.main.asyncAfter(deadline: .now() + 1) { journal.say(String(format: "zoom asked 2.00, is %.2f", s.zoomScale)) } }
        let js = """
        (function () { try { var m = window.marrow; if (!m) return 'no marrow yet'; var W = window.__w || (window.__w = { n: 0, top: 0 }); W.n++;
          if (W.n === 1) { var v = m.VOICES.find(function (q) { return q.name === 'small kit, late'; }); m.open(v); m.showFace(1); m.host.wake(); setTimeout(function () { m.host.on(60, .8); }, 300); setInterval(function () { W.top = Math.max(W.top, m.face.api.level()); }, 50); }
          if (W.n === 3) { m.host.off(60); var b = document.createElement('div'); m.sendTest(); }
          if (W.n === 4) { m.showFace(0); m.open(m.VOICES.find(function (q) { return q.name === 'slow blow'; })); m.fit(); }
          if (W.n === 6) { try { var w = new Worker(new URL('./app/seeker.js', location.href), { type: 'module' }); w.onerror = function () { W.worker = 'refused'; }; w.onmessage = function () { W.worker = 'works'; }; w.postMessage({ start: 1, patch: {}, knobs: [], target: {}, how: {} }); } catch (x) { W.worker = 'threw'; } }
          return JSON.stringify({ n: W.n, secure: window.isSecureContext, how: m.host.how, ac: m.host.ac ? m.host.ac.state + ' ' + m.host.ac.sampleRate : null, loudest: +W.top.toFixed(3), load: m.S.live ? +(m.S.live.load || 0).toFixed(3) : null, bad: m.S.bad, small: document.getElementById('all').className, size: [innerWidth, innerHeight, devicePixelRatio], worker: W.worker || null, db: !!window.indexedDB, mic: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) });
        } catch (x) { return 'threw ' + x; } })()
        """
        web.evaluateJavaScript(js) { [weak self] r, e in journal.say("test " + String(self?.ticks ?? 0) + " " + ((r as? String) ?? ("no answer " + (e?.localizedDescription ?? "")))) }
    }
}

@main final class App: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ a: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // heard through the loudspeaker or phones whatever the mute switch says, as any instrument is
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: []); try? AVAudioSession.sharedInstance().setActive(true)
        a.isIdleTimerDisabled = true
        let w = UIWindow(frame: UIScreen.main.bounds); w.backgroundColor = UIColor(red: 241 / 255, green: 237 / 255, blue: 227 / 255, alpha: 1); w.rootViewController = Main(); w.makeKeyAndVisible(); window = w
        return true
    }
}
