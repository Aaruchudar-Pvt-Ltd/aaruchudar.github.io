import React, { useEffect } from 'react';

interface LegalBlock {
  h: string;
  p?: string[];
  list?: string[];
}

const PRIVACY_BLOCKS: LegalBlock[] = [
  {
    h: 'The short version',
    p: [
      'Grail is not released yet. The only thing this site does is take an email address for the waitlist, and count how people move through the page so we know which parts work. We do not sell anything to anyone, and we do not run ads.',
    ],
  },
  {
    h: 'What we collect',
    list: [
      'Your email address, if you type it into the waitlist form. Nothing else is asked for, and there is no account to create.',
      'Usage analytics: which pages are opened, how far down the page you scroll, and whether buttons like "Join Waitlist" were clicked. This is measured with PostHog.',
      'Standard technical data that any website receives, such as your approximate region, browser and device type. We do not store your full IP address ourselves.',
    ],
    p: [
      'We do not collect your name, your location beyond a rough region, your contacts, or anything from other apps. There is no session recording — we cannot watch a replay of your visit.',
    ],
  },
  {
    h: 'Why we collect it',
    list: [
      'To email you when Grail opens up. That is the entire point of the waitlist.',
      'To understand which parts of the page people read and where they stop, so we can make it better before launch.',
    ],
    p: [
      'If you are in the UK or EU, our lawful basis is your consent for the waitlist email, and our legitimate interest in understanding how our own site is used for the analytics.',
    ],
  },
  {
    h: 'Who else touches it',
    list: [
      'Supabase — stores the waitlist email.',
      'PostHog — processes the usage analytics.',
      'Vercel — serves this website.',
    ],
    p: [
      'These providers process data on our behalf. We do not sell, rent or trade your email address, and we do not share it with advertisers.',
    ],
  },
  {
    h: 'Cookies and local storage',
    p: [
      'We do not use advertising or tracking cookies. PostHog stores an anonymous identifier so a returning visitor is not counted twice. We also store a single timestamp in your browser to stop the waitlist form being submitted repeatedly. If your browser sends a "Do Not Track" signal, we turn analytics off for you.',
    ],
  },
  {
    h: 'How long we keep it',
    p: [
      'Waitlist emails are kept until Grail launches and we have invited you, or until you ask us to delete yours — whichever comes first. Analytics data is retained by PostHog under their standard retention.',
    ],
  },
  {
    h: 'Your rights',
    p: [
      'You can ask us for a copy of what we hold about you, ask us to correct it, or ask us to delete it. The simplest request — "take me off the list" — we will action and confirm. Email grail@denormalized.co and a human will reply.',
      'If you are in the UK or EU you also have the right to complain to your data protection regulator.',
    ],
  },
  {
    h: 'Children',
    p: [
      'Grail is not intended for children under 13, and we do not knowingly collect their data. If you believe a child has given us their email, tell us and we will remove it.',
    ],
  },
  {
    h: 'Changes',
    p: [
      'Grail is being built, so this will change as the product does — particularly once there are accounts and subscriptions. The date at the top always tells you when it last changed.',
    ],
  },
];

const TERMS_BLOCKS: LegalBlock[] = [
  {
    h: 'What this covers',
    p: [
      'These terms cover this website and the Grail waitlist. They do not cover the Grail app itself, which is not released. When it is, it will have its own terms that you will be asked to agree to before using it.',
    ],
  },
  {
    h: 'The waitlist',
    p: [
      'Joining the waitlist means we will email you when Grail opens up. It is not a purchase, not a subscription, and not a promise of access. We may invite people in stages, and we may not be able to invite everyone.',
      'You can leave at any time by emailing grail@denormalized.co.',
    ],
  },
  {
    h: 'What we ask of you',
    list: [
      'Use an email address you are entitled to use.',
      'Do not try to break, overload, or probe the site for weaknesses.',
      'Do not scrape it or use automated tools to submit the form.',
    ],
  },
  {
    h: 'No promises about the product',
    p: [
      'Everything described on this site is what we intend to build. Features, pricing and timing can all change before launch, and some of it may not ship at all. Nothing here is a contractual commitment.',
      'Specifically: the graduation mechanic, the stat thresholds and the subscription behaviour described on this page are design intentions, not guarantees.',
    ],
  },
  {
    h: 'The site itself',
    p: [
      'This site is provided as it is. We do not promise it will always be available or free of faults. To the extent the law allows, Denormalized is not liable for any loss arising from your use of it. Nothing in these terms limits liability that cannot legally be limited.',
    ],
  },
  {
    h: 'Our stuff',
    p: [
      'The Grail name, logo, artwork, figures and written content on this site belong to Denormalized. Please do not reuse them without asking.',
    ],
  },
  {
    h: 'Changes and contact',
    p: [
      'We may update these terms as the product develops. The date at the top tells you when they last changed. Questions go to grail@denormalized.co.',
    ],
  },
];

interface LegalPageProps {
  page: 'privacy' | 'terms';
  onBack: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page, onBack }) => {
  const isPrivacy = page === 'privacy';
  const title = isPrivacy ? 'Privacy' : 'Terms';
  const blocks = isPrivacy ? PRIVACY_BLOCKS : TERMS_BLOCKS;

  useEffect(() => {
    document.title = `${title} — Grail`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main className="legal-root _page_19jyt_5">
      <div className="_inner_19jyt_12">
        <button
          onClick={onBack}
          className="_back_19jyt_17"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ← Grail
        </button>

        <h1 className="_title_19jyt_29">{title}</h1>
        <p className="_updated_19jyt_39">Last updated 8 August 2026</p>

        {blocks.map((block) => (
          <section className="_block_19jyt_45" key={block.h}>
            <h2 className="_h2_19jyt_46">{block.h}</h2>
            {block.list && (
              <ul className="_list_19jyt_58">
                {block.list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
            {block.p?.map((para, idx) => (
              <p className="_p_19jyt_5" key={idx}>
                {para}
              </p>
            ))}
          </section>
        ))}

        <p className="_p_19jyt_5" style={{ marginTop: '48px', color: '#8f8f8f' }}>
          Denormalized ·{' '}
          <a className="_link_19jyt_67" href="mailto:grail@denormalized.co">
            grail@denormalized.co
          </a>
        </p>
      </div>
    </main>
  );
};
