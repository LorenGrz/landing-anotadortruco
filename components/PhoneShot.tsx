import Image from 'next/image';
import { BASE } from '@/lib/base';

type Props = {
  /** file name in public/capturas */
  file: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** the hero's picture: the motion layer settles it once on load */
  enterMedia?: boolean;
};

/** A real 390x844 screenshot of the game, in a plain phone frame. */
export function PhoneShot({ file, alt, className = '', priority = false, enterMedia = false }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-[2.25rem] border-[6px] border-mesa bg-fondo shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)] ${className}`}
      data-enter-media={enterMedia ? '' : undefined}
    >
      <Image
        src={`${BASE}/capturas/${file}`}
        alt={alt}
        width={600}
        height={1298}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
