// Das gewählte Projekt (eine Auswahl oben, gilt in allen Apps) und die gewählte Version je Projekt und Bereich.
// Beides merkt sich das Gerät.
import { createSignal } from 'solid-js';
import { createStore } from 'solid-js/store';
import { holen, merken } from './unterbau/speicher';

const [projektIdRoh, setProjektIdRoh] = createSignal<string | null>(holen('bp_projekt', null));
export const projektId = projektIdRoh;
export function setProjektId(id: string | null): void { setProjektIdRoh(id); merken('bp_projekt', id); }

const [versionen, setVersionen] = createStore<Record<string, string>>(holen('bp_versionen', {}));
export const gewaehlteVersion = (projekt: string, bereich: string): string | undefined => versionen[`${projekt}:${bereich}`];
export function waehleVersion(projekt: string, bereich: string, id: string): void { setVersionen(`${projekt}:${bereich}`, id); merken('bp_versionen', { ...versionen }); }

/** Wer das Projekt verantwortet (Benutzer:in) – in Projektwahl und Kachel. */
export const verantwortlichVon = (w: Record<string, unknown> | undefined, personen: Record<string, { werte: Record<string, unknown> }> | undefined): string => {
  const m = w?.verantwortlich ? personen?.[String(w.verantwortlich)]?.werte : undefined;
  return m ? String(m.name ?? '') : '';
};
