import React, { useEffect, useState } from 'react';
import { AwardItem } from '../data/korablevData';

interface InteractiveAwardsProps {
  awards: AwardItem[];
  onJumpToChapter: (chapterId: string) => void;
}

export const InteractiveAwards: React.FC<InteractiveAwardsProps> = ({
  awards,
  onJumpToChapter,
}) => {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const [tilts, setTilts] = useState<
    Record<string, { rx: number; ry: number; gx: number; gy: number }>
  >({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 18;
    const ry = (x - 0.5) * 18;
    setTilts((prev) => ({
      ...prev,
      [id]: { rx, ry, gx: x * 100, gy: y * 100 },
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTilts((prev) => ({
      ...prev,
      [id]: { rx: 0, ry: 0, gx: 50, gy: 50 },
    }));
  };

  return (
    <section className="rounded-2xl border border-slate-700/70 bg-slate-900/65 backdrop-blur-md p-6 md:p-8 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-400">
            B.O.W. / RECONNAISSANCE RECORD // НАГРАДНОЙ ЛИСТ
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Интерактивные награды Ильи Кораблева
          </h2>
        </div>
        <span className="font-mono-tech text-xs px-3 py-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-200">
          НАВЕДИТЕ ДЛЯ 3D-БЛИКА · НАЖМИТЕ ДЛЯ ДОСЬЕ ЭПИЗОДА
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {awards.map((award) => {
          const t = tilts[award.id] || { rx: 0, ry: 0, gx: 50, gy: 50 };
          return (
            <div
              key={award.id}
              onMouseMove={(e) => handleMouseMove(e, award.id)}
              onMouseLeave={() => handleMouseLeave(award.id)}
              onClick={() => setSelectedAward(award)}
              style={{
                transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
                transition: 'transform 140ms ease-out',
              }}
              className="group relative cursor-pointer rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-900/95 via-slate-900/80 to-slate-950/95 p-5 overflow-hidden hover:border-cyan-400/60"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${t.gx}% ${t.gy}%, rgba(255,255,255,0.16), transparent 55%)`,
                }}
              />

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-32 h-36 shrink-0 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-center p-2">
                  {!brokenImages[award.id] ? (
                    <img
                      src={award.rootImagePath}
                      alt={award.title}
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [award.id]: true }))
                      }
                      className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
                    />
                  ) : (
                    <div className="text-center font-mono-tech text-[11px] text-slate-300 px-1">
                      <div className="text-base font-bold text-amber-300 mb-1">★</div>
                      {award.title}
                    </div>
                  )}
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="font-mono-tech text-xs text-slate-400">
                    {award.year} · {award.callsignContext}
                  </div>
                  <h3 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">
                    {award.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    {award.fieldNote}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                      Открыть разбор награды →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedAward && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="max-w-2xl w-full rounded-2xl border border-cyan-500/40 bg-[#0b1218] p-6 md:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="font-mono-tech text-xs text-cyan-400">
                  АРХИВ НАГРАД // {selectedAward.year}
                </p>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedAward.title}
                </h3>
                <p className="text-sm text-slate-400 mt-0.5">
                  {selectedAward.episodeTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                className="font-mono-tech text-xs px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                ЗАКРЫТЬ [ESC]
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-5 items-center">
              <div className="sm:col-span-1 rounded-xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center min-h-[170px]">
                {!brokenImages[selectedAward.id] ? (
                  <img
                    src={selectedAward.rootImagePath}
                    alt={selectedAward.title}
                    className="max-h-40 object-contain"
                  />
                ) : (
                  <span className="font-mono-tech text-xs text-amber-300 text-center">
                    {selectedAward.title}
                  </span>
                )}
              </div>
              <div className="sm:col-span-2 space-y-3">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedAward.fieldNote}
                </p>
                <div className="space-y-1.5 pt-2">
                  {selectedAward.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs rounded-lg bg-slate-900/90 px-3 py-2 border border-slate-800"
                    >
                      <span className="font-mono-tech text-slate-400">{spec.label}:</span>
                      <span className="font-semibold text-cyan-200">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  const target = selectedAward.bioAnchorId;
                  setSelectedAward(null);
                  onJumpToChapter(target);
                }}
                className="font-mono-tech text-xs px-4 py-2.5 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
              >
                Перейти к эпизоду в биографии →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
