import React, { useEffect } from 'react';
import '../styles/legal.css';

interface InfoBlock {
  h: string;
  p: string[];
}

interface InfoPageProps {
  page: 'products' | 'blogs';
  onHome: () => void;
}

const PAGES: Record<InfoPageProps['page'], { title: string; lede: string; blocks: InfoBlock[] }> = {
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
