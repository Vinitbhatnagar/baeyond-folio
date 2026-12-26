import { SectionLabel } from '../components/ui';
import { Button, MagneticButton } from '../components/ui';

export default function DesignPreview() {
  return (
    <main className="app-shell" style={{ position: 'relative', zIndex: 1, padding: '4rem 2rem' }}>
      <section className="section">
        <SectionLabel>01 — Buttons</SectionLabel>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
          <MagneticButton>Magnetic</MagneticButton>
        </div>
      </section>
      <section className="section">
        <SectionLabel>02 — Typography</SectionLabel>
        <h1 className="display-heading" style={{ marginTop: '1rem' }}>Display Heading</h1>
        <h2 className="heading" style={{ marginTop: '1rem' }}>Section Heading</h2>
        <p className="body-lg" style={{ marginTop: '1rem' }}>Body large text for introductions and lead paragraphs.</p>
        <p className="body">Standard body text for paragraphs and content blocks.</p>
        <p className="metadata" style={{ marginTop: '1rem' }}>Metadata label 01</p>
      </section>
    </main>
  );
}