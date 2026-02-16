import { BRAND } from "../../data/site";
import { Button } from "../ui/Button";
import { Pill } from "../ui/Pill";
import { Container } from "../layout/Container";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />

      <Container>
        <div className="hero__content">
          <div className="hero__pills">
            <Pill>Handmade</Pill>
            <Pill>Precision 3D print</Pill>
            <Pill>Gift-ready</Pill>
          </div>

          <h1 className="h1">{BRAND.tagline}</h1>
          <p className="hero__sub">
            Upload a photo — we 3D print a lithophane and mount it in a backlit frame. Looks like a sculpted panel until
            you light it from behind.
          </p>

          <div className="hero__buttons">
            <Button href="#order" variant="primary">
              Order custom frame
            </Button>
            <Button href="#examples" variant="secondary">
              See examples
            </Button>
            <Button href={BRAND.whatsapp} variant="secondary">
              WhatsApp
            </Button>
          </div>

          <div className="hero__meta">Made in LT • Typical production 1–3 days</div>
        </div>
      </Container>
    </section>
  );
}
