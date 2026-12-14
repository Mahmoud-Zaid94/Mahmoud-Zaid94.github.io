import { useEffect, useState } from 'react';

/**
 * Which section you're reading, so the nav can mark it.
 *
 * The current section is the last one whose top has passed a line 40% down the
 * screen; at the very bottom of the page it's the last section, which may be too
 * short to ever reach that line. Worked out from positions on each scroll (at
 * most once per frame), so a fast jump can't leave a stale answer behind.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && current !== null) current = sections.at(-1)?.id ?? current;
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}
