import type { ReactNode } from "react";
import { useEffect } from "react";

let openModalCount = 0;
let previousBodyOverflow = "";

interface ModalProps {
  open: boolean;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
}

export default function Modal({
  open,
  title,
  children,
  footer,
  onClose,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    if (openModalCount++ === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (--openModalCount === 0) document.body.style.overflow = previousBodyOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
    >
      <div
        className="modal"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        {title && (
          <div className="modal-header">
            {title && <h2>{title}</h2>}

            <button
              type="button"
              className="modal-close"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        )}

        <div className="modal-content">
          {children}
        </div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
