import { useRef } from 'react';
import { DETAILS } from './details.js';

// "View in detail" for one experience: a button that opens the long story in a dialog.
export default function Detail({ job }) {
  const dialog = useRef(null);
  const text = (DETAILS[job.at] || '').trim();
  // While developing, every row gets the button so you can see where your text will go.
  if (!text && !import.meta.env.DEV) return null;
  const paragraphs = text ? text.split(/\n\s*\n/) : ['Nothing written yet. Add your text in src/details.js.'];

  return (
    <>
      <button type="button" className="detail-open" onClick={() => dialog.current.showModal()}>View in detail</button>
      <dialog ref={dialog} className="detail" aria-label={`${job.role}, ${job.at}`}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div>
          <button type="button" className="detail-close" aria-label="Close" onClick={() => dialog.current.close()}>✕</button>
          <h3>{job.role}</h3>
          <p className="detail-at">{job.at} / {job.when}</p>
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </dialog>
    </>
  );
}
