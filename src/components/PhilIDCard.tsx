'use client';

import { PersonalInfo } from '@/lib/types';

interface PhilIDCardProps {
  personalInfo: PersonalInfo;
}

/**
 * Renders the ORIGINAL Philippine National ID (PhilID) card front.
 *
 * The background is the genuine PhilSys card face (public sample from
 * Wikimedia Commons) with the printed sample data erased: the seal,
 * bilingual header, fingerprint hologram, "Tirahan/Address" label,
 * "PHL" and globe emblem are untouched. Verified holder data is
 * overlaid at the exact field positions of the real card.
 *
 * Base coordinate system of the card artwork: 536 x 342 px.
 * All positions use % of the card and `cqw` font sizes so the card
 * scales fluidly (wrapper sets `container-type: inline-size`).
 */

const LABEL_STYLE: React.CSSProperties = {
  fontStyle: 'italic',
  fontWeight: 500,
  fontSize: '2.4cqw',
  lineHeight: 1.15,
  color: '#39415a',
  fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
};

const VALUE_STYLE: React.CSSProperties = {
  fontWeight: 700,
  fontSize: '4cqw',
  lineHeight: 1.02,
  letterSpacing: '0.01em',
  color: '#101418',
  fontFamily: "'Helvetica Neue', Arial, sans-serif",
  textTransform: 'uppercase',
};

/** Absolute-positioned row on the card face (top as % of card height). */
function row(top: string, style?: React.CSSProperties): React.CSSProperties {
  return { position: 'absolute', left: '45.6%', top, width: '46.5%', ...style };
}

function formatPcn(pcn: string): string {
  const digits = (pcn || '').replace(/\D/g, '');
  if (digits.length !== 12) return pcn;
  return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8, 12)}`;
}

function PhotoPlaceholder() {
  return (
    <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden>
      <rect width="100" height="120" fill="#dde2ea" />
      <circle cx="50" cy="42" r="20" fill="#b9c1cf" />
      <ellipse cx="50" cy="102" rx="34" ry="30" fill="#b9c1cf" />
    </svg>
  );
}

export default function PhilIDCard({ personalInfo }: PhilIDCardProps) {
  const info = personalInfo;
  const givenNames = [info.firstName, info.suffix].filter(Boolean).join(' ').trim();

  return (
    <div
      className="relative w-full select-none overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
      style={{
        containerType: 'inline-size',
        aspectRatio: '536 / 342',
        borderRadius: '2.6cqw',
        backgroundImage: 'url(/card/blank-front.png)',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
      }}
      role="img"
      aria-label="Philippine National ID card"
    >
      {/* PCN (top-left, above the photo) */}
      <div
        className="absolute"
        style={{
          left: '2.2%',
          top: '27.6%',
          ...VALUE_STYLE,
          fontSize: '4.1cqw',
          letterSpacing: '0.04em',
        }}
      >
        {formatPcn(info.pcn)}
      </div>

      {/* Photo box */}
      <div
        className="absolute overflow-hidden"
        style={{ left: '8.6%', top: '34.4%', width: '22.8%', height: '45.2%' }}
      >
        {info.image || info.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={info.image ? `data:image/png;base64,${info.image}` : info.imageUrl}
            alt="Cardholder photo"
            className="h-full w-full object-cover"
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>

      {/* Identity fields — fixed rows, exactly as printed on the real card */}
      <div style={row('29.4%', LABEL_STYLE)}>Apelyido/Last Name</div>
      <div
        style={row('33.9%', {
          ...VALUE_STYLE,
          fontSize: '4.5cqw',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        })}
      >
        {info.lastName}
      </div>

      <div style={row('42.8%', LABEL_STYLE)}>Mga Pangalan/Given Names</div>
      <div
        style={row('46.9%', {
          ...VALUE_STYLE,
          fontSize: givenNames.length > 26 ? '3.4cqw' : '3.9cqw',
          lineHeight: 1.05,
          maxHeight: '2.2em',
          overflow: 'hidden',
        })}
      >
        {givenNames}
      </div>

      <div style={row('60.3%', LABEL_STYLE)}>Gitnang Apelyido/Middle Name</div>
      <div style={row('64.5%', VALUE_STYLE)}>{info.middleName}</div>

      <div style={row('71.6%', LABEL_STYLE)}>Petsa ng Kapanganakan/Date of Birth</div>
      <div style={row('75.7%', VALUE_STYLE)}>{info.dateOfBirth}</div>

    </div>
  );
}