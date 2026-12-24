import scenes, { PlainRoof } from './scenes';

const AWNING = [0, 1, 2, 3, 4];

function Initial({ name, color }) {
  return (
    <text x="86" y="86" textAnchor="middle" fontSize="80" fill={color} className="font-sign">
      {name[0]}
    </text>
  );
}

// An app drawn as a shop. `children` is the name on the sign, so that the page
// decides whether it is a heading, a link or plain text.
export default function Shop({ app, children }) {
  const { Window = Initial, Roof = PlainRoof, wall = '#f4efe6' } = scenes[app.slug] ?? {};
  const clip = `window-${app.slug}`;

  return (
    <div className="shop">
      <svg viewBox="0 0 320 330" aria-hidden="true">
        <clipPath id={clip}><rect width="172" height="110" rx="4" /></clipPath>
        <Roof color={app.color} />
        <rect x="24" y="122" width="272" height="208" fill={wall} />

        <g transform="translate(40 206)">
          <rect width="172" height="110" rx="4" fill="var(--glass)" />
          <g clipPath={`url(#${clip})`}><Window name={app.name} color={app.color} /></g>
        </g>

        <rect x="228" y="206" width="52" height="124" fill="#2b2016" />
        <g className="door">
          <rect x="228" y="206" width="52" height="124" fill={app.color} />
          <circle cx="269" cy="272" r="4.5" fill="#fff" />
        </g>

        {AWNING.map((i) => (
          <path
            key={i}
            d={`M${24 + i * 54.4} 170h54.4v14a27.2 18 0 0 1-54.4 0z`}
            fill={i % 2 ? '#fff' : app.color}
          />
        ))}
        <rect x="24" y="122" width="272" height="50" fill={app.color} />
      </svg>
      <div
        className="shop-sign pointer-events-none"
        style={{ '--letters': app.name.length, color: app.onColor }}
      >
        {children}
      </div>
    </div>
  );
}

// The free plot at the end of the street.
export function EmptyPlot({ children }) {
  return (
    <div className="shop">
      <svg viewBox="0 0 320 330" aria-hidden="true">
        <rect x="245" y="236" width="12" height="94" fill="#7a4d2a" />
        <circle cx="251" cy="200" r="54" fill="#3f9d57" />
        <path d="M62 200h12v130H62zM186 200h12v130h-12z" fill="#7a4d2a" />
        <rect x="26" y="146" width="208" height="98" rx="6" fill="#fff" />
      </svg>
      <div className="absolute left-[8%] top-[44.5%] grid h-[29%] w-[65%] place-items-center text-center font-sign text-[8cqw] leading-tight text-[#12233d]">
        {children}
      </div>
    </div>
  );
}
