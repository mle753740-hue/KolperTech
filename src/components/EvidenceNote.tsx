import type { EvidenceType, Language } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface EvidenceNoteProps {
  type: EvidenceType;
  language: Language;
  full?: boolean;
}

const STYLE_MAP: Record<EvidenceType, string> = {
  verified: 'text-[#17191D]',
  research: 'text-[#4B4F56]',
  tested: 'text-[#6A4E23]',
  analysis: 'text-[#5C6066]',
};

export function EvidenceNote({ type, language, full = false }: EvidenceNoteProps) {
  const entry = UI_STRINGS.evidence[type];
  return (
    <span
      title={entry.desc[language]}
      className={`font-mono text-[11px] tracking-[0.02em] ${STYLE_MAP[type]}`}
    >
      {full ? entry.label[language] : entry.short[language]}
    </span>
  );
}
