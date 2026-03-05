import { Popup } from '@/shared/components/popup/popup';

export default {
  title: 'Components/Popup',
  component: Popup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

/* =======================
   BASIC
======================= */

export const Default = {
  args: {
    message: '가입이 완료되었습니다!',
    buttonText: '확인',
  },
};

/* =======================
   VARIANT
======================= */

export const SignupComplete = {
  args: {
    message: '가입이 완료되었습니다!',
    buttonText: '확인',
  },
};

export const ChallengeComplete = {
  args: {
    message: '챌린지 신청이 완료되었습니다!',
    buttonText: '확인',
  },
};

export const DeleteComplete = {
  args: {
    message: '삭제가 완료되었습니다.',
    buttonText: '확인',
  },
};
