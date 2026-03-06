import { style } from '@vanilla-extract/css';

/* =======================
   BASE
======================= */
export const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',

  boxSizing: 'border-box',
  whiteSpace: 'nowrap',

  border: 0,
  cursor: 'pointer',

  fontFamily: 'Pretendard',
});

/* =======================
   SIZE 
   
======================= */

export const pcLarge = style({
  width: '153px',
  height: '48px',
  borderRadius: '12px',
  paddingTop: '14.5px',
  paddingBottom: '14.5px',
  paddingLeft: '48.5px',
  paddingRight: '48.5px',
  fontSize: '16px',
});

export const pcMediumTonal = style({
  height: '40px',
  borderRadius: '10px',
  paddingTop: '11px',
  paddingBottom: '11px',
  paddingLeft: '12px',
  paddingRight: '12px',
  fontSize: '16px',
});

export const pcMedium = style({
  width: '120px',
  height: '40px',
  borderRadius: '12px',
  paddingTop: '10.5px',
  paddingBottom: '10.5px',
  paddingLeft: '31.5px',
  paddingRight: '32.5px',
  fontSize: '16px',
});

export const pcMobile = style({
  width: '120px',
  height: '40px',
  borderRadius: '12px',
  paddingTop: '7px',
  paddingBottom: '7px',
  paddingLeft: '21.5px',
  paddingRight: '22.5px',
  fontSize: '14px',
  lineHeight: '26px',
});

export const mobile = style({
  width: '90px',
  height: '32px',
  borderRadius: '10px',
  paddingTop: '2px',
  paddingBottom: '3px',
  paddingLeft: '16px',
  paddingRight: '16px',
  fontSize: '14px',
  letterSpacing: '0.28px',
  gap: '4px',
});

export const L = style({
  width: '153px',
  height: '48px',
  borderRadius: '12px',
  paddingTop: '11px',
  paddingBottom: '11px',
  paddingLeft: '48.5px',
  paddingRight: '48.5px',
  fontSize: '16px',
  lineHeight: '26px',
  gap: '8px',
});

export const pc = style({
  height: '40px',
  borderRadius: '12px',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  fontSize: '16px',
  gap: '10px',
});

export const pcTablet = style({
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  padding: '8px',
  gap: '8px',
});

export const transparentPc = style({
  width: '110px',
  height: '32px',
  borderRadius: '12px',
});
export const transparentMobile = style({
  width: '96px',
  height: '32px',
  borderRadius: '10px',
});

export const outlinePcTablet = style({
  width: '90px',
  height: '40px',
  borderRadius: '12px',
  paddingTop: '2px',
  paddingBottom: '3px',
  paddingLeft: '16px',
  paddingRight: '16px',
  fontSize: '16px',
  gap: '4px',
});

export const outlineMobile = style({
  width: '80px',
  height: '32px',
  borderRadius: '10px',
  paddingTop: '2px',
  paddingBottom: '3px',
  paddingLeft: '16px',
  paddingRight: '16px',
  fontSize: '14px',
  gap: '4px',
});

export const filledSize = style({
  width: '126px',
  height: '40px',
  borderRadius: '12px',

  paddingTop: '7px',
  paddingBottom: '7px',
  paddingLeft: '36.5px',
  paddingRight: '37.5px',

  gap: '8px',

  fontSize: '14px',
  fontWeight: 700,
  lineHeight: '26px',
});

export const outlineIconSize = style({
  width: '132px',
  height: '33px',
  borderRadius: '30.5px',
  fontSize: '14',
});

/* =======================
   VARIANT
======================= */

export const solid = style({
  backgroundColor: '#262626',
  color: '#FFFFFF',
});

export const solidGray = style({
  backgroundColor: '#E5E5E5',
  color: '#737373',
});

export const outline = style({
  backgroundColor: '#FFFFFF',
  color: '#262626',
  border: '1px solid #262626',
});

export const filledTonal = style({
  backgroundColor: '#FFE7E7',
  color: '#F24744',
});

export const transparent = style({
  backgroundColor: '#F6F8FA80',
  color: '#404040',
});

export const filled = style({
  backgroundColor: '#FFC117',
  color: '#262626',
  border: '2px solid #262626',
});

export const outlineIconContinue = style({
  backgroundColor: '#FFFFFF',
  color: '#262626',
  border: '1px solid #262626',
});

export const outlineIconMyWork = style({
  backgroundColor: '#FFFFFF',
  color: '#262626',
});

// /* =======================
//    ICON
// ======================= */
// export const icon = style({
//   display: 'inline-flex',
//   alignItems: 'center',
//   justifyContent: 'center',
// });

// /* =======================
//    DISABLED (기능적 disabled일 때만)
// ======================= */
// export const disabled = style({
//   opacity: 0.5,
//   cursor: 'not-allowed',
// });

// 이미지 넣는 것 해결 못함
//css 다시 확인하기
