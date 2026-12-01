import React from "react";
import useNow from "../hooks/useNow";

const pad = (n) => String(n).padStart(2, "0");

/* ------------------------------------------------------------
   Live countdown to a date: four tiles (days, hours, mins, secs)
   that tick every second.
   Usage:  <Countdown to={date} />
   Styles are in photo-gallery.css (classes start with "cd").
   It is designed for dark backgrounds.
   ------------------------------------------------------------ */
export default function Countdown({ to }) {
  const now = useNow(1000);
  const msLeft = Math.max(0, new Date(to).getTime() - now);

  const totalSeconds = Math.floor(msLeft / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    ["Days", days],
    ["Hours", hours],
    ["Mins", minutes],
    ["Secs", seconds],
  ];

  return (
    <div
      className="cd"
      role="timer"
      aria-label={`${days} days, ${hours} hours and ${minutes} minutes left`}
    >
      {units.map(([label, value]) => (
        <div className="cd-unit" key={label}>
          <b>{pad(value)}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}