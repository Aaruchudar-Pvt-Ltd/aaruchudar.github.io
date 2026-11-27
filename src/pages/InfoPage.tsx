import React, { useEffect } from 'react';

interface InfoBlock {
  h: string;
  p: string[];
}

interface InfoPageProps {
  page: 'about' | 'products' | 'blogs' | 'careers' | 'contact';
  onHome: () => void;
}

const PAGES: Record<InfoPageProps['page'], { title: string; lede: string; blocks: InfoBlock[] }> = {
  about: {
    title: 'About Aaruchudar',
    lede: 'Aaruchudar exists so human intelligence gets the same attention we give our tools.',
    blocks: [
      {
        h: 'Why it matters',
        p: [
          'Technology is evolving. The question is what happens to the human mind. Access to information does not, by itself, make a clearer thinker.',
          'Focus, memory, reason, and decision-making deserve the same care we give the tools around them.',
        ],
      },
      {
        h: 'The belief',
        p: [
          'Smarter humans first. Not just machines. Every person can learn, adapt, and evolve.',
          'Aaruchudar brings neuroscience, cognitive research, and technology together to understand that potential, and to support it across a lifetime.',
        ],
      },
      {
        h: 'The founder',
        p: [
          'Aashika Nethaji is Founder and CEO. The work began from a simple belief: the mind deserves the same investment as the technology changing how we live and work.',
        ],
      },
    ],
  },
  products: {
    title: 'Products',
    lede: 'Two ways into the work. Ri-Aura looks at the mind. Lumivex follows the path you choose.',
    blocks: [
      {
        h: 'Ri-Aura',
        p: [
          'Ri-Aura is a way to see how you think, remember, and decide, without reducing it to a single score.',
          'Assess the mind. Practice the work. Hold focus, memory, and decision in one view. Then see that picture again as life changes what you ask of it.',
        ],
      },
      {
        h: 'Lumivex',
        p: [
          'Lumivex is the path around the work: technology, research, learning, potential, and insight.',
          'You pick a path. It defines the work that follows.',
        ],
      },
      {
        h: 'Four principles',
        p: [
          'Understand, assess, develop, evolve. Each practice belongs to one of those four, and together they add up over time.',
        ],
      },
    ],
  },
  blogs: {
    title: 'Perspectives & Insights',
    lede: 'Notes on attention, memory, and the way a mind keeps changing.',
    blocks: [
      {
        h: 'Focus is a practice',
        p: [
          'Access to more information does not, by itself, make a clearer thinker. Focus is something a person can train, the same way any other ability is trained.',
        ],
      },
      {
        h: 'A score is not a mind',
        p: [
          'Human intelligence is how someone understands, remembers, and decides. A single number leaves most of that out.',
        ],
      },
      {
        h: 'Learning does not retire',
        p: [
          'From the first years of life through later life, the mind keeps adapting. Perspective and practice still matter after the formal years of school.',
        ],
      },
    ],
  },
  careers: {
    title: 'Careers',
    lede: 'Aaruchudar builds ways to understand and develop human intelligence.',
    blocks: [
      {
        h: 'The work',
        p: [
          'The studio brings neuroscience, cognitive research, and technology together. The products — including Ri-Aura and Lumivex — grow from that work.',
        ],
      },
      {
        h: 'Write to us',
        p: [
          'There is no open listing on this page. If you want to build with us, send a note to hi@aaruchudar.com and tell us what you do.',
        ],
      },
    ],
  },
  contact: {
    title: 'Meet Us',
    lede: 'Partnerships, product questions, and everything else start with a note.',
    blocks: [
      {
        h: 'Email',
        p: [
          'Write to hi@aaruchudar.com. A person reads it and replies.',
        ],
      },
      {
        h: 'What to send',
        p: [
          'Tell us who you are and what you want to explore — research, education, technology, or a conversation about the work.',
        ],
      },
    ],
  },
};

export const InfoPage: React.FC<InfoPageProps> = ({ page, onHome }) => {
  const content = PAGES[page];

  useEffect(() => {
    document.title = `${content.title} — Aaruchudar`;
    window.scrollTo(0, 0);
  }, [content.title]);

  return (
    <main className="legal-root _page_19jyt_5">
      <div className="_inner_19jyt_12">
        <button
          type="button"
          onClick={onHome}
          className="_back_19jyt_17"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ← Aaruchudar
        </button>

        <h1 className="_title_19jyt_29">{content.title}</h1>
        <p className="_updated_19jyt_39">{content.lede}</p>

        {content.blocks.map((block) => (
          <section className="_block_19jyt_45" key={block.h}>
            <h2 className="_h2_19jyt_46">{block.h}</h2>
            {block.p.map((para) => (
              <p className="_p_19jyt_5" key={para}>
                {para}
              </p>
            ))}
          </section>
        ))}

        <p className="_p_19jyt_5" style={{ marginTop: '48px' }}>
          <a className="_link_19jyt_67" href="mailto:hi@aaruchudar.com">
            hi@aaruchudar.com
          </a>
        </p>
      </div>
    </main>
  );
};
