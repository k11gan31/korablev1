import React, { useState } from 'react';
import {
  AWARDS_DATA,
  BIO_CHAPTERS,
  CHARACTER_PROFILE,
} from './data/korablevData';
import { LiveBackground } from './components/LiveBackground';
import { InteractiveAwards } from './components/InteractiveAwards';
import { BiohazardProtocols } from './components/BiohazardProtocols';
import { DossierReader } from './components/DossierReader';

export function App() {
  const [bgMode, setBgMode] = useState<'recon' | 'biohazard'>('biohazard');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    BIO_CHAPTERS[0].id
  );
  const [photoBroken, setPhotoBroken] = useState(false);

  const handleJumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen relative text-slate-100">
      <LiveBackground mode={bgMode} />

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070c11]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 scan-pulse" />
            <span className="font-mono-tech text-xs sm:text-sm font-bold tracking-wider text-white">
              {CHARACTER_PROFILE.fullName.toUpperCase()} // {CHARACTER_PROFILE.callsign}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBgMode('recon')}
              className={`font-mono-tech text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                bgMode === 'recon'
                  ? 'bg-lime-500/20 border-lime-400 text-lime-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              ФОН: ЛЕС / РАЗВЕДКА
            </button>
            <button
              type="button"
              onClick={() => setBgMode('biohazard')}
              className={`font-mono-tech text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                bgMode === 'biohazard'
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              ФОН: BSAA / BIOHAZARD
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <section className="rounded-2xl border border-slate-700/70 bg-slate-900/70 backdrop-blur-md p-6 md:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-[4/3] flex items-center justify-center">
                {!photoBroken ? (
                  <img
                    src={CHARACTER_PROFILE.operatorImage}
                    alt={CHARACTER_PROFILE.fullName}
                    onError={() => setPhotoBroken(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-6 text-center font-mono-tech text-xs text-slate-400">
                    ФОТО ОПЕРАТИВНИКА // «КОРШУН»
                  </div>
                )}
              </div>
              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/80 p-3 font-mono-tech text-xs text-slate-300 space-y-1">
                <div>
                  <span className="text-slate-500">РОСТ:</span> {CHARACTER_PROFILE.height}
                </div>
                <div>
                  <span className="text-slate-500">ДАТА РОЖДЕНИЯ:</span>{' '}
                  {CHARACTER_PROFILE.birthDate}
                </div>
                <div>
                  <span className="text-slate-500">ПОЛ:</span> {CHARACTER_PROFILE.gender}
                </div>
                <div>
                  <span className="text-slate-500">ДОЛЖНОСТЬ:</span> {CHARACTER_PROFILE.role}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-400">
                OPERATIVE DOSSIER // ПОЗЫВНОЙ «КОРШУН»
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                {CHARACTER_PROFILE.fullName}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="font-mono-tech text-[11px] text-slate-400 uppercase">
                    Образование
                  </div>
                  <div className="text-slate-100 mt-1">{CHARACTER_PROFILE.education}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="font-mono-tech text-[11px] text-slate-400 uppercase">
                    Английский язык
                  </div>
                  <div className="text-slate-100 mt-1">{CHARACTER_PROFILE.english}</div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4">
                <div className="font-mono-tech text-xs text-cyan-300 uppercase mb-1.5">
                  Краткая сводка
                </div>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                  {CHARACTER_PROFILE.summary}
                </p>
              </div>
            </div>
          </div>
        </section>

        <InteractiveAwards
          awards={AWARDS_DATA}
          onJumpToChapter={handleJumpToChapter}
        />

        <BiohazardProtocols />

        <DossierReader
          chapters={BIO_CHAPTERS}
          activeChapterId={activeChapterId}
          onSelectChapter={setActiveChapterId}
        />
      </main>
    </div>
  );
}

export default App;
