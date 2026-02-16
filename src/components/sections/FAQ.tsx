import { FAQS } from "../../data/site";
import { Container } from "../layout/Container";
import { SectionTitle } from "../ui/SectionTitle";

export function FAQ() {
  return (
    <section id="faq" className="section">
      <Container>
        <SectionTitle
          eyebrow="FAQ"
          title="Answers, not fluff."
          desc="If something is unclear, message us — we’ll guide the photo choice and size."
        />

        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q} className="faqItem">
              <summary className="faqQ">
                <span>{f.q}</span>
                <span className="faqPlus">+</span>
              </summary>
              <div className="faqA">{f.a}</div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
