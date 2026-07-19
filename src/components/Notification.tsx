import { useEffect } from "react";

import "./Notification.scss";

export type NotificationType =
  | "success"
  | "error"
  | "warning"
  | "info";

interface NotificationProps {
  message: string;
  type: NotificationType;
  onClose: () => void;
  linkText?: string;
  onLinkClick?: () => void;
  duration?: number;
}

const Notification = ({
  message,
  type,
  onClose,
  linkText,
  onLinkClick,
  duration = 4000,
}: NotificationProps) => {
  useEffect(() => {
    if (duration <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      onClose();
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [duration, onClose]);

  return (
    <div
      className={`notification notification--${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <div className="notification__content">
        <span>{message}</span>

        {linkText && onLinkClick && (
          <button
            type="button"
            className="notification__link"
            onClick={onLinkClick}
          >
            {linkText}
          </button>
        )}
      </div>

      <button
        type="button"
        className="notification__close"
        onClick={onClose}
        aria-label="Bildirimi kapat"
      >
        ×
      </button>
    </div>
  );
};

export default Notification;