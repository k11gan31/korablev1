import React, { useState } from 'react';
import { CHARACTER_PROFILE } from '../data/korablevData';

export const BiohazardProtocols: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bow' | 'nbc' | 'psych'>('bow');
  const [emblemBroken, setEmblemBroken] = useState(false);

  return (
    <section className="rounded-2xl border border-cyan-500/30 bg-[#09131c]/80 backdrop-blur-md p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-slate-950 border border-cyan-400/30 p-2 flex items-center justify-center shrink-0">
            {!emblemBroken ? (
              <img
                src={CHARACTER_PROFILE.bsaaEmblem}
                alt="BSAA Emblem"
                onError={() => setEmblemBroken(true)}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="font-mono-tech text-xs font-bold text-cyan-300">BSAA</span>
            )}
          </div>
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-400">
              BIOHAZARD CONTAINMENT // BLUE ROSE ATTACHMENT
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-0.5">
              {CHARACTER_PROFILE.retrainingPeriod}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('bow')}
            className={`font-mono-tech text-xs px-3.5 py-2 rounded-lg border transition-all ${
              activeTab === 'bow'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            01 // B.O.W. & ПРИЦЕЛ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('nbc')}
            className={`font-mono-tech text-xs px-3.5 py-2 rounded-lg border transition-all ${
              activeTab === 'nbc'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            02 // NBC & ЗАЧИСТКА
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('psych')}
            className={`font-mono-tech text-xs px-3.5 py-2 rounded-lg border transition-all ${
              activeTab === 'psych'
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            03 // ПСИХОПРОФИЛЬ & СИЛЬНЫЕ СТОРОНЫ
          </button>
        </div>
      </div>

      <p className="text-slate-200 mt-5 leading-relaxed">{CHARACTER_PROFILE.retrainingIntro}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
        {CHARACTER_PROFILE.retrainingFocus.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 text-sm text-slate-200 leading-relaxed"
          >
            {item}
          </div>
        ))}
      </div>

      {activeTab === 'bow' && (
        <div className="mt-5 rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-4 text-sm text-cyan-100 leading-relaxed">
          <strong className="font-mono-tech text-cyan-300 block mb-1">
            ПРОТОКОЛ БАЛЛИСТИЧЕСКОЙ КОРРЕКТИРОВКИ ПО B.O.W.:
          </strong>
          Попадание в корпус биоорганического оружия часто не останавливает цель. Для «Коршуна» приоритет — выверенные выстрелы в голову и конечности с сохранением выдержки снайпера-наблюдателя из 3-й обрСпН ГРУ.
        </div>
      )}

      {activeTab === 'nbc' && (
        <div className="mt-5 rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-4 text-sm text-cyan-100 leading-relaxed">
          <strong className="font-mono-tech text-cyan-300 block mb-1">
            РАБОТА В NBC PROTECTION И CQB:
          </strong>
          Многочасовые выходы в защитных костюмах и зачистка закрытых помещений требуют перестройки привычек лесного разведчика: там, где в горах и лесу спасала предельная осторожность, в замкнутом пространстве нельзя замедлять темп группы.
        </div>
      )}

      {activeTab === 'psych' && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/35 bg-rose-950/20 p-4">
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-rose-300 mb-2">
              1.1) Слабые стороны
            </h3>
            {CHARACTER_PROFILE.weaknesses.map((w) => (
              <p key={w} className="text-sm text-rose-100 leading-relaxed">
                {w}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-emerald-300 mb-2">
              1.2) Сильные стороны
            </h3>
            <div className="flex flex-wrap gap-2">
              {CHARACTER_PROFILE.strengths.map((s) => (
                <span
                  key={s}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-4 font-mono-tech text-xs sm:text-sm text-cyan-200">
        {CHARACTER_PROFILE.finalAssignment}
      </div>
    </section>
  );
};
