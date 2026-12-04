import { useEffect, useId, useRef, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import Button from '@/components/common/Button';
import styles from './Modal.module.css';

export default function Modal({
  storageKey,
  title,
  children,
  actionLabel,
  actionHref,
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (sessionStorage.getItem(storageKey)) return;
    setOpen(true);
  }, [storageKey]);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const dismiss = () => {
    sessionStorage.setItem(storageKey, '1');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={dismiss} role="presentation">
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Close notice">
          <FaTimes />
        </button>
        <h3 id={titleId} className={styles.title}>
          {title}
        </h3>
        <div className={styles.body}>{children}</div>
        <div className={styles.actions}>
          <Button variant="outline" href={actionHref} target="_blank" rel="noopener noreferrer">
            {actionLabel}
          </Button>
          <Button variant="primary" onClick={dismiss}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
