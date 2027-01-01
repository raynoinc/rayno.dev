"use client";

import { useState } from "react";

/** Enamad trust seal: its two public values, from the seal enamad.ir granted. */
const ENAMAD_SEAL = { id: "9572579", code: "NrJjpAcaT4ECTJVCblYYH5tape36YR7v" };

/**
 * The seal as enamad.ir gives it. Enamad serves the picture itself and refuses some visitors (outside
 * Iran or behind a VPN); they get a plain label with the same link instead of a broken image.
 */
export function EnamadSeal() {
  const [failed, setFailed] = useState(false);
  const query = `?id=${ENAMAD_SEAL.id}&Code=${ENAMAD_SEAL.code}`;
  // The picture carries a `code` attribute that React has no type for.
  const sealCode = { code: ENAMAD_SEAL.code };
  return (
    <a
      href={`https://trustseal.enamad.ir/${query}`}
      target="_blank"
      rel="noopener"
      referrerPolicy="origin"
      className="flex h-[156px] w-[125px] shrink-0 items-center justify-center overflow-hidden rounded-md"
    >
      {failed ? (
        <span className="rounded-md border border-border px-2 py-1 text-center text-[11px] leading-4 text-text-secondary">
          نماد اعتماد الکترونیکی
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- Enamad serves the picture itself; next/image would need it whitelisted
        <img
          {...sealCode}
          src={`https://trustseal.enamad.ir/logo.aspx${query}`}
          alt="نماد اعتماد الکترونیکی"
          loading="lazy"
          referrerPolicy="origin"
          onError={() => setFailed(true)}
          className="size-full object-contain"
        />
      )}
    </a>
  );
}
