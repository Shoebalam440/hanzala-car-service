import { useState } from 'react';

type Props = {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
};

/** Loads /images/<name>.webp. If the file is missing, shows a dark cinematic
 *  fallback panel (with the brand emblem as a faint watermark) instead of a broken image. */
export default function Photo({ name, alt, className = '', eager = false }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden bg-gradient-to-br from-[#26282c] via-[#1A1C1F] to-[#111214] ${className}`}
      >
        <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(circle at 70% 20%, rgba(184,149,80,0.14), transparent 55%)' }} />
        <img src="/logo/hanzala-emblem-sm.png" alt="" aria-hidden className="absolute left-1/2 top-1/2 h-1/3 max-h-40 -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" />
      </div>
    );
  }

  return (
    <img
      src={`/images/${name}.webp`}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
