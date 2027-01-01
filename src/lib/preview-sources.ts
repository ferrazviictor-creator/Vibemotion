export type PreviewSource =
  | { kind: "video"; url: string }
  | { kind: "youtube"; videoId: string };

/**
 * Cadastre aqui as URLs reais de prévia indexadas pelo ID exato do card
 * (inclusive para cards com títulos repetidos).
 *
 * Formatos suportados:
 * - Vídeo direto: URL http(s) ou caminho local terminado em .mp4, .webm, .mov ou .m4v
 * - YouTube: youtube.com/watch?v=..., youtube.com/embed/..., youtube.com/shorts/... ou youtu.be/...
 *
 * Exemplo:
 * "recent-1": "https://cdn.exemplo.com/previa.mp4",
 * "variados-19": "https://www.youtube.com/watch?v=SEU_VIDEO_ID",
 */
export const productPreviewUrls: Record<string, string> = {
  "recent-1": "/previews/d0a36909c456.mp4",
  "recent-2": "/previews/193be738e4c3.mp4",
  "recent-3": "/previews/acb13b3a20ff.mp4",
  "recent-4": "/previews/690d58aabc12.mp4",
  "recent-5": "/previews/0b5e4491f53b.mp4",
  "recent-6": "/previews/54ee8379ad34.mp4",
  "recent-7": "/previews/6fbd1d185510.mp4",
  "recent-8": "/previews/7cd8cb2b23d9.mp4",
  "recent-9": "/previews/706654307ca2.mp4",
  "recent-10": "/previews/fac3c7e9ae44.mp4",
  "recent-11": "/previews/f1eb355c83b7.mp4",
  "recent-12": "/previews/abd6e9ffdd49.mp4",
  "forro-piseiro-sertanejo-1": "/previews/6444da22b4fa.mp4",
  "forro-piseiro-sertanejo-2": "/previews/e6a120ae6637.mp4",
  "forro-piseiro-sertanejo-3": "/previews/28a987a7a609.mp4",
  "forro-piseiro-sertanejo-4": "/previews/f96038bb0a94.mp4",
  "forro-piseiro-sertanejo-5": "/previews/341402c7dbf8.mp4",
  "forro-piseiro-sertanejo-6": "/previews/99e3ff24efd4.mp4",
  "forro-piseiro-sertanejo-7": "/previews/39024d623eb2.mp4",
  "forro-piseiro-sertanejo-8": "/previews/ce854e0ef02c.mp4",
  "forro-piseiro-sertanejo-9": "/previews/f997543ffae1.mp4",
  "forro-piseiro-sertanejo-10": "/previews/4a23f8f7ab87.mp4",
  "forro-piseiro-sertanejo-11": "/previews/b736e2b9f34c.mp4",
  "forro-piseiro-sertanejo-12": "/previews/874e2f7638f2.mp4",
  "forro-piseiro-sertanejo-13": "/previews/6c3672a3e09b.mp4",
  "forro-piseiro-sertanejo-14": "/previews/90c5efed9ab6.mp4",
  "forro-piseiro-sertanejo-15": "/previews/21ff1dc1fd3c.mp4",
  "forro-piseiro-sertanejo-16": "/previews/92bc71d32393.mp4",
  "forro-piseiro-sertanejo-17": "/previews/14b877f4972d.mp4",
  "forro-piseiro-sertanejo-18": "/previews/03df8051e511.mp4",
  "forro-piseiro-sertanejo-19": "/previews/c0ec2408f7c2.mp4",
  "forro-piseiro-sertanejo-20": "/previews/ce5b12499b35.mp4",
  "forro-piseiro-sertanejo-21": "/previews/c40813013306.mp4",
  "variados-1": "/previews/ba6aca2f8d41.mp4",
  "variados-2": "/previews/eaa367374b76.mp4",
  "variados-3": "/previews/fccb9d3e03b8.mp4",
  "variados-4": "/previews/e6c0fe137cd1.mp4",
  "variados-5": "/previews/268a4d495abb.mp4",
  "variados-6": "/previews/599b7bc9683e.mp4",
  "variados-7": "/previews/16146ba28191.mp4",
  "variados-8": "/previews/40151fa74ce0.mp4",
  "variados-9": "/previews/0b8bae860ec7.mp4",
  "variados-10": "/previews/5b8af68d0963.mp4",
  "variados-11": "/previews/970969184579.mp4",
  "variados-12": "/previews/f00dbafa93fb.mp4",
  "variados-13": "/previews/6735ecb771a8.mp4",
  "variados-14": "/previews/de784711a6fa.mp4",
  "variados-15": "/previews/3b416ed6adcb.mp4",
  "variados-16": "/previews/e0bd0939e322.mp4",
  "variados-17": "/previews/ff354cd315ce.mp4",
  "variados-18": "/previews/abd6e9ffdd49.mp4",
  "variados-19": "/previews/7cd8cb2b23d9.mp4",
  "variados-20": "/previews/acb13b3a20ff.mp4",
  "variados-21": "/previews/193be738e4c3.mp4",
  "amor-paixao-romance-1": "/previews/f0905fc148a5.mp4",
  "amor-paixao-romance-2": "/previews/236eef11d6d5.mp4",
  "amor-paixao-romance-3": "/previews/eb137bda6d11.mp4",
  "amor-paixao-romance-4": "/previews/56d337fa0fdc.mp4",
  "amor-paixao-romance-5": "/previews/4cfdbb3e6069.mp4",
  "amor-paixao-romance-6": "/previews/ff6d32ad5030.mp4",
  "amor-paixao-romance-7": "/previews/408cbd7bc6a6.mp4",
  "amor-paixao-romance-8": "/previews/94dcf379e6f9.mp4",
  "amor-paixao-romance-9": "/previews/11e6fff65372.mp4",
  "amor-paixao-romance-10": "/previews/2119aa6fe8c0.mp4",
  "amor-paixao-romance-11": "/previews/b5bb6b1a7cb1.mp4",
  "boteco-1": "/previews/42cdbef2ae48.mp4",
  "boteco-2": "/previews/c04743417f07.mp4",
  "boteco-3": "/previews/6fc51a779551.mp4",
  "boteco-4": "/previews/878f841110ec.mp4",
  "boteco-5": "/previews/606fb88dcd64.mp4",
  "boteco-6": "/previews/417b20afbf41.mp4",
  "boteco-7": "/previews/1b59b5174c34.mp4",
  "futurista-1": "/previews/b1b9d64a0eb2.mp4",
  "futurista-2": "/previews/6d0eb1675512.mp4",
  "futurista-3": "/previews/9444537057f3.mp4",
  "futurista-4": "/previews/fdeb9d4a027a.mp4",
  "futurista-5": "/previews/e69159b93406.mp4",
  "futurista-6": "/previews/fc4099681c42.mp4",
  "futurista-7": "/previews/e1e67eaea5ba.mp4",
  "futurista-8": "/previews/f666c731923b.mp4",
  "futurista-9": "/previews/9a41403e67d0.mp4",
  "futurista-10": "/previews/27b62b16e8db.mp4",
  "pagode-1": "/previews/e34fb90d4289.mp4",
  "pagode-2": "/previews/f6cd32ae2240.mp4",
  "pagode-3": "/previews/f9efbbb52101.mp4",
  "pagode-4": "/previews/78cda0b506ea.mp4",
  "pagode-5": "/previews/aedd055ebe7a.mp4",
  "pagode-6": "/previews/638eae31b751.mp4",
  "pagode-7": "/previews/b5a93c07b869.mp4",
  "pagode-8": "/previews/5f6619507c92.mp4",
  "pagode-9": "/previews/3d174155ed96.mp4",
  "pagode-10": "/previews/56ef85232a29.mp4",
  "pagode-11": "/previews/a404ba24336c.mp4",
  "letreiros-1": "/previews/89cbbd9f4fca.mp4",
  "letreiros-2": "/previews/5dc0e02217b4.mp4",
  "e-os-guri-rs-1": "/previews/f401bd482216.mp4",
  "e-os-guri-rs-2": "/previews/c964212e966d.mp4",
  "e-os-guri-rs-3": "/previews/0b5e4491f53b.mp4",
  "las-vegas-1": "/previews/a04dd56bca26.mp4",
  "las-vegas-2": "/previews/081fd73d9d45.mp4",
  "las-vegas-3": "/previews/0a4a411d0153.mp4",
  "las-vegas-4": "/previews/15d93699d7e8.mp4",
  "las-vegas-5": "/previews/23844b8d2595.mp4",
  "eletronica-dj-1": "/previews/84094e811e23.mp4",
  "eletronica-dj-2": "/previews/f0940fec2887.mp4",
  "eletronica-dj-3": "/previews/a694cdc4271a.mp4",
  "eletronica-dj-4": "/previews/248a5d0049a4.mp4",
  "eletronica-dj-5": "/previews/ba49de65f78c.mp4",
  "eletronica-dj-6": "/previews/94b26949ab72.mp4",
  "eletronica-dj-7": "/previews/fac3c7e9ae44.mp4",
  "eletronica-dj-8": "/previews/12d06c471395.mp4",
  "rock-1": "/previews/a18e6a3d4bb6.mp4",
  "rock-2": "/previews/0f1bd3aa7c03.mp4",
  "rock-3": "/previews/b80bc98fa70c.mp4",
  "rock-4": "/previews/7d1d18eb4a23.mp4",
  "retro-baile-1": "/previews/71dae04ba76b.mp4",
  "retro-baile-2": "/previews/018c18e8746b.mp4",
};

