import { SCREENSHOTS } from '../data/screenshots';

export default function ScreenshotGallery() {
  return (
    <section className="ha-section" id="screens">
      <div className="ha-wrap">
        <h2 className="ha-h2">See it in action</h2>
        <p className="ha-lede ha-shots-lede">
          Real screens from the Android app. Card numbers and names are blurred.
        </p>
      </div>
      <div
        className="ha-shots"
        role="region"
        aria-label="App screenshots, scroll sideways to see more"
        tabIndex={0}
      >
        {SCREENSHOTS.map((s) => (
          <figure className="ha-shot" key={s.file}>
            <img
              src={`/screenshots/${s.file}`}
              alt={s.alt}
              width={s.width}
              height={s.height}
              loading="lazy"
              decoding="async"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
