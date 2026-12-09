/*
  Recréation vectorielle (SVG) de l'identité AGORA :
  - LogoMark   : l'anneau de 5 silhouettes colorées autour de la
                 bulle de discussion centrale
  - LogoEye    : le « O » du logotype (œil concentrique indigo)
  - Wordmark   : le logotype « AG⦿RA »
  - AgoraLogo  : marque + logotype, pour la navigation et le footer

  Les couleurs et proportions respectent le logo officiel fourni.
*/

const PEOPLE = [
  { color: "#1E3A6B", rotate: 0 }, // bleu marine — sommet
  { color: "#F2A93B", rotate: 72 }, // ambre — droite
  { color: "#8B7BB8", rotate: 144 }, // violet — bas-droite
  { color: "#4E9FD1", rotate: 216 }, // bleu clair — bas-gauche
  { color: "#2E9B7C", rotate: 288 }, // sarcelle — gauche
];

interface LogoMarkProps {
  className?: string;
  "aria-hidden"?: boolean | "true";
}

export function LogoMark({ className = "", ...rest }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Logo AGORA : cinq silhouettes réunies autour d'une bulle de dialogue"
      {...rest}
    >
      {PEOPLE.map((p) => (
        <g key={p.rotate} transform={`rotate(${p.rotate} 60 60)`}>
          <circle cx="60" cy="20" r="7.5" fill={p.color} />
          <path
            d="M46 44 a14 11 0 0 1 28 0 v3.5 a3 3 0 0 1 -3 3 h-22 a3 3 0 0 1 -3 -3 z"
            fill={p.color}
          />
        </g>
      ))}
      <circle cx="60" cy="60" r="15" fill="#1C3D73" />
      <path
        d="M55.5 53 H64.5 A4.5 4.5 0 0 1 69 57.5 V61.5 A4.5 4.5 0 0 1 64.5 66 H61 L55 71.5 V66 A4.5 4.5 0 0 1 51 61.5 V57.5 A4.5 4.5 0 0 1 55.5 53 Z"
        fill="#F4F2EC"
      />
    </svg>
  );
}

export function LogoEye({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="#3F31A0" />
      <ellipse cx="32" cy="32" rx="16.5" ry="21" fill="#F4F2EC" />
      <ellipse cx="32" cy="32" rx="9" ry="12" fill="#3F31A0" />
      <ellipse cx="32" cy="32" rx="4" ry="5.5" fill="#F4F2EC" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center font-display font-extrabold tracking-[0.06em] ${className}`}
      role="img"
      aria-label="AGORA"
    >
      <span aria-hidden="true">AG</span>
      <LogoEye className="-my-[0.18em] mx-[0.05em] inline-block h-[1.05em] w-[1.05em]" />
      <span aria-hidden="true">RA</span>
    </span>
  );
}

export function AgoraLogo({ className = "", markClassName = "" }: { className?: string; markClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`h-10 w-10 ${markClassName}`} />
      <Wordmark className="text-2xl text-white" />
    </span>
  );
}
