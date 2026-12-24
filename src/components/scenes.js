// What stands in each app's shop window, and the roof over it. The window is
// 172 by 110 units, the roof sits on a wall that starts at y=122. All of it is
// decoration, so the drawings carry no text for screen readers. Keep them to a
// few large shapes: they are shown small, and side by side.

function Bear() {
  return (
    <>
      <g fill="#a9683a">
        <circle cx="58" cy="34" r="13" />
        <circle cx="114" cy="34" r="13" />
        <ellipse cx="86" cy="118" rx="42" ry="34" />
        <circle cx="86" cy="57" r="36" />
      </g>
      <ellipse cx="86" cy="68" rx="17" ry="13" fill="#e9b98a" />
      <g fill="#33200f">
        <circle cx="71" cy="52" r="4" />
        <circle cx="101" cy="52" r="4" />
        <ellipse cx="86" cy="64" rx="6" ry="4.5" />
      </g>
    </>
  );
}

function Visitors() {
  const people = [
    [36, '#ffbd17'],
    [86, '#ff6a3d'],
    [136, '#2f7fd6'],
  ];
  return people.map(([x, fill]) => (
    <g key={x} fill={fill}>
      <circle cx={x} cy="50" r="14" />
      <path d={`M${x - 22} 110V92a22 22 0 0 1 44 0v18z`} />
    </g>
  ));
}

function Pieces() {
  return (
    <>
      <rect width="172" height="110" fill="#e3ab5d" />
      <path d="M0 62h172M56 0v110M118 0v110" stroke="#b97d35" strokeWidth="3" />
      {[
        [56, '#23262b'],
        [118, '#c4161c'],
      ].map(([x, stroke]) => (
        <g key={x} fill="#fbe9c4">
          <circle cx={x} cy="62" r="25" />
          <circle cx={x} cy="62" r="15" fill="none" stroke={stroke} strokeWidth="5" />
        </g>
      ))}
    </>
  );
}

const GableRoof = () => <path d="M10 122L160 22l150 100v1H10z" fill="#d9472b" />;

const MastRoof = () => (
  <>
    <path d="M160 96V52" stroke="#12233d" strokeWidth="7" />
    <circle cx="160" cy="46" r="10" fill="#35d07f" />
    <path
      d="M136 70a34 34 0 0 1 0-48M184 22a34 34 0 0 1 0 48"
      fill="none"
      stroke="#0b7a45"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <rect x="14" y="92" width="292" height="31" rx="4" fill="#0b7a45" />
  </>
);

const CurvedRoof = () => (
  <path d="M0 104q58-10 84-66h152q26 56 84 66l-8 18H8z" fill="#7c1d20" />
);

export const PlainRoof = ({ color }) => <path d="M16 122V84h288v38z" fill={color} />;

const scenes = {
  'little-world': { Window: Bear, Roof: GableRoof, wall: '#fff4d6' },
  onlinecount: { Window: Visitors, Roof: MastRoof, wall: '#dcefe4' },
  'board-games': { Window: Pieces, Roof: CurvedRoof, wall: '#f3d9a4' },
};

export default scenes;
