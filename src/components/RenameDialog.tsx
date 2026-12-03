import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  defaultName: string;
  ext: string;
  confirmLabel: string;
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

/** Diálogo propio (no window.prompt) para ponerle nombre al archivo antes de exportarlo. */
export function RenameDialog({ defaultName, ext, confirmLabel, onConfirm, onCancel }: Props) {
  const [name, setName] = useState(defaultName);
  const ref = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onConfirm(name);
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onCancel}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rename-title"
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="rename-title">Nombre del archivo</h2>
        <label htmlFor="rename-input">Puedes cambiarlo antes de exportar</label>
        <div className="input-suffix">
          <input
            id="rename-input"
            ref={ref}
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <span>.{ext}</span>
        </div>
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn primary">
            {confirmLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