const DIRECT_VIDEO_EXTENSIONS = /\.(mp4|webm|mov|m4v)$/i;
const YOUTUBE_VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function getPreviewUrlById(productId: string): string | undefined {
  const url = productPreviewUrls[productId]?.trim();
  return url ? url : undefined;
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");

    let candidate = "";

    if (hostname === "youtu.be") {
      candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        candidate = parsed.searchParams.get("v") ?? "";
      } else {
        const segments = parsed.pathname.split("/").filter(Boolean);
        if (
          segments.length >= 2 &&
          (segments[0] === "embed" ||
            segments[0] === "shorts" ||
            segments[0] === "live")
        ) {
          candidate = segments[1] ?? "";
        }
      }
    }

    return YOUTUBE_VIDEO_ID_PATTERN.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}

export function parsePreviewSource(rawUrl?: string): PreviewSource | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  const youtubeId = extractYouTubeVideoId(trimmed);
  if (youtubeId) {
    return { kind: "youtube", videoId: youtubeId };
  }

  // Allow relative local paths starting with "/" or safe http(s) URLs.
  if (trimmed.startsWith("/")) {
    const pathname = trimmed.split("?")[0]?.split("#")[0] ?? "";
    if (DIRECT_VIDEO_EXTENSIONS.test(pathname)) {
      return { kind: "video", url: trimmed };
    }
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (DIRECT_VIDEO_EXTENSIONS.test(parsed.pathname)) {
      return { kind: "video", url: parsed.toString() };
    }
  } catch {
    return null;
  }

  return null;
}
