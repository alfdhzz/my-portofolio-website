import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 13,
          background: 'linear-gradient(135deg, #3E3E3E 0%, #121212 100%)',
          border: '1px solid #696969',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#E3E3E3',
          borderRadius: '8px',
          fontWeight: 900,
          fontFamily: 'sans-serif',
        }}
      >
        AFY
      </div>
    ),
    {
      ...size,
    }
  )
}
