'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { mapEmbed } from '@/site.config';
import { useDict } from '@/components/i18n/LocaleProvider';
import { ExpandMap } from '@/components/ui/expand-map';
import { MapPreview } from '@/components/ui/map-preview';

/**
 * Карта подгружается только по клику пользователя.
 *
 * Так страница не тянет стороннего скрипта при первой загрузке: это
 * заметно лучше и для скорости (LCP/INP), и для приватности посетителя.
 */
export function MapEmbed({ address, mapQuery }: { address: string; mapQuery: string }) {
  const text = useDict().sections.map;
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-3/2 overflow-hidden border border-line bg-cloud lg:aspect-4/3">
      {loaded ? (
        <ExpandMap
          src={mapEmbed(mapQuery)}
          title={text.title}
        />
      ) : (
        <>
          <MapPreview className="absolute inset-0 size-full" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[18px] p-6 text-center">
            {/* [ТРЕБУЕТСЯ УТОЧНЕНИЕ] точных координат для более точной метки */}
            <p className="max-w-[24ch] bg-white px-4 py-2.5 text-[clamp(15px,1.2vw,18px)] font-bold tracking-[-0.01em] shadow-[0_12px_32px_-12px_rgba(10,22,51,0.35)]">
              {address}
            </p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex h-[52px] cursor-pointer items-center gap-[10px] rounded-edge bg-navy px-6 text-[15px] font-bold text-white shadow-[0_12px_32px_-12px_rgba(10,22,51,0.55)] transition-colors duration-200 ease-brand hover:bg-blue"
            >
              <MapPin aria-hidden="true" strokeWidth={1.5} className="size-[18px]" />
              <span>{text.show}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
