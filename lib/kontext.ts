// FLUX.1 Kontext [dev] (open weights) on the free public Hugging Face Space, called straight from the visitor's browser.
// Free for us and for them: each visitor uses their own free daily GPU time, no API key, no server.
// The Space allows cross-origin calls (checked: it echoes any Origin). It runs one job per caller at a time.
const SPACE = "https://black-forest-labs-flux-1-kontext-dev.hf.space";

export const QUOTA_MSG = "This device has used today's free design time. Try again tomorrow, or book a free home visit and we'll design it with you.";

// Upload the photo once; every design reuses the returned server path. XHR because fetch can't report upload progress.
export async function uploadPhoto(dataUrl: string, onProgress?: (p: number) => void) {
  const blob = await (await fetch(dataUrl)).blob();
  const fd = new FormData();
  fd.append("files", blob, "room.jpg");
  return new Promise<string>((resolve, reject) => {
    const busy = () => reject(new Error("The free design engine is busy. Try again in a minute."));
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${SPACE}/gradio_api/upload`);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); };
    xhr.onload = () => {
      try { if (xhr.status < 300) return resolve(JSON.parse(xhr.responseText)[0]); } catch {}
      busy();
    };
    xhr.onerror = busy;
    xhr.timeout = 30000; xhr.ontimeout = busy; // never let a demo hang on a slow upload
    xhr.send(fd);
  });
}

// Returns the image URL. Takes 20–60 s, longer if the Space has a queue.
export async function redesign(path: string, prompt: string, seed: number) {
  const r = await fetch(`${SPACE}/gradio_api/call/infer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // input_image, prompt, seed, randomize_seed, guidance_scale, steps
    body: JSON.stringify({ data: [{ path, meta: { _type: "gradio.FileData" } }, prompt, seed, false, 2.5, 18] }), // 18 steps: ~35% faster than the default 28, little visible loss
  });
  const { event_id } = await r.json().catch(() => ({}));
  if (!r.ok || !event_id) throw new Error("The free design engine is busy. Try again in a minute.");
  const text = await (await fetch(`${SPACE}/gradio_api/call/infer/${event_id}`, { signal: AbortSignal.timeout(70000) })).text(); // server-sent events
  const done = text.match(/event: complete\s*\ndata: (.*)/);
  // ZeroGPU answers a spent quota with a bare "event: error / data: null".
  if (!done) throw new Error(QUOTA_MSG);
  const url = JSON.parse(done[1])?.[0]?.url;
  if (!url) throw new Error("This one didn't work. Try again.");
  return url as string;
}
