import type { Metadata } from 'next';
import { Icon } from '../../src/Icons';
import PageIntro from '../../src/PageIntro';
import { fieldStories } from '../../src/fieldStories';
import { DOCS } from '../../src/site';
import { createSocialMetadata } from '../../src/socialMetadata';

const title = 'Field stories';

const description =
  'An illustrative conservation story showing how Formulus and Synkronus support offline field data collection.';

export const metadata: Metadata = {
  title,
  description,
  ...createSocialMetadata(title, description),
};

export default function StoriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="FORMULUS IN THE FIELD"
        title={
          <>
            Field <span className="serif-word">stories.</span>
          </>
        }
        image="/brand/field.png"
      >
        <p className="page-lead">
          Out there is where it starts. Explore how the ODE tools can support
          fieldwork in places that are not always connected.
        </p>
      </PageIntro>

      <section
        className="container section-space page-section"
        aria-label="Fieldwork stories"
      >
        {fieldStories.map((story) => (
          <article
            className="field-story-article"
            key={story.id}
            aria-labelledby={story.id}
          >
            <p className="eyebrow">
              {story.category} · {story.classification}
            </p>

            <h2 id={story.id}>{story.title}</h2>

            <p>{story.summary}</p>

            <p className="field-story-disclosure">
              This is an illustrative workflow, not a report from an actual
              deployment.
            </p>

            {story.sections.map((section) => (
              <section className="field-story-step" key={section.heading}>
                <h3>{section.heading}</h3>
                <p>{section.text}</p>
              </section>
            ))}

            <div className="field-story-resources">
              <h3>Try this workflow</h3>

              <a
                className="inline-link"
                href={`${DOCS}/using/working-offline`}
                target="_blank"
                rel="noreferrer"
              >
                Read the Working Offline guide{' '}
                <Icon name="diagonal" size="var(--icon-size-site-17)" />
              </a>

              <a
                className="inline-link"
                href={`${DOCS}/guides/form-design`}
                target="_blank"
                rel="noreferrer"
              >
                Read the Form Design guide{' '}
                <Icon name="diagonal" size="var(--icon-size-site-17)" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
