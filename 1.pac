// ==========================
// PAC 代理自动配置脚本（1.pac：国外列表走代理，其余默认直连）
// 规则顺序：IP 地址只有 PROXY_CIDRS 里的走代理 → 域名命中 PROXY_DOMAINS（含子域）走代理 → 其余直连
// 列表外的国外网站会直连，打不开就把它的域名加到 PROXY_DOMAINS
// 反过来的版本（国内列表直连、其余走代理）是同目录的 2.pac
// ==========================

// http://192.168.32.80/1.pac

// === 1) 代理出站配置 ===
// var PROXY_HOST = "192.168.32.108";
// var PROXY_PORT = "7897";
// var PROXY_CHAIN = "SOCKS5 " + PROXY_HOST + ":" + PROXY_PORT + "; PROXY " + PROXY_HOST + ":" + PROXY_PORT + "; DIRECT";

// === 1) 代理出站配置 (已改为 HTTP 协议) ===
var PROXY_HOST = "192.168.2.8";
var PROXY_PORT = "1080";
var PROXY_CHAIN = "PROXY " + PROXY_HOST + ":" + PROXY_PORT + "; DIRECT";


// === 2) 走代理的域名（含所有子域，按常用程度排列）===
var PROXY_DOMAINS = [
    // ---------- 谷歌（含 Play 商店、YouTube）----------
    "google.com",
    "googleapis.com",
    "gstatic.com",
    "googleusercontent.com",
    "ggpht.com",
    "gvt1.com",
    "gvt2.com",
    "gvt3.com",
    "googlevideo.com",
    "youtube.com",
    "ytimg.com",
    "youtu.be",
    "youtube-nocookie.com",
    "android.com",
    "xn--ngstr-lra8j.com",   // Google Play 中国区用的域名
    //"googleapis.cn",
   // "google.cn",
  //  "g.cn",
    "google.com.hk",
    "google.com.tw",
    "google.co.jp",
    "google.co.uk",
    "gmail.com",
    "googledrive.com",
    "googlesyndication.com",
    "googletagmanager.com",
    "google-analytics.com",
    "googleadservices.com",
    "doubleclick.net",
    "recaptcha.net",
    "appspot.com",
    "firebaseio.com",
    "firebaseapp.com",
    "app-measurement.com",
    "crashlytics.com",
    "googlesource.com",
    "withgoogle.com",
    "blogger.com",
    "blogspot.com",
    "goo.gl",
    "g.co",
    "chrome.com",
    "chromium.org",
    "golang.org",
    "go.dev",

    // ---------- 社交/通讯 ----------
    "telegram.org",
    "t.me",
    "telegram.me",
    "telesco.pe",
    "tdesktop.com",
    "telegra.ph",
    "cdn-telegram.org",
    "twitter.com",
    "x.com",
    "twimg.com",
    "t.co",
    "facebook.com",
    "facebook.net",
    "fbcdn.net",
    "fb.com",
    "messenger.com",
    "instagram.com",
    "cdninstagram.com",
    "whatsapp.com",
    "whatsapp.net",
    "threads.net",
    "discord.com",
    "discord.gg",
    "discordapp.com",
    "discordapp.net",
    "reddit.com",
    "redd.it",
    "redditmedia.com",
    "redditstatic.com",
    "tiktok.com",
    "tiktokv.com",
    "tiktokcdn.com",
    "byteoversea.com",
    "ibytedtos.com",
    "linkedin.com",
    "licdn.com",
    "pinterest.com",
    "pinimg.com",
    "tumblr.com",
    "medium.com",
    "quora.com",
    "line.me",
    "snapchat.com",
    "signal.org",
    "slack.com",
    "v2ex.com",

    // ---------- AI ----------
    "openai.com",
    "chatgpt.com",
    "oaistatic.com",
    "oaiusercontent.com",
    "sora.com",
    "anthropic.com",
    "claude.ai",
    "claude.com",
    "perplexity.ai",
    "x.ai",
    "grok.com",
    "huggingface.co",
    "hf.co",
    "poe.com",
    "character.ai",
    "mistral.ai",
    "midjourney.com",
    "cursor.com",
    "cursor.sh",

    // ---------- 加密货币/链上 ----------
    "binance.com",
    "bnbchain.org",
    "okx.com",
    "bybit.com",
    "bitget.com",
    "coinbase.com",
    "kraken.com",
    "gate.io",
    "gate.com",
    "mexc.com",
    "kucoin.com",
    "htx.com",
    "huobi.com",
    "metamask.io",
    "infura.io",
    "alchemy.com",
    "etherscan.io",
    "bscscan.com",
    "polygonscan.com",
    "arbiscan.io",
    "basescan.org",
    "solscan.io",
    "coingecko.com",
    "coinmarketcap.com",
    "tradingview.com",
    "dexscreener.com",
    "debank.com",
    "uniswap.org",
    "opensea.io",
    "phantom.app",
    "walletconnect.com",
    "walletconnect.org",
    "reown.com",
    "ethereum.org",
    "solana.com",
    "arbitrum.io",
    "optimism.io",
    "base.org",
    "zksync.io",
    "layerzero.network",
    "envio.dev",
    "galxe.com",
    "zealy.io",

    // ---------- 开发者 ----------
    "github.com",
    "githubusercontent.com",
    "githubassets.com",
    "github.io",
    "githubcopilot.com",
    "ghcr.io",
    "gitlab.com",
    "bitbucket.org",
    "stackoverflow.com",
    "stackexchange.com",
    "sstatic.net",
    "npmjs.com",
    "npmjs.org",
    "yarnpkg.com",
    "pypi.org",
    "pythonhosted.org",
    "docker.com",
    "docker.io",
    "rust-lang.org",
    "crates.io",
    "jsdelivr.net",
    "unpkg.com",
    "cloudflare.com",
    "workers.dev",
    "pages.dev",
    "vercel.com",
    "vercel.app",
    "netlify.app",
    "herokuapp.com",
    "amazonaws.com",
    "cloudfront.net",
    "sourceforge.net",
    "gitbook.io",

    // ---------- 网盘/办公/支付 ----------
    "notion.so",
    "notion.site",
    "dropbox.com",
    "dropboxusercontent.com",
    "mega.nz",
    "proton.me",
    "protonmail.com",
    "paypal.com",
    "wise.com",

    // ---------- 百科/资讯 ----------
    "wikipedia.org",
    "wikimedia.org",
    "wikiwand.com",
    "archive.org",
    "duckduckgo.com",
    "yahoo.com",
    "bbc.com",
    "bbc.co.uk",
    "nytimes.com",
    "wsj.com",
    "bloomberg.com",
    "reuters.com",
    "cnn.com",
    "economist.com",

    // ---------- 影音/图片 ----------
    "netflix.com",
    "nflxvideo.net",
    "nflximg.net",
    "nflxext.com",
    "spotify.com",
    "scdn.co",
    "twitch.tv",
    "ttvnw.net",
    "jtvnw.net",
    "vimeo.com",
    "soundcloud.com",
    "imgur.com",
    "gravatar.com",
    "wordpress.com",
    "wp.com",
    "steamcommunity.com"
];

