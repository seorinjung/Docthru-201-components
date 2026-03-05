import { style } from '@vanilla-extract/css';

/* =======================
   OVERLAY
======================= */
export const overlay = style({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  background: 'rgba(0, 0, 0, 0.3)',
});

/* =======================
   CONTAINER
======================= */
export const container = style({
  width: '327px',
  height: '220px',

  background: '#FFFFFF',
  borderRadius: '8px',
  border: '2px solid #262626',

  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '40px',
});

/* =======================
   MESSAGE
======================= */
export const message = style({
  color: '#262626',
  fontSize: '18px',
  fontFamily: 'Pretendard',
  fontWeight: 500,
  textAlign: 'center',
});
