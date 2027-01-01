"use client";

import { useRef, useState } from "react";

export default function FeedAddress({ url }: { url: string }) {
  const field = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  async function copy() {
    if (!field.current) return;
    try {
      await navigator.clipboard.writeText(field.current.value);
      setMessage("Feed address copied.");
    } catch {
      field.current.select();
      setMessage("Copy the selected address manually.");
    }
  }

  return (
    <div>
      <label htmlFor="feed-address">
        <small>Essay feed address</small>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id="feed-address"
          ref={(input) => {
            field.current = input;
            if (input)
              input.value = new URL("/rss.xml", window.location.origin).href;
          }}
          readOnly
          defaultValue={url}
          onFocus={(event) => event.target.select()}
        />
        <button
          type="button"
          className="font-sans text-base underline underline-offset-4"
          onClick={copy}
        >
          Copy address
        </button>
      </div>
      <small role="status">{message}</small>
    </div>
  );
}
