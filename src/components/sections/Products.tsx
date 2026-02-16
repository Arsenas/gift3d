import { PRODUCTS } from "../../data/site";
import { Container } from "../layout/Container";
import { Card } from "../ui/Card";
import { SectionTitle } from "../ui/SectionTitle";

export function Products() {
  return (
    <section id="pricing" className="section">
      <Container>
        <SectionTitle
          eyebrow="Products"
          title="Simple options. Serious result."
          desc="Pick a format. We handle the rest — precision print, clean assembly, gift-ready packaging."
        />

        <div className="grid grid--3">
          {PRODUCTS.map((p) => (
            <Card key={p.name}>
              <div className="rowBetween">
                <div className="h3">{p.name}</div>
                {p.badge && <span className="badge">{p.badge}</span>}
              </div>
              <p className="muted" style={{ marginTop: 10 }}>
                {p.desc}
              </p>
              <div className="rowBetween" style={{ marginTop: 18 }}>
                <div className="price">{p.price}</div>
                <a className="link" href="#order">
                  Order →
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
