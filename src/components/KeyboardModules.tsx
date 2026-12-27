import { useState } from 'react';
import {
  CONNECTIVITY_OPTIONS,
  KEYBOARD_LAYOUTS,
  KEYCAP_MATERIALS,
  SWITCH_TYPES,
} from '../data/keyboardData';
import type { Language } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import { EvidenceNote } from './EvidenceNote';

interface ModuleProps {
  language: Language;
}

export function KeyboardLayoutExplorer({ language }: ModuleProps) {
  const [selectedId, setSelectedId] = useState<'60' | '65' | '75' | 'tkl' | 'full'>('75');
  const layout =
    KEYBOARD_LAYOUTS.find((item) => item.id === selectedId) ?? KEYBOARD_LAYOUTS[2];

  return (
    <div className="my-10 border border-[#E5E5E2] bg-[#EFEFEC]/45 p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E5E5E2]">
        <div>
          <h4 className="text-[16px] font-semibold text-[#17191D]">
            {UI_STRINGS.interactive.layoutExplorerTitle[language]}
          </h4>
          <p className="mt-1 text-[13px] text-[#5C6066]">
            {UI_STRINGS.interactive.layoutExplorerHint[language]}
          </p>
        </div>
        <div
          role="tablist"
          aria-label={UI_STRINGS.interactive.layoutTabsLabel[language]}
          className="inline-flex flex-wrap items-center gap-1 bg-[#E5E5E2]/60 p-1"
        >
          {KEYBOARD_LAYOUTS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 text-[12px] font-mono whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-[#17191D] text-[#F7F7F5]'
                    : 'text-[#4B4F56] hover:text-[#17191D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orthographic proportional keycap diagram */}
      <div className="pt-5 pb-7">
        <p className="sm:hidden text-[11px] font-mono text-[#777B80] mb-2">
          {UI_STRINGS.common.tableScrollHint[language]} →
        </p>
        <div className="overflow-x-auto">
        <div
          className="mx-auto border border-[#17191D] bg-[#F7F7F5] p-2.5 transition-all duration-200"
          style={{ width: `${Math.max(layout.relativeWidthPercent, 64)}%`, minWidth: '420px' }}
        >
          <div className="flex flex-col gap-1">
            {layout.rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-1 w-full">
                {row.keys.map((key, keyIndex) => {
                  const isSpacer = key.label === '';
                  const fillClass = isSpacer
                    ? 'bg-transparent border-transparent'
                    : key.group === 'alpha'
                    ? 'bg-[#F7F7F5] border-[#D1D1CC] text-[#17191D]'
                    : key.group === 'arrow' || key.group === 'num'
                    ? 'bg-[#E5E5E2] border-[#C9C9C3] text-[#17191D]'
                    : 'bg-[#EFEFEC] border-[#C9C9C3] text-[#4B4F56]';

                  return (
                    <div
                      key={`${rowIndex}-${keyIndex}`}
                      style={{ flexGrow: key.width, flexBasis: 0 }}
                      className={`h-7 border flex items-center justify-center text-[8px] font-mono leading-none select-none overflow-hidden whitespace-nowrap ${fillClass}`}
                    >
                      {key.label}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        </div>
        <div className="mt-3 text-center text-[11px] font-mono text-[#5C6066] tabular-nums">
          {UI_STRINGS.interactive.relativeWidth[language]}: ~{layout.relativeWidthPercent}% ·{' '}
          {UI_STRINGS.interactive.typicalKeys[language]}: {layout.typicalKeyRange}
        </div>
      </div>

      {/* Layout metadata & trade-offs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#E5E5E2] text-[13.5px]">
        <dl className="space-y-2.5">
          {[
            { label: UI_STRINGS.interactive.fnRow[language], val: layout.hasFunctionRow },
            { label: UI_STRINGS.interactive.arrowCluster[language], val: layout.hasArrowKeys },
            { label: UI_STRINGS.interactive.navCluster[language], val: layout.hasNavCluster },
            { label: UI_STRINGS.interactive.numpad[language], val: layout.hasNumpad },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 border-b border-[#E5E5E2] pb-2"
            >
              <dt className="text-[#5C6066]">{row.label}</dt>
              <dd
                className={`font-mono text-[12px] ${
                  row.val ? 'text-[#17191D]' : 'text-[#777B80]'
                }`}
              >
                {row.val
                  ? UI_STRINGS.interactive.included[language]
                  : UI_STRINGS.interactive.omitted[language]}
              </dd>
            </div>
          ))}
        </dl>

        <div className="space-y-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066] mb-1">
              {UI_STRINGS.interactive.bestFor[language]}
            </div>
            <p className="leading-[1.6] text-[#17191D]">{layout.bestFor[language]}</p>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066] mb-1">
              {UI_STRINGS.interactive.keyTradeOff[language]}
            </div>
            <p className="leading-[1.6] text-[#5C6066]">{layout.tradeOff[language]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SwitchComparisonModule({ language }: ModuleProps) {
  const [selectedId, setSelectedId] = useState<'linear' | 'tactile' | 'clicky'>('tactile');
  const activeSwitch =
    SWITCH_TYPES.find((item) => item.id === selectedId) ?? SWITCH_TYPES[1];

  return (
    <div className="my-10 border border-[#E5E5E2] bg-[#EFEFEC]/45 p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E5E2]">
        <h4 className="text-[16px] font-semibold text-[#17191D]">
          {language === 'en' ? 'Switch mechanism comparison' : 'So sánh cơ chế switch cơ học'}
        </h4>
        <div
          role="tablist"
          aria-label={UI_STRINGS.interactive.switchTabsLabel[language]}
          className="inline-flex items-center gap-1 bg-[#E5E5E2]/60 p-1"
        >
          {SWITCH_TYPES.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 text-[12px] font-mono whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-[#17191D] text-[#F7F7F5]'
                    : 'text-[#4B4F56] hover:text-[#17191D]'
                }`}
              >
                {item.name[language].split(' (')[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 pt-6 items-start">
        {/* Conceptual force curve SVG */}
        <div className="md:col-span-5">
          <div className="border border-[#E5E5E2] bg-[#F7F7F5] p-4">
            <svg viewBox="0 0 230 135" className="w-full h-auto" aria-hidden="true">
              <line x1="20" y1="110" x2="215" y2="110" stroke="#17191D" strokeWidth="1" />
              <line x1="20" y1="110" x2="20" y2="12" stroke="#17191D" strokeWidth="1" />
              <line x1="20" y1="70" x2="210" y2="70" stroke="#E5E5E2" strokeDasharray="3 3" />
              <line x1="115" y1="110" x2="115" y2="15" stroke="#E5E5E2" strokeDasharray="3 3" />
              <path
                d={activeSwitch.forceCurvePath}
                fill="none"
                stroke="#17191D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="115" y="128" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">
                {UI_STRINGS.interactive.travelLabel[language]}
              </text>
              <text x="26" y="20" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">
                {UI_STRINGS.interactive.forceLabel[language]}
              </text>
            </svg>
          </div>
          <p className="mt-2.5 text-[11.5px] leading-[1.55] text-[#5C6066]">
            {UI_STRINGS.interactive.switchDiagramNote[language]}
          </p>
        </div>

        {/* Details */}
        <dl className="md:col-span-7 space-y-3.5 text-[13.5px]">
          {[
            { label: UI_STRINGS.interactive.mechanismLabel[language], value: activeSwitch.mechanism[language] },
            { label: UI_STRINGS.interactive.feelLabel[language], value: activeSwitch.feelProfile[language] },
            { label: UI_STRINGS.interactive.soundLabel[language], value: activeSwitch.soundProfile[language] },
            { label: UI_STRINGS.interactive.useLabel[language], value: activeSwitch.typicalUse[language] },
            { label: UI_STRINGS.interactive.actuationLabel[language], value: activeSwitch.actuationPlaceholder[language] },
          ].map((item) => (
            <div key={item.label} className="border-b border-[#E5E5E2] pb-3 last:border-b-0 last:pb-0">
              <dt className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066] mb-1">
                {item.label}
              </dt>
              <dd className="leading-[1.6] text-[#17191D]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function KeycapMaterialTable({ language }: ModuleProps) {
  return (
    <div className="my-8 space-y-2">
      <p className="sm:hidden text-[11px] font-mono text-[#777B80]">
        {UI_STRINGS.common.tableScrollHint[language]} →
      </p>
      <div className="overflow-x-auto border-t border-[#17191D]">
        <table className="w-full text-left border-collapse text-[13.5px] min-w-[560px]">
        <thead>
          <tr className="border-b border-[#E5E5E2] text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
            <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Material' : 'Vật liệu'}</th>
            <th className="py-3 px-4 font-medium">{language === 'en' ? 'Surface feel' : 'Cảm giác bề mặt'}</th>
            <th className="py-3 px-4 font-medium">{language === 'en' ? 'Acoustic tendency' : 'Xu hướng âm sắc'}</th>
            <th className="py-3 pl-4 font-medium">{UI_STRINGS.common.basisColumn[language]}</th>
          </tr>
        </thead>
        <tbody>
          {KEYCAP_MATERIALS.map((item) => (
            <tr key={item.material} className="border-b border-[#E5E5E2] align-top">
              <td className="py-4 pr-4">
                <div className="font-mono font-medium text-[#17191D]">{item.material}</div>
                <div className="text-[11.5px] text-[#5C6066] mt-0.5">{item.fullName[language]}</div>
              </td>
              <td className="py-4 px-4 leading-[1.6] text-[#2A2D33]">
                {item.surfaceFeel[language]}
                <div className="mt-1.5 text-[12px] text-[#5C6066]">{item.wearResistance[language]}</div>
              </td>
              <td className="py-4 px-4 leading-[1.6] text-[#2A2D33]">
                {item.acousticTendency[language]}
                <div className="mt-1.5 text-[12px] text-[#5C6066]">{item.legendMethods[language]}</div>
              </td>
              <td className="py-4 pl-4 whitespace-nowrap">
                <EvidenceNote type={item.evidence} language={language} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

export function ConnectivityTable({ language }: ModuleProps) {
  return (
    <div className="my-8 space-y-2">
      <p className="sm:hidden text-[11px] font-mono text-[#777B80]">
        {UI_STRINGS.common.tableScrollHint[language]} →
      </p>
      <div className="overflow-x-auto border-t border-[#17191D]">
        <table className="w-full text-left border-collapse text-[13.5px] min-w-[580px]">
        <thead>
          <tr className="border-b border-[#E5E5E2] text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
            <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Mode' : 'Chuẩn kết nối'}</th>
            <th className="py-3 px-4 font-medium">{language === 'en' ? 'Strengths' : 'Điểm mạnh'}</th>
            <th className="py-3 px-4 font-medium">{language === 'en' ? 'Constraints' : 'Giới hạn'}</th>
            <th className="py-3 pl-4 font-medium">{UI_STRINGS.common.basisColumn[language]}</th>
          </tr>
        </thead>
        <tbody>
          {CONNECTIVITY_OPTIONS.map((item) => (
            <tr key={item.mode.en} className="border-b border-[#E5E5E2] align-top">
              <td className="py-4 pr-4">
                <div className="font-semibold text-[#17191D]">{item.mode[language]}</div>
                <div className="text-[12px] text-[#5C6066] mt-1 leading-[1.5]">
                  {item.mechanism[language]}
                </div>
              </td>
              <td className="py-4 px-4 leading-[1.6] text-[#2A2D33]">
                {item.strengths[language]}
              </td>
              <td className="py-4 px-4 leading-[1.6] text-[#5C6066]">
                {item.constraints[language]}
              </td>
              <td className="py-4 pl-4 whitespace-nowrap">
                <EvidenceNote type={item.evidence} language={language} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
