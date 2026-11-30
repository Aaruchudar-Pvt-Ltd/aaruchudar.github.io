import React, { useEffect } from 'react';
import '../styles/legal.css';

interface LegalBlock {
  h: string;
  p?: string[];
  list?: string[];
}

const PRIVACY_BLOCKS: LegalBlock[] = [
  {
    h: 'The short version',
    p: [
      'This website introduces Aaruchudar. If you email us, we use that message to reply. We do not sell personal information, and we do not run ads.',
    ],
  },
  {
    h: 'What we collect',
    list: [
      'The contents of emails you send to hi@aaruchudar.com, including your address and anything you choose to write.',
      'Standard technical data a web server receives, such as browser type and approximate region.',
    ],
    p: [
      'We do not ask you to create an account on this site.',
    ],
  },
  {
    h: 'Why we collect it',
    p: [
      'To answer partnership, product, and general enquiries. If you are in the UK or EU, our lawful basis is your request that we correspond with you, and our legitimate interest in operating this website.',
    ],
  },
  {
    h: 'How long we keep it',
    p: [
      'We keep correspondence for as long as needed to respond and maintain a record of the relationship, then delete it when it is no longer required.',
    ],
  },
  {
    h: 'Your rights',
    p: [
      'You can ask for a copy of what we hold, ask us to correct it, or ask us to delete it. Email hi@aaruchudar.com and a person will reply.',
      'If you are in the UK or EU you can also complain to your data protection regulator.',
    ],
  },
  {
    h: 'Children',
    p: [
      'This website is not directed at children under 13, and we do not knowingly collect their information.',
    ],
  },
];

const TERMS_BLOCKS: LegalBlock[] = [
  {
    h: 'What this covers',
    p: [
      'These terms cover your use of the Aaruchudar website. Product experiences such as Ri-Aura and Lumivex may have their own terms when you use them.',
    ],
  },
  {
    h: 'The website',
    p: [
      'The site describes our work in human intelligence. Descriptions of products and partnerships are invitations to learn more. They are not a promise that every feature is available today.',
    ],
  },
  {
    h: 'What we ask of you',
    list: [
      'Do not misuse the site, attempt to break it, or scrape it with automated tools.',
      'Use an email address you are entitled to use if you contact us.',
    ],
  },
  {
    h: 'Our material',
    p: [
      'The Aaruchudar name, writing, and original visuals on this site belong to Aaruchudar. Please ask before reusing them.',
    ],
  },
  {
    h: 'Liability',
    p: [
      'The site is provided as it is. To the extent the law allows, we are not liable for loss arising from your use of it. Nothing here limits liability that cannot legally be limited.',
    ],
  },
  {
    h: 'Contact',
    p: [
      'Questions about these terms go to hi@aaruchudar.com.',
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
    document.title = `${title} — Aaruchudar`;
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
          ← Aaruchudar
        </button>

        <h1 className="_title_19jyt_29">{title}</h1>
        <p className="_updated_19jyt_39">Last updated 27 November 2026</p>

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
          Aaruchudar ·{' '}
          <a className="_link_19jyt_67" href="mailto:hi@aaruchudar.com">
            hi@aaruchudar.com
          </a>
        </p>
      </div>
    </main>
  );
};
