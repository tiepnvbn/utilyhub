import scenes, { PlainRoof } from './scenes';

const AWNING = [0, 1, 2, 3, 4, 5, 6, 7];

function Initial({ name, color }) {
  return (
    <text x="82" y="82" textAnchor="middle" fontSize="80" fill={color} className="font-sign">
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
        <clipPath id={clip}><rect width="164" height="106" /></clipPath>
        <Roof color={app.color} />
        <rect x="24" y="122" width="272" height="208" fill={wall} />
        <rect x="276" y="122" width="20" height="208" fill="var(--shade)" />
        <rect x="24" y="318" width="272" height="12" fill={app.color} />

        <rect x="36" y="208" width="176" height="106" fill={app.color} />
        <g transform="translate(42 202)">
          <rect width="164" height="106" fill="var(--glass)" />
          <g clipPath={`url(#${clip})`}><Window name={app.name} color={app.color} /></g>
        </g>

        <rect x="226" y="208" width="54" height="122" fill="#2b2016" />
        <g className="door">
          <rect x="226" y="208" width="54" height="122" fill={app.color} />
          <rect x="234" y="222" width="38" height="50" fill="var(--glass)" />
          <circle cx="271" cy="286" r="4" fill="#fff" />
        </g>

        <rect x="30" y="196" width="260" height="22" fill="var(--shade)" />
        {AWNING.map((i) => (
          <path
            key={i}
            d={`M${24 + i * 34} 172h34v26a17 14 0 0 1-34 0z`}
            fill={i % 2 ? '#fff' : app.color}
          />
        ))}
        <path d="M24 172h272v7H24z" fill="var(--shade)" />
        <rect x="24" y="126" width="272" height="46" fill={app.color} />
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
        <rect x="246" y="232" width="12" height="98" fill="#7a4d2a" />
        <circle cx="252" cy="196" r="50" fill="#3f9d57" />
        <circle cx="222" cy="224" r="30" fill="#3f9d57" />
        <path d="M252 146a50 50 0 0 1 0 100q30-50 0-100" fill="var(--shade)" />
        <path d="M52 172h12v158H52zM196 172h12v158h-12z" fill="#7a4d2a" />
        <rect x="26" y="146" width="208" height="104" rx="4" fill="#fff" />
        <path d="M26 238h208v8a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4z" fill="#d5dbe2" />
        <path d="M0 330q10-24 20 0q8-32 20 0zM214 330q10-26 20 0q10-18 18 0zM118 330q8-18 16 0q8-24 16 0z" fill="#2f8447" />
      </svg>
      <div className="absolute left-[8%] top-[44.5%] grid h-[27%] w-[65%] place-items-center text-center font-sign text-[8cqw] leading-tight text-[#12233d]">
        {children}
      </div>
    </div>
  );
}
