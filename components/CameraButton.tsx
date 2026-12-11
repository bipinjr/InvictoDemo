"use client";

import { useEffect, useRef, useState } from "react";

// Take a photo of the room or wall with the device camera. Uses the live camera where allowed,
// else falls back to the phone's own camera app through a file input with capture.
export default function CameraButton({ onPhoto }: { onPhoto: (f: File) => void }) {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const fallback = useRef<HTMLInputElement>(null);
  const stream = useRef<MediaStream | null>(null);

  const stop = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; setOpen(false); };
  useEffect(() => stop, []);

  async function start() {
    setErr("");
    if (!navigator.mediaDevices?.getUserMedia) return fallback.current?.click();
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } }, audio: false });
      setOpen(true);
      requestAnimationFrame(() => { if (video.current) video.current.srcObject = stream.current; });
    } catch {
      fallback.current?.click(); // permission denied or no camera: let the OS camera / picker handle it
    }
  }

  function snap() {
    const v = video.current;
    if (!v || !v.videoWidth) return setErr("Camera is still starting. Try again in a second.");
    const c = document.createElement("canvas");
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext("2d")!.drawImage(v, 0, 0);
    c.toBlob((b) => { if (b) onPhoto(new File([b], "room.jpg", { type: "image/jpeg" })); stop(); }, "image/jpeg", 0.9);
  }

  return (
    <>
      <button type="button" className="btn btn-ghost cam-btn" onClick={start}>Take a photo with your camera</button>
      <input ref={fallback} className="sr-only" type="file" accept="image/*" capture="environment" tabIndex={-1} aria-hidden="true" onChange={(e) => { const f = e.target.files?.[0]; if (f) onPhoto(f); e.target.value = ""; }} />
      {open ? (
        <div className="cam" role="dialog" aria-modal="true" aria-label="Camera">
          <video ref={video} autoPlay playsInline muted />
          <p className="cam-tip">Stand in a corner and fit the whole wall in the frame.</p>
          {err ? <p className="cam-tip" role="alert">{err}</p> : null}
          <div className="cam-bar">
            <button type="button" className="btn btn-ghost" onClick={stop}>Cancel</button>
            <button type="button" className="cam-shutter" onClick={snap} aria-label="Take photo" />
          </div>
        </div>
      ) : null}
    </>
  );
}