// === 3) 走代理的 IP 段（仅当 host 本身是 IP 地址时生效）===
// Telegram 客户端、谷歌/Facebook/X 的 App 会直接连这些 IP；境外 DNS 用于 DoH/DoT
var PROXY_CIDRS = [
    // Telegram
    "91.105.192.0/23",
    "91.108.4.0/22",
    "91.108.8.0/22",
    "91.108.12.0/22",
    "91.108.16.0/22",
    "91.108.20.0/22",
    "91.108.56.0/22",
    "95.161.64.0/20",
    "149.154.160.0/20",
    "185.76.151.0/24",

    // Google
    "8.34.208.0/20",
    "8.35.192.0/20",
    "64.233.160.0/19",
    "66.102.0.0/20",
    "66.249.64.0/19",
    "72.14.192.0/18",
    "74.125.0.0/16",
    "108.177.0.0/17",
    "142.250.0.0/15",
    "172.217.0.0/16",
    "172.253.0.0/16",
    "173.194.0.0/16",
    "209.85.128.0/17",
    "216.58.192.0/19",
    "216.239.32.0/19",

    // Facebook / Instagram / WhatsApp
    "31.13.24.0/21",
    "31.13.64.0/18",
    "66.220.144.0/20",
    "69.63.176.0/20",
    "69.171.224.0/19",
    "102.132.96.0/20",
    "129.134.0.0/16",
    "157.240.0.0/16",
    "163.70.128.0/17",
    "173.252.64.0/18",
    "179.60.192.0/22",
    "185.60.216.0/22",
    "204.15.20.0/22",

    // Twitter / X
    "69.195.160.0/19",
    "104.244.40.0/21",
    "192.133.76.0/22",
    "199.16.156.0/22",
    "199.59.148.0/22",

    // 境外公共 DNS（Google / Cloudflare / Quad9 / OpenDNS / AdGuard）
    "8.8.8.0/24",
    "8.8.4.0/24",
    "1.1.1.0/24",
    "1.0.0.0/24",
    "9.9.9.9/32",
    "149.112.112.112/32",
    "208.67.222.222/32",
    "208.67.220.220/32",
    "94.140.14.14/32",
    "94.140.15.15/32"
];

