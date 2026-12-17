import { useCallback, useEffect, useRef, useState } from 'react';

/** Minimal Web Speech API typings (not part of lib.dom): only what this hook uses. */
interface SpeechAlternativeLike {
  readonly transcript: string;
}
interface SpeechResultLike {
  readonly length: number;
  readonly isFinal: boolean;
  readonly [index: number]: SpeechAlternativeLike;
}
interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: { readonly length: number; readonly [index: number]: SpeechResultLike };
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;
type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionCtor;
  webkitSpeechRecognition?: SpeechRecognitionCtor;
};

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w: SpeechWindow = window;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Spoken keywords per section, checked in order. */
const COMMANDS: { href: string; words: string[] }[] = [
  { href: '#about', words: ['about', 'who are you', 'bio'] },
  { href: '#experience', words: ['experience', 'career', 'history', 'timeline'] },
  { href: '#projects', words: ['projects', 'project', 'portfolio', 'work'] },
  { href: '#skills', words: ['skills', 'skill', 'tech', 'stack', 'tools'] },
  { href: '#testimonials', words: ['recommendations', 'recommendation', 'testimonials', 'reviews', 'colleagues'] },
  { href: '#contact', words: ['contact', 'hire', 'email', 'reach'] },
  { href: '#hero', words: ['top', 'home', 'start', 'beginning'] },
];

/** Maps a spoken phrase to a section hash, or null when nothing matches. */
export function matchSection(phrase: string): string | null {
  const text = phrase.toLowerCase();
  for (const { href, words } of COMMANDS) {
    if (words.some((word) => new RegExp(`\\b${word}\\b`).test(text))) return href;
  }
  return null;
}

interface UseVoiceNavOptions {
  /** Called with the section hash (e.g. "#about") when a phrase matches. */
  onMatch: (href: string) => void;
  /** Called with the final transcript when nothing matched (or recognition failed, with the error code). */
  onMiss: (heard: string, error?: string) => void;
}

/** Voice navigation over the Web Speech API. `supported` is false where the browser has no recognition API. */
export function useVoiceNav({ onMatch, onMiss }: UseVoiceNavOptions) {
  const [supported] = useState(() => getRecognitionCtor() !== null);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const handlers = useRef({ onMatch, onMiss });
  handlers.current = { onMatch, onMiss };

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const toggle = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    let handled = false;
    recognition.onresult = (event) => {
      let heard = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        heard += ` ${event.results[i][0]?.transcript ?? ''}`;
      }
      heard = heard.trim();
      if (!heard) return;
      handled = true;
      const href = matchSection(heard);
      if (href) handlers.current.onMatch(href);
      else handlers.current.onMiss(heard);
    };
    recognition.onerror = (event) => {
      handled = true;
      if (event.error !== 'no-speech' && event.error !== 'aborted') handlers.current.onMiss('', event.error);
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
      if (!handled) handlers.current.onMiss('');
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      setListening(false);
    }
  }, []);

  return { supported, listening, toggle };
}
