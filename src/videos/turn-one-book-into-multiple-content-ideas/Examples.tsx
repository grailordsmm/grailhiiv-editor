import { Coast } from "./Book";
import { fontFamily } from "@/lib/video-font";
import { videoTheme as c } from "./palette";

export const examples = [
  {label: "Character inspiration", post: "Meet Mara", color: "#E3DEF2"},
  {label: "Book passage", post: "From chapter three", color: "#FBEDD5"},
  {label: "Chapter research", post: "How the light worked", color: "#D6DFEE"},
  {label: "Theme question", post: "Duty or freedom?", color: "#F4D5CA"},
] as const;

export const Portrait = () => (
  <svg viewBox="0 0 280 330" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="280" height="330" fill="#A2A7CF" />
    <circle cx="137" cy="136" r="94" fill="#DAD8EC" />
    <path d="M0 257q45-44 106-20t174-19v112H0Z" fill="#63698E" />
    <path d="M40 332q20-82 77-103l12-54 47-3 9 61q77 16 81 99Z" fill="#3D405F" />
    <path d="M105 164q-14-75 48-84 54-8 55 51l18 34h-20q-4 39-32 41l-5 28-48-13 9-41Z" fill="#E3A28F" />
    <path d="M107 164q-26-14-25-54 4-54 64-60 44-4 64 50-22 8-64 2-3 44-29 64l-7 42-24 10Z" fill="#272940" />
    <path d="M186 136h13M178 184q10 8 23 0" stroke="#633F47" strokeWidth="3" fill="none" />
    <path d="M114 231 163 267 192 234M164 269v61" fill="none" stroke="#D19B86" strokeWidth="5" />
  </svg>
);

export const MapArt = ({progress = 1}: {progress?: number}) => (
  <svg viewBox="0 0 450 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <defs>
      <pattern id="chart-grid" width="27" height="27" patternUnits="userSpaceOnUse">
        <path d="M27 0H0V27" fill="none" stroke="#66789C" opacity=".28"/>
      </pattern>
    </defs>
    <rect width="450" height="300" fill="#CFD8EC"/>
    <rect width="450" height="300" fill="url(#chart-grid)"/>
    <path d="M0 0H274l-32 49-54 11-3 39-46 16 11 33-51 29 42 53-38 70H0Z" fill="#E9DCC4" stroke="#686887" strokeWidth="3"/>
    <path d="M0 206h61l52 43M75 0l23 34-15 62 62 19M42 55l72 18 63-24" fill="none" stroke="#A49A8E" strokeWidth="2"/>
    <path d="M135 149Q234 186 294 146T369 79" pathLength="1" fill="none" stroke="#A95347"
      strokeWidth="4" strokeDasharray="1" strokeDashoffset={1-progress}/>
    <circle cx="135" cy="149" r="8" fill="#A95347"/>
    <circle cx="369" cy="79" r="9" fill="#A95347" opacity={progress}/>
    <path d="M349 232h48m-24-24v48m0-48-8 14m8-14 8 14" stroke="#4B5371" strokeWidth="2"/>
  </svg>
);

export const ExampleArt = ({index, quoteSize = 29}: {index: number; quoteSize?: number}) => {
  if (index === 0) return <Portrait />;
  if (index === 2) return <MapArt />;
  if (index === 3) return <Coast />;
  return <div style={{width: "100%", height: "100%", display: "grid", placeItems: "center",
    padding: 16, boxSizing: "border-box", font: "italic " + quoteSize + "px/1.05 " + fontFamily, color: c.ink,
    background: "repeating-linear-gradient(#FBEDD5 0px 22px, #DFCFB7 22px 23px)"}}>
    <span style={{background: "#F2AA94", padding: "3px 8px"}}>The fog arrived before the tide.</span>
  </div>;
};
