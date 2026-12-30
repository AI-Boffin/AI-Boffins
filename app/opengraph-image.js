import { ImageResponse } from 'next/og';

export const alt = 'AI Boffins — Practical AI Consultancy, Automation & Training for UK SMEs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#04151e',
          color: '#ffffff',
          padding: '64px',
          border: '6px solid #ff8449',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 44, fontWeight: 800 }}>
            <span style={{ color: '#2be39b' }}>A</span>
            <span style={{ color: '#ff8449', marginRight: 10 }}>I</span>
            <span>boffins</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 18,
              color: '#2be39b',
              border: '1px solid #2be39b',
              padding: '8px 16px',
              letterSpacing: 2,
            }}
          >
            BY IT BOFFINS LTD · MILTON KEYNES
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            <span>Practical AI &amp; workflows</span>
            <span style={{ display: 'flex' }}>
              <span>built for UK SMEs</span>
              <span style={{ color: '#ff8449' }}>.</span>
            </span>
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#c8dce5', maxWidth: 960, lineHeight: 1.35 }}>
            Human-reviewed automations, MCP connectors &amp; hands-on ChatGPT &amp; Copilot crash courses.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: 24,
            fontSize: 20,
            color: '#c8dce5',
          }}
        >
          <span>Cyber Essentials Certified · UK GDPR-Aware · Fixed Quotes</span>
          <span style={{ color: '#ff8449', fontWeight: 700 }}>aiboffins.co.uk</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
