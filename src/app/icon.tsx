import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, rgba(0,229,255,0.2) 0%, rgba(11,17,27,1) 100%)',
          border: '1px solid rgba(0,229,255,0.4)',
          borderRadius: '8px',
          color: 'white',
          fontSize: '16px',
          fontWeight: 700,
          fontFamily: 'sans-serif',
          letterSpacing: '-1px'
        }}
      >
        KS
      </div>
    ),
    { ...size }
  );
}
