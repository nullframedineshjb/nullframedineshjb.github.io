import type { ProjectItem } from '../data/portfolio';

interface ProjectDiagramProps {
  type: ProjectItem['diagramType'];
}

/**
 * Technical schematic visual tailored to each project's system architecture,
 * rendered cleanly in the dark-minimal purple & neon-green accent palette.
 */
export function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === 'fraud') {
    return (
      <svg viewBox="0 0 420 120" fill="none" aria-hidden="true">
        <rect x="10" y="36" width="84" height="46" rx="8" fill="#151518" stroke="#A78BFA" strokeOpacity="0.55" />
        <text x="52" y="56" textAnchor="middle" fill="#F3F3F5" fontSize="11" fontWeight="700">Kafka</text>
        <text x="52" y="71" textAnchor="middle" fill="#A0A0A8" fontSize="9">14.8M+ Events</text>

        <path d="M98 59H134" stroke="#A6F56A" strokeWidth="1.6" strokeDasharray="4 3" />
        <polygon points="134,55 142,59 134,63" fill="#A6F56A" />

        <rect x="146" y="24" width="120" height="70" rx="10" fill="#19191C" stroke="#A78BFA" strokeWidth="1.5" />
        <text x="206" y="49" textAnchor="middle" fill="#A78BFA" fontSize="11.5" fontWeight="700">Spark + MLlib</text>
        <text x="206" y="66" textAnchor="middle" fill="#F3F3F5" fontSize="9.5">Random Forest</text>
        <text x="206" y="81" textAnchor="middle" fill="#A0A0A8" fontSize="8.5">Streaming Scoring</text>

        <path d="M270 44H306" stroke="#A78BFA" strokeWidth="1.5" />
        <polygon points="306,40 314,44 306,48" fill="#A78BFA" />
        <path d="M270 72H306" stroke="#A6F56A" strokeWidth="1.5" />
        <polygon points="306,68 314,72 306,76" fill="#A6F56A" />

        <rect x="318" y="20" width="92" height="36" rx="8" fill="#151518" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="364" y="42" textAnchor="middle" fill="#F3F3F5" fontSize="10.5" fontWeight="600">Cassandra</text>

        <rect x="318" y="64" width="92" height="36" rx="8" fill="#151518" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="364" y="86" textAnchor="middle" fill="#A6F56A" fontSize="10.5" fontWeight="600">Streamlit</text>
      </svg>
    );
  }

  if (type === 'watermark') {
    return (
      <svg viewBox="0 0 420 120" fill="none" aria-hidden="true">
        <rect x="12" y="24" width="84" height="72" rx="8" fill="#151518" stroke="#ffffff" strokeOpacity="0.14" />
        <rect x="26" y="36" width="56" height="32" rx="4" stroke="#A0A0A8" strokeOpacity="0.5" />
        <text x="54" y="85" textAnchor="middle" fill="#A0A0A8" fontSize="9.5">Cover Image</text>

        <path d="M102 60H128" stroke="#A78BFA" strokeWidth="1.5" />
        <polygon points="128,56 135,60 128,64" fill="#A78BFA" />

        <rect x="138" y="22" width="138" height="76" rx="10" fill="#19191C" stroke="#A78BFA" strokeWidth="1.5" />
        <text x="207" y="45" textAnchor="middle" fill="#A78BFA" fontSize="11" fontWeight="700">Mid-Freq DCT</text>
        <text x="207" y="62" textAnchor="middle" fill="#F3F3F5" fontSize="10">Hessenberg + SVD</text>
        <text x="207" y="80" textAnchor="middle" fill="#A6F56A" fontSize="9.5">PSNR 42.5 dB · NC &gt; 0.987</text>

        <path d="M280 60H304" stroke="#A6F56A" strokeWidth="1.5" />
        <polygon points="304,56 311,60 304,64" fill="#A6F56A" />

        <rect x="314" y="24" width="94" height="72" rx="8" fill="#151518" stroke="#A78BFA" strokeOpacity="0.48" />
        <path d="M338 58L354 44L370 60L384 50" stroke="#A6F56A" strokeWidth="2" strokeLinecap="round" />
        <text x="361" y="85" textAnchor="middle" fill="#F3F3F5" fontSize="9.5">Blind Extract</text>
      </svg>
    );
  }

  if (type === 'crop') {
    return (
      <svg viewBox="0 0 420 120" fill="none" aria-hidden="true">
        <line x1="36" y1="94" x2="224" y2="94" stroke="#32323D" strokeWidth="1.5" />
        <line x1="36" y1="24" x2="36" y2="94" stroke="#32323D" strokeWidth="1.5" />
        <rect x="52" y="64" width="22" height="30" rx="3" fill="#2A2A35" />
        <rect x="86" y="50" width="22" height="44" rx="3" fill="#5e4491" />
        <rect x="120" y="36" width="22" height="58" rx="3" fill="#A78BFA" />
        <rect x="154" y="56" width="22" height="38" rx="3" fill="#7c5ec2" />
        <rect x="188" y="42" width="22" height="52" rx="3" fill="#A6F56A" fillOpacity="0.85" />
        <path d="M63 60L97 46L131 32L165 52L199 38" stroke="#F3F3F5" strokeWidth="1.6" strokeDasharray="3 3" />

        <rect x="248" y="26" width="156" height="68" rx="10" fill="#151518" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="326" y="49" textAnchor="middle" fill="#A78BFA" fontSize="11" fontWeight="700">Pandas &amp; NumPy</text>
        <text x="326" y="66" textAnchor="middle" fill="#A0A0A8" fontSize="9.5">Feature Distributions</text>
        <text x="326" y="81" textAnchor="middle" fill="#F3F3F5" fontSize="9.5">ML-Ready Datasets</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 120" fill="none" aria-hidden="true">
      <rect x="16" y="28" width="112" height="64" rx="9" fill="#151518" stroke="#ffffff" strokeOpacity="0.14" />
      <text x="72" y="54" textAnchor="middle" fill="#F3F3F5" fontSize="10.5" fontWeight="700">Preprocessing</text>
      <text x="72" y="71" textAnchor="middle" fill="#A0A0A8" fontSize="9">&amp; Feature Eng.</text>

      <path d="M132 60H160" stroke="#A78BFA" strokeWidth="1.5" />
      <polygon points="160,56 167,60 160,64" fill="#A78BFA" />

      <rect x="170" y="24" width="122" height="72" rx="10" fill="#19191C" stroke="#A78BFA" strokeWidth="1.5" />
      <text x="231" y="50" textAnchor="middle" fill="#A78BFA" fontSize="11" fontWeight="700">Hybrid ML</text>
      <text x="231" y="66" textAnchor="middle" fill="#F3F3F5" fontSize="9.5">Comparative Eval</text>
      <text x="231" y="81" textAnchor="middle" fill="#A0A0A8" fontSize="8.5">SRIP 2025 · VIT</text>

      <path d="M296 60H324" stroke="#A6F56A" strokeWidth="1.5" />
      <polygon points="324,56 331,60 324,64" fill="#A6F56A" />

      <rect x="334" y="28" width="74" height="64" rx="9" fill="#151518" stroke="#A6F56A" strokeOpacity="0.5" />
      <text x="371" y="54" textAnchor="middle" fill="#A6F56A" fontSize="10.5" fontWeight="700">Scarcity</text>
      <text x="371" y="70" textAnchor="middle" fill="#F3F3F5" fontSize="9.5">Forecast</text>
    </svg>
  );
}
