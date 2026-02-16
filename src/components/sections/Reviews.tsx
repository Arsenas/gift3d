import { REVIEWS } from "../../data/site";
import { Container } from "../layout/Container";
import { Card } from "../ui/Card";
import { SectionTitle } from "../ui/SectionTitle";

export function Reviews() {
  return (
    <section className="section">
      <Container>
        <SectionTitle eyebrow="Reviews" title="Short reactions. Real impact." desc="No essays. Just what matters." />

        <div className="grid grid--3">
          {REVIEWS.map((r) => (
            <Card key={r}>
              <p className="quote">“{r}”</p>
              <div className="hint" style={{ marginTop: 12 }}>
                Verified customer
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
