import { Button } from '@/shared/components/button/button';
import * as styles from './popup.css';

export function Popup({
  message = '가입이 완료되었습니다!',
  buttonText = '확인',
  onConfirm,
}) {
  return (
    <div className="popupOverlay">
      <div className="popupContainer">
        <p className="popupMessage">{message}</p>

        <Button variant="solid" size="mobile" onClick={onConfirm}>
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
