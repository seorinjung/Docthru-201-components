import { Button } from '@/shared/components/button/button';

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

/* =======================
   VARIANT
======================= */

export const SolidApprove = {
  args: {
    variant: 'solid',
    children: '승인하기',
    size: 'pcLarge',
  },
};

export const SolidApprove2 = {
  args: {
    variant: 'solid',
    children: '승인하기',
    size: 'pcMedium',
  },
};

export const SolidChallenge = {
  args: {
    variant: 'solid',
    children: '작업 도전하기',
    size: 'pcMobile',
  },
};

export const SolidRegister = {
  args: {
    variant: 'solid',
    children: '등록하기',
    size: 'mobile',
  },
};

//solid 회색버튼
export const SolidApproveInactive = {
  args: {
    variant: 'solidGray',
    children: '승인하기',
    size: 'pcLarge',
  },
};

export const SolidChallengeInactive = {
  args: {
    variant: 'solidGray',

    children: '작업 도전하기',
    size: 'pcMobile',
  },
};

export const SolidRegisterInactive = {
  args: {
    variant: 'solidGray',

    children: '등록하기',
    size: 'mobile',
  },
};
//Outline버튼
export const Outline1 = {
  args: {
    variant: 'outline',
    children: '임시저장',
    size: 'outlinePcTablet',
  },
};
export const Outline2 = {
  args: {
    variant: 'outline',
    children: '임시저장',
    size: 'outlineMobile',
  },
};
//FilledTonal

export const FilledTonalReject = {
  args: {
    variant: 'filledTonal',
    children: '거절하기',
    size: 'L',
  },
};

export const FilledTonalApplicationRejected1 = {
  args: {
    variant: 'filledTonal',
    children: '신청 거절',
    size: 'pcMediumTonal',
  },
};

export const FilledTonalApplicationRejected2 = {
  args: {
    variant: 'filledTonal',
    children: '신청 거절',
    size: 'mobile',
  },
};

export const FilledTonalAbandon = {
  args: {
    variant: 'filledTonal',
    children: '포기',

    size: 'pc',
  },
};
export const FilledTonalAbandon2 = {
  args: {
    variant: 'filledTonal',

    size: 'pcTablet',
  },
};
export const FilledTonalAbandon3 = {
  args: {
    variant: 'filledTonal',

    size: 'mobile',
  },
};
//Transparent
export const Transparent1 = {
  args: {
    variant: 'transparent',
    children: '링크 열기',
    size: 'transparentPc',
  },
};

export const Transparent2 = {
  args: {
    variant: 'transparent',
    children: '링크 열기',
    size: 'transparentMobile',
  },
};

export const Filled = {
  args: {
    variant: 'filled',
    children: '원문 보기',
    size: 'filledSize',
  },
};

/* =======================
   ICON
======================= */

export const OutlineIconContinue = {
  args: {
    variant: 'outlineIconContinue',
    icon: '→',
    iconPosition: 'right',
    children: '도전 계속하기',
    size: 'outlineIconSize',
  },
};
export const OutlineIconMyWork = {
  args: {
    variant: 'outlineIconMyWork',
    icon: '📝',
    iconPosition: 'right',
    children: '내 작업물 보기',
    size: 'outlineIconSize',
  },
};

export const SolidIconNew = {
  args: {
    variant: 'solid',
    icon: '＋',
    iconPosition: 'left',
    children: '신규 챌린지 신청',
  },
};

/* =======================
   SIZE
======================= */

export const MobileSize = {
  args: {
    variant: 'solid',
    size: 'mobile',
    children: '승인하기',
  },
};

/* =======================
   DISABLED
======================= */

export const Disabled = {
  args: {
    variant: 'solid',
    disabled: true,
    children: '승인하기',
  },
};
