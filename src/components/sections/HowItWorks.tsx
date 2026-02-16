import { STEPS } from "../../data/site";
import { Container } from "../layout/Container";
import { Card } from "../ui/Card";
import { SectionTitle } from "../ui/SectionTitle";

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <Container>
        <SectionTitle eyebrow="Process" title="How it works" desc="Three steps, zero clutter." />

        <div className="grid grid--3">
          {STEPS.map((s, i) => (
            <Card key={s.title}>
              <div className="row">
                <div className="stepIndex">{i + 1}</div>
                <div className="h3">{s.title}</div>
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                {s.desc}
              </p>
              {i === 0 && <div className="hint">Tip: best results = sharp, high-contrast photo.</div>}
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
