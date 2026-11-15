import { ImageResponse } from 'next/og';
import { getPortfolioContent, isLanguage } from '@/data/portfolio';
import { homePositioning } from '@/data/home-positioning';

export const alt = 'Catriel Bartezaghi | Software Engineer · Dairy ERP · AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const data = getPortfolioContent(isLanguage(lang) ? lang : 'en');
  const copy = homePositioning[isLanguage(lang) ? lang : 'en'];

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px', background: '#080808', color: '#ededed' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: 30, fontWeight: 700 }}>
        <div style={{ display: 'flex', width: 58, height: 58, alignItems: 'center', justifyContent: 'center', border: '1px solid #ededed', borderRadius: 14, color: '#ededed' }}>CB</div>
        {data.hero.name}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ fontSize: 24, letterSpacing: 2, textTransform: 'uppercase', color: '#e2b77e' }}>{data.hero.eyebrow}</div>
        <div style={{ maxWidth: 980, fontSize: 68, lineHeight: 1.05, fontWeight: 750, letterSpacing: -2 }}>{copy.headline.join(' ')}</div>
        <div style={{ fontSize: 26, color: '#b3b3b3' }}>{data.hero.proofPoints.join('  ·  ')}</div>
      </div>
    </div>,
    size,
  );
}
