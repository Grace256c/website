import type { Metadata } from 'next';
import { createSocialMetadata } from '../../src/socialMetadata';
import ContactMail from '../../src/ContactMail';
import LinkList from '../../src/LinkList';
import PageIntro from '../../src/PageIntro';
import {
  FORUM,
  GITHUB_ISSUES,
  GITHUB_WEBSITE_ISSUES,
  docs,
} from '../../src/site';

const description =
  'Ask questions on the ODE community forum, report bugs on GitHub, or write to us for a general inquiry or a private security report.';

export const metadata: Metadata = {
  title: 'Contact',
  description,
  ...createSocialMetadata('Contact · ODE', description),
};

const channels = [
  {
    label: 'QUESTIONS & IDEAS',
    title: 'Community forum',
    description:
      'Ask how something works or how to set it up, share how you use ODE, or float an idea.',
    href: FORUM,
    cta: 'Ask on the forum',
  },
  {
    label: 'APPLICATION BUGS & CHANGES',
    title: 'Application and server issues',
    description:
      'Report problems with ODE tools, such as a Formulus crash or a Synkronus sync error. Search existing reports before opening an issue.',
    href: GITHUB_ISSUES,
    cta: 'Report an application or server issue',
  },
  {
    label: 'WEBSITE BUGS & CHANGES',
    title: 'Website issues',
    description:
      'Report problems with opendataensemble.org, such as a broken page or incorrect link. Search existing reports before opening an issue.',
    href: GITHUB_WEBSITE_ISSUES,
    cta: 'Report a website issue',
  },
  {
    label: 'SELF-SERVE',
    title: 'Getting help',
    description:
      'Docs, GitHub, and email in one place, plus what to include when you report a problem.',
    href: docs.gettingHelp,
    cta: 'Help resources',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="CONTACT"
        title={
          <>
            How to
            <br />
            <span className="serif-word">reach us.</span>
          </>
        }
        image="/brand/bird.png"
      >
        <p className="page-lead">
          Questions belong on the forum. Report website and application bugs in
          their respective GitHub repositories. Write to us below for a general
          inquiry or a private security report.
        </p>
        <p className="page-text">
          Search existing issues before opening a new one.
        </p>
      </PageIntro>

      <section
        className="container page-section page-section-flush"
        aria-label="Ways to get in touch"
      >
        <LinkList items={channels} />
      </section>
      <ContactMail />
    </>
  );
}
