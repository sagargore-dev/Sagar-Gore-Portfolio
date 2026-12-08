import { useEffect, useState } from 'react';
import { useReducedMotionPref } from './useReducedMotionPref';

export function useTypewriter(
  words: readonly string[],
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseMs = 1900,
): string {
  const reducedMotion = useReducedMotionPref();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(() => (words[0] ?? ''));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    if (reducedMotion) {
      setText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeout: number;

    if (!isDeleting && text === currentWord) {
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      const nextLength = isDeleting ? text.length - 1 : text.length + 1;
      timeout = window.setTimeout(
        () => setText(currentWord.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => window.clearTimeout(timeout);
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs, reducedMotion]);

  return text;
}
