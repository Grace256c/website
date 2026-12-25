import Link from 'next/link';
import { Icon } from './Icons';
import { asset } from './asset';
import { fieldStories } from './fieldStories';

export default function FieldStoryTeaser() {
  const story = fieldStories[0];

  return (
    <section
      className="container home-section field-story-teaser"
      aria-labelledby="field-story-title"
    >
      <div className="field-story-panel">
        <div className="field-story-copy">
          <span className="eyebrow">FORMULUS IN THE FIELD</span>

          <h2 id="field-story-title">
            Touch grass.{' '}
            <span className="serif-word">Capture what you find.</span>
          </h2>

          <p className="field-story-label">
            {story.category} · {story.classification}
          </p>

          <h3>{story.title}</h3>
          <p>{story.summary}</p>

          <Link className="button button-dark" href="/stories">
            Read the field story{' '}
            <Icon name="arrow" size="var(--icon-size-site-17)" />
          </Link>
        </div>

        <img
          className="field-story-art"
          src={asset('/brand/field.png')}
          alt=""
          loading="lazy"
        />
      </div>
    </section>
  );
}
