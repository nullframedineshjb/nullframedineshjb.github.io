import { useState } from 'react';
import { AppWindow, ChevronDown, Cpu, Database } from 'lucide-react';
import { WHAT_I_DO, type AccordionItem } from '../data/portfolio';

function AccordionIcon({ icon }: { icon: AccordionItem['icon'] }) {
  const style = { color: 'var(--accent-purple)', flexShrink: 0 };
  if (icon === 'code') return <AppWindow size={20} style={style} aria-hidden="true" />;
  if (icon === 'database') return <Database size={20} style={style} aria-hidden="true" />;
  return <Cpu size={20} style={style} aria-hidden="true" />;
}

export function WhatIDoAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div>
      <h2 className="whatido-heading">What I do?</h2>

      <div className="accordion-list">
        {WHAT_I_DO.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`accordion-card ${isOpen ? 'accordion-card--open' : ''}`}
            >
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="accordion-trigger-left">
                  <AccordionIcon icon={item.icon} />
                  <span className="accordion-title">{item.title}</span>
                </span>
                <ChevronDown
                  size={19}
                  className={`accordion-chevron ${isOpen ? 'accordion-chevron--open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <div className={`accordion-collapse ${isOpen ? 'accordion-collapse--open' : ''}`}>
                <div className="accordion-collapse-inner">
                  <ul className="accordion-panel">
                    {item.items.map((point) => (
                      <li key={point} className="accordion-bullet">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