// ==========================
//        工具函数
// ==========================
function buildSet(list) {
    var s = {};
    for (var i = 0; i < list.length; i++) s[list[i].toLowerCase()] = true;
    return s;
}

// host 本身或任一上级域名在 set 里就命中，如 a.b.google.com 依次查 a.b.google.com、b.google.com、google.com、com
function hitSuffix(host, set) {
    var h = host;
    while (true) {
        if (Object.prototype.hasOwnProperty.call(set, h)) return true;
        var p = h.indexOf(".");
        if (p < 0) return false;
        h = h.substring(p + 1);
    }
}

// IPv4 字面量转 32 位无符号整数，不是 IPv4 返回 -1
function ipToInt(host) {
    var m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    if (!m) return -1;
    var n = 0;
    for (var i = 1; i <= 4; i++) {
        var v = parseInt(m[i], 10);
        if (v > 255) return -1;
        n = n * 256 + v;
    }
    return n;
}

// "a.b.c.d/len" → [起始, 结束]
function cidrToRange(cidr) {
    var p = cidr.split("/");
    var size = Math.pow(2, 32 - parseInt(p[1], 10));
    var start = ipToInt(p[0]);
    start = start - (start % size);
    return [start, start + size - 1];
}

var PROXY_SET = buildSet(PROXY_DOMAINS);
var PROXY_RANGES = [];
for (var _i = 0; _i < PROXY_CIDRS.length; _i++) PROXY_RANGES.push(cidrToRange(PROXY_CIDRS[_i]));

function inRanges(n, ranges) {
    for (var i = 0; i < ranges.length; i++) {
        if (n >= ranges[i][0] && n <= ranges[i][1]) return true;
    }
    return false;
}

// ==========================
//        主逻辑
// ==========================
function FindProxyForURL(url, host) {
    host = host.toLowerCase();
    if (host.charAt(host.length - 1) === ".") host = host.substring(0, host.length - 1);

    // 1) IP 字面量：只有代理 IP 段走代理（私有网段不在其中，自然直连）
    var ip = ipToInt(host);
    if (ip >= 0) {
        return inRanges(ip, PROXY_RANGES) ? PROXY_CHAIN : "DIRECT";
    }

    // 2) 代理域名列表（含子域）
    if (hitSuffix(host, PROXY_SET)) {
        return PROXY_CHAIN;
    }

    // 3) 默认直连
    return "DIRECT";
}
