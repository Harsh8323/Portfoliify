import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { setSelectedTemplate, setStep } from '../store/uiSlice';
const editions = [
  ['minimalLuxe', 'Minimal Luxe', 'Serif headlines and fine gold rules'],
  ['instrumentMinimal', 'Instrument Minimal', 'A developer journal in dark ink'],
  ['sidefolio', 'Sidefolio', 'A project index with sidebar navigation'],
  ['neoBrutal', 'Neo Brutalist', 'Heavy outlines and high-contrast color'],
];

const steps = [
  ['Start with your PDF', 'Drop your resume into the builder. Its text is read locally in your browser, so your document stays on your device.'],
  ['Edit and choose a layout', 'Review your profile, projects, and experience. Pick one of four layouts, then check it at desktop, tablet, and phone widths.'],
  ['Take the source with you', 'Download a ZIP containing your React and Tailwind project. Unzip it, install the dependencies, and run it locally or deploy it to your own host.'],
];

export default function LandingPage() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(0);
  const [edition, setEdition] = useState(0);
  const [templateId, name, description] = editions[edition];
  const useEdition = () => {
    dispatch(setSelectedTemplate(templateId));
    dispatch(setStep('upload'));
    window.scrollTo(0, 0);
  };
  const start = () => dispatch(setStep('upload'));
  return (
    <div className="press-page">
      <section className="studio-hero">
        <div className="studio-intro">
          <h1>Paper to<br /><em>portfolio.</em></h1>
          <p>Give your resume a life on the web. Turn a PDF into a personal site with source code you own.</p>
          <button className="press-button" onClick={start}>Build my portfolio <ArrowRight size={18} /></button>
        </div>
      </section>
      <section id="sample-portfolio" className="press-gallery">
        <div className="specimen-index">
          <h2>Template <em>specimens</em></h2>
          <p>One sample resume, printed four ways.</p>
          <div className="edition-list" aria-label="Portfolio layouts">
            {editions.map(([id, title], i) => (
              <button key={id} aria-pressed={edition === i} onClick={() => setEdition(i)}>
                <small>0{i + 1}</small>{title}<ArrowRight size={16} />
              </button>
            ))}
          </div>
        </div>
        <figure className="specimen-sheet">
          <div className="sheet-imprint"><span>Portfoliify / Specimen book</span><span>0{edition + 1} of 04</span></div>
          <div className="specimen-preview">
            <img src={'/proof-' + templateId + '.webp'} width="1100" height="1050" alt={name + ' portfolio preview for Alex Morgan'} />
          </div>
          <figcaption>
            <div><strong>{name}</strong><p>{description}</p></div>
            <button onClick={useEdition}>Use this layout <ArrowRight size={16} /></button>
          </figcaption>
        </figure>
      </section>
      <section id="how-it-works" className="press-process">
        <div><h2>From PDF<br />to <em>source code.</em></h2>
        <button className="press-button" onClick={start}>Upload my resume <ArrowRight size={18} /></button></div>
        <div>{steps.map(([title, detail], i) => (
          <div className="process-step" key={title}>
            <button aria-expanded={open === i} aria-controls={'detail-' + i} onClick={() => setOpen(open === i ? -1 : i)}>
              <small>{String(i + 1).padStart(2, '0')}</small>{title}{open === i ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            <p id={'detail-' + i} hidden={open !== i}>{detail}</p>
          </div>
        ))}</div>
      </section>
    </div>
  );
}
