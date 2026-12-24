// What stands in each app's shop window, and the roof over it. The window is
// 164 by 106 units, the roof sits on a wall that starts at y=122. All of it is
// decoration, so the drawings carry no text for screen readers.

function Bear() {
  return (
    <>
      <rect y="86" width="164" height="20" fill="#e88f1a" />
      <circle cx="28" cy="70" r="17" fill="#e8483f" />
      <path d="M17 57a17 17 0 0 0 0 26a30 30 0 0 0 0-26" fill="#fff" />
      <g fill="#a9683a">
        <circle cx="61" cy="26" r="12" />
        <circle cx="105" cy="26" r="12" />
        <ellipse cx="83" cy="90" rx="33" ry="26" />
        <circle cx="83" cy="45" r="31" />
      </g>
      <g fill="#e9b98a">
        <circle cx="61" cy="26" r="6" />
        <circle cx="105" cy="26" r="6" />
        <ellipse cx="83" cy="55" rx="15" ry="12" />
        <ellipse cx="83" cy="95" rx="18" ry="16" />
      </g>
      <g fill="#33200f">
        <circle cx="70" cy="41" r="3.6" />
        <circle cx="96" cy="41" r="3.6" />
        <ellipse cx="83" cy="50" rx="5" ry="3.6" />
      </g>
      <path d="M77 58q6 6 12 0" fill="none" stroke="#33200f" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="125" y="64" width="24" height="24" rx="3" fill="#2f7fd6" />
      <rect x="128" y="40" width="24" height="24" rx="3" fill="#3aa65a" />
      <path d="M137 12l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#ffbd17" />
    </>
  );
}

function Counter() {
  const people = [
    [22, '#ff6a3d'],
    [62, '#2f7fd6'],
    [102, '#ffbd17'],
    [142, '#0b7a45'],
  ];
  return (
    <>
      <rect x="14" y="14" width="136" height="46" rx="7" fill="#12233d" />
      <circle cx="34" cy="37" r="8" fill="#35d07f" />
      <g fill="#fff">
        {[56, 74, 92, 110, 128].map((x, i) => {
          const height = [14, 22, 17, 29, 34][i];
          return <rect key={x} x={x} y={54 - height} width="11" height={height} rx="2" />;
        })}
      </g>
      {people.map(([x, fill]) => (
        <g key={x} fill={fill}>
          <circle cx={x} cy="76" r="8.5" />
          <path d={`M${x - 15} 106a15 19 0 0 1 30 0z`} />
        </g>
      ))}
    </>
  );
}

function Piece({ x, y, color, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="4" rx="17" ry="16" fill="#7c4a1c" />
      <circle r="16.5" fill="#fbe9c4" />
      <circle r="12.5" fill="none" stroke={color} strokeWidth="1.8" />
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">{children}</g>
    </g>
  );
}

function Board() {
  return (
    <>
      <rect x="8" y="5" width="148" height="96" rx="4" fill="#e3ab5d" />
      <g stroke="#6b3f17" strokeWidth="1.6" fill="none">
        <path d="M18 15h128M18 34h128M18 72h128M18 91h128M18 15v76M146 15v76" />
        <path d="M39.3 15v19M60.7 15v19M82 15v19M103.3 15v19M124.7 15v19M39.3 72v19M60.7 72v19M82 72v19M103.3 72v19M124.7 72v19M60.7 15l42.600 19M103.3 15l-42.600 19M60.7 72l42.600 19M103.3 72l-42.600 19" />
      </g>
      {/* Plain marks, not characters: a misdrawn one would read as a mistake. */}
      <Piece x={39.3} y={34} color="#23262b"><path d="M-6 0h12M0-6v12" /></Piece>
      <Piece x={103.3} y={34} color="#23262b"><circle r="5" /></Piece>
      <Piece x={82} y={72} color="#c4161c"><path d="M-6 0h12M0-6v12" /></Piece>
      <Piece x={124.7} y={72} color="#c4161c"><circle r="5" /></Piece>
    </>
  );
}

const GableRoof = () => (
  <>
    <path d="M12 122L160 14l148 108z" fill="#d9472b" />
    <path d="M160 14l148 108h-34L160 38z" fill="var(--shade)" />
    <path d="M52 122l108-79 108 79z" fill="#fff4d6" />
    <circle cx="160" cy="92" r="19" fill="#d9472b" />
    <circle cx="160" cy="92" r="13" fill="var(--glass)" />
    <path d="M160 79v26M147 92h26" stroke="#d9472b" strokeWidth="3" />
  </>
);

const MastRoof = () => (
  <>
    <path d="M226 94V46" stroke="#4a5a70" strokeWidth="6" />
    <circle cx="226" cy="44" r="8" fill="#35d07f" />
    <path d="M208 62a25 25 0 0 1 0-36M244 26a25 25 0 0 1 0 36M197 71a40 40 0 0 1 0-54M255 17a40 40 0 0 1 0 54" fill="none" stroke="#0b7a45" strokeWidth="5" strokeLinecap="round" />
    <rect x="46" y="66" width="92" height="40" fill="#f7faf8" />
    <rect x="118" y="66" width="20" height="40" fill="var(--shade)" />
    <path d="M58 78h14v14H58zM82 78h14v14H82z" fill="var(--glass)" />
    <rect x="16" y="94" width="288" height="28" rx="3" fill="#0b7a45" />
    <rect x="16" y="112" width="288" height="10" fill="var(--shade)" />
  </>
);

const TiledRoof = () => (
  <>
    <rect x="86" y="62" width="148" height="40" fill="#f3d9a4" />
    <path d="M102 72h26v24h-26zM147 72h26v24h-26zM192 72h26v24h-26z" fill="var(--glass)" stroke="#7c1d20" strokeWidth="3" />
    <path d="M58 58q38-4 52-34h100q14 30 52 34l4 10H54z" fill="#7c1d20" />
    <rect x="104" y="17" width="112" height="9" rx="3" fill="#ffbd17" />
    <path d="M0 106q46-4 66-24h188q20 20 66 24l-6 16H6z" fill="#7c1d20" />
    <path d="M88 86l-16 34M124 86l-8 34M160 86v34M196 86l8 34M232 86l16 34" stroke="#a83a3a" strokeWidth="3" />
  </>
);

export const PlainRoof = ({ color }) => (
  <>
    <path d="M16 122V92h52V66h184v26h52v30z" fill={color} />
    <path d="M16 112h288v10H16z" fill="var(--shade)" />
  </>
);

const scenes = {
  'little-world': { Window: Bear, Roof: GableRoof, wall: '#fff4d6' },
  onlinecount: { Window: Counter, Roof: MastRoof, wall: '#f7faf8' },
  'board-games': { Window: Board, Roof: TiledRoof, wall: '#f3d9a4' },
};

export default scenes;
