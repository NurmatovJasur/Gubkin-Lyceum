import { parallaxGallery } from '@/data/gallery';
import { getSiteContent } from '@/lib/cms';
import { resolveImages } from '@/lib/images';
import { getDict } from '@/lib/i18n/server';
import { ParallaxSection } from '@/components/ui/ParallaxSection';

/**
 * Три полноэкранных кадра с фиксированным фоном между секциями.
 *
 * Фото стоят на месте, секции прокручиваются поверх — при скролле один
 * снимок «сменяет» другой. Пути к файлам разрешаются на сервере.
 */
export async function ParallaxGallery() {
  const [images, { lifeFrames }, dict] = await Promise.all([
    resolveImages(parallaxGallery),
    getSiteContent(),
    getDict()
  ]);

  return (
    <div aria-label={dict.sections.parallax} role="region" className="mt-[var(--spacing-section)]">
      {images.map((image, index) => (
        <ParallaxSection
          key={image.file}
          image={image}
          overlay={lifeFrames[index]?.overlay}
          eager={index === 0}
        >
          <p>{lifeFrames[index]?.text}</p>
        </ParallaxSection>
      ))}
    </div>
  );
}
