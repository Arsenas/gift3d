import { BRAND } from "../../data/site";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";

export function FinalCTA() {
  return (
    <section id="order" className="section">
      <Container>
        <div className="cta">
          <div>
            <div className="eyebrow">Order</div>
            <h3 className="h2" style={{ marginTop: 6 }}>
              Ready to print yours?
            </h3>
            <p className="muted" style={{ marginTop: 10 }}>
              Send a photo + tell us the format. We reply with quick confirmation and pricing.
            </p>

            <div className="cta__buttons">
              <Button href={BRAND.instagram} variant="primary">
                Message on Instagram
              </Button>
              <Button href={BRAND.whatsapp} variant="secondary">
                WhatsApp
              </Button>
            </div>

            <div className="hint" style={{ marginTop: 14 }}>
              Preferred: high-contrast photo • face in focus • no heavy blur
            </div>
          </div>

          <div className="cta__card">
            <div className="h3">Quick details</div>
            <dl className="dl">
              <div>
                <dt>Production</dt>
                <dd>1–3 days typical</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>LT + EU</dd>
              </div>
              <div>
                <dt>Support</dt>
                <dd>IG / WhatsApp</dd>
              </div>
              <div>
                <dt>Style</dt>
                <dd>Minimal • black/white</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
