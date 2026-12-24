"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { places, recommend, vehicles, type Place, type Vehicle } from "@/lib/guide";

export function Finder({ onNavigate }: { onNavigate?: () => void }) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const heading = useRef<HTMLParagraphElement>(null);
  const started = useRef(false);

  // Move focus with the conversation, but never steal it on first load.
  useEffect(() => {
    if (started.current) heading.current?.focus({ preventScroll: true });
  }, [vehicle, place]);

  const step = !vehicle ? 1 : !place ? 2 : 3;
  const pick = vehicle && place ? recommend(vehicle, place) : null;
  const restart = () => { setVehicle(null); setPlace(null); };

  return (
    <div className="finder">
      <p className="finder-tag">NXT Guide, AI avatar</p>
      <p className="finder-q" ref={heading} tabIndex={-1}>
        {step === 1 && "Hi! What do you want to charge?"}
        {step === 2 && "Got it. Where will it be used?"}
        {step === 3 && "This is the one I’d start with."}
      </p>

      {step === 1 && (
        <div className="finder-opts">
          {vehicles.map((v) => (
            <button key={v.id} onClick={() => { started.current = true; setVehicle(v.id); }}>{v.label}</button>
          ))}
        </div>
      )}

      {step === 2 && (
        <>
          <div className="finder-opts">
            {places.map((v) => <button key={v.id} onClick={() => setPlace(v.id)}>{v.label}</button>)}
          </div>
          <button className="finder-back" onClick={restart}>Back</button>
        </>
      )}

      {pick && (
        <>
          <Link className="finder-pick" href={pick.href} onClick={onNavigate}>
            <Image src={pick.image} alt="" width={84} height={84} />
            <span>
              <b className="model">{pick.name}</b>
              <small>{pick.variant}</small>
              <span className="finder-why">{pick.why}</span>
            </span>
          </Link>
          {pick.also && <Link className="finder-also" href={pick.also.href} onClick={onNavigate}>{pick.also.label}</Link>}
          <button className="finder-back" onClick={restart}>Start again</button>
        </>
      )}
    </div>
  );
}
