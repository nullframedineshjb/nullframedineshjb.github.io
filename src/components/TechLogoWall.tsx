import {
  siApachecassandra,
  siApachekafka,
  siApachespark,
  siC,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJupyter,
  siLinux,
  siNumpy,
  siOpencv,
  siPandas,
  siPython,
  siScikitlearn,
  siScipy,
  siStreamlit,
} from 'simple-icons';
import { TECH_WALL_ITEMS } from '../data/portfolio';

interface LogoSpec {
  path: string;
  color: string;
}

const SIMPLE_ICON_MAP: Record<string, LogoSpec> = {
  python: { path: siPython.path, color: '#4B8BBE' },
  c: { path: siC.path, color: '#A8B9CC' },
  spark: { path: siApachespark.path, color: '#E25A1C' },
  kafka: { path: siApachekafka.path, color: '#D4D4DF' },
  cassandra: { path: siApachecassandra.path, color: '#2DA9D9' },
  pandas: { path: siPandas.path, color: '#A78BFA' },
  numpy: { path: siNumpy.path, color: '#4DABF7' },
  scipy: { path: siScipy.path, color: '#8CAAE6' },
  sklearn: { path: siScikitlearn.path, color: '#F7931E' },
  opencv: { path: siOpencv.path, color: '#7D67F2' },
  streamlit: { path: siStreamlit.path, color: '#FF4B4B' },
  html: { path: siHtml5.path, color: '#E34F26' },
  css: { path: siCss.path, color: '#8E6BE8' },
  git: { path: siGit.path, color: '#F05032' },
  github: { path: siGithub.path, color: '#E4E4EC' },
  linux: { path: siLinux.path, color: '#FCC624' },
  jupyter: { path: siJupyter.path, color: '#F37626' },
};

function BrandLogoSvg({ id, name }: { id: string; name: string }) {
  const simpleSpec = SIMPLE_ICON_MAP[id];
  if (simpleSpec) {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill={simpleSpec.color}
        role="img"
        aria-label={name}
        className="tech-wall-icon"
      >
        <path d={simpleSpec.path} />
      </svg>
    );
  }

  if (id === 'java') {
    // Official-inspired Java cup & steam vector
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        role="img"
        aria-label="Java"
        className="tech-wall-icon"
      >
        <path
          d="M9.5 4.2c1.2 1.2-.8 2.4.5 3.8M13.5 3c1.6 1.6-.9 3 .6 4.8"
          stroke="#F89820"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M6.5 10.5h9.5v4.2a4.75 4.75 0 0 1-9.5 0v-4.2Z"
          stroke="#5382A1"
          strokeWidth="1.7"
          fill="rgba(83,130,161,0.18)"
        />
        <path
          d="M16 11.5h1.8a2 2 0 0 1 0 4H16"
          stroke="#5382A1"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M5 20.5c3.5.9 9.5.9 13 0"
          stroke="#F89820"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // SQL structured database cylinder mark
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      role="img"
      aria-label="SQL"
      className="tech-wall-icon"
    >
      <ellipse cx="12" cy="6.2" rx="7.2" ry="2.7" stroke="#60A5FA" strokeWidth="1.7" />
      <path
        d="M4.8 6.2v5.4c0 1.49 3.22 2.7 7.2 2.7s7.2-1.21 7.2-2.7V6.2"
        stroke="#60A5FA"
        strokeWidth="1.7"
      />
      <path
        d="M4.8 11.6v5.4c0 1.49 3.22 2.7 7.2 2.7s7.2-1.21 7.2-2.7v-5.4"
        stroke="#60A5FA"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function TechLogoWall() {
  const items = [...TECH_WALL_ITEMS, ...TECH_WALL_ITEMS];

  return (
    <div className="tech-wall" aria-label="Verified Technologies and Tools">
      <div className="tech-wall-track">
        {items.map((tech, idx) => (
          <div
            key={`${tech.id}-${idx}`}
            className="tech-wall-item"
            aria-hidden={idx >= TECH_WALL_ITEMS.length}
          >
            <BrandLogoSvg id={tech.id} name={tech.name} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
