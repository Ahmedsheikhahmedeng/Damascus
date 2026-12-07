'use client';
import { useEffect } from 'react';

export function NotFoundTitle({ title }: { title: string }) {
  useEffect(() => {
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const head = document.head;
    const obs = new MutationObserver(apply);
    obs.observe(head, { childList: true, subtree: true, characterData: true });
    return () => obs.disconnect();
  }, [title]);
  return null;
}
