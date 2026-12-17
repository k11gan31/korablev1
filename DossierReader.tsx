import React, { useState } from 'react';
import { BioChapter } from '../data/korablevData';

interface DossierReaderProps {
  chapters: BioChapter[];
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
}

const HIGHLIGHT_TERMS = [
  '«Коршун»',
  'Коршун',
  'РВВДКУ',
  'ГРУ',
  '«Дед»',
  '«Байкал»',
  'Байкал',
  '«Чуваш»',
  'Сергиев Посад',
  'Лавру',
  'Лавры',
  'Цхинвале',
  '«Абу-Бакар»',
  'Абу-Бакар',
  '«Синяя Амбрелла»',
];

function renderLivingParagraph(text: string, highlightNames: boolean) {
  if (!highlightNames) return text;
  const escaped = HIGHLIGHT_TERMS.map((t) =>
    t.replace(/[.*+?^${}()|[\]\]/g, '\\$&')
  );
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (HIGHLIGHT_TERMS.includes(part)) {
      return (
        <span
          key={idx}
          className="text-cyan-300 font-medium bg-cyan-500/10 px-1 rounded"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const DossierReader: React.FC<DossierReaderProps> = ({
  chapters,
  activeChapterId,
  onSelectChapter,
}) => {
  const [highlightMarkers, setHighlightMarkers] = useState(true);

  return (
    <section className="rounded-2xl border border-slate-700/70 bg-slate-900/65 backdrop-blur-md p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-emerald-400">
            FULL UNTRUNCATED CHRONICLE // ПОЛНАЯ ХРОНИКА БЕЗ СОКРАЩЕНИЙ
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Личная хроника и путь снайпера-наблюдателя
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setHighlightMarkers((prev) => !prev)}
          className="self-start lg:self-auto font-mono-tech text-xs px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-950/80 text-slate-200 hover:border-cyan-400/50 transition-colors"
        >
          {highlightMarkers ? 'ПОДСВЕТКА ПОЗЫВНЫХ И МЕСТ: ВКЛ' : 'ПОДСВЕТКА ПОЗЫВНЫХ И МЕСТ: ВЫКЛ'}
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto py-4">
        {chapters.map((ch) => {
          const isActive = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className={`shrink-0 font-mono-tech text-xs px-3.5 py-2 rounded-lg border transition-all ${
                isActive
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              {ch.title}
            </button>
          );
        })}
      </div>

      <div className="space-y-10 mt-2">
        {chapters.map((chapter) => (
          <article
            key={chapter.id}
            id={chapter.id}
            onMouseEnter={() => onSelectChapter(chapter.id)}
            className="scroll-mt-24 rounded-xl border border-slate-800/90 bg-[#091016]/85 p-5 md:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-xs text-cyan-400">
                {chapter.sectionTag}
              </span>
              <span className="font-mono-tech text-xs text-slate-400">
                {chapter.period}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white">{chapter.title}</h3>
            <p className="font-mono-tech text-xs text-emerald-300/90 mt-1 mb-5">
              {chapter.residentRef}
            </p>

            <div className="space-y-4 text-[15px] md:text-base text-slate-200 leading-relaxed whitespace-pre-line">
              {chapter.paragraphs.map((p, i) => (
                <p key={i}>{renderLivingParagraph(p, highlightMarkers)}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
