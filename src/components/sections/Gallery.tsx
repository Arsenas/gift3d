import { GALLERY } from "../../data/site";
import { Container } from "../layout/Container";
import { SectionTitle } from "../ui/SectionTitle";

export function Gallery() {
  return (
    <section id="examples" className="section">
      <Container>
        <SectionTitle
          eyebrow="Examples"
          title="Lights off / lights on"
          desc="This product sells itself the moment people see the reveal."
        />

        <div className="gallery">
          {GALLERY.map((g) => (
            <figure key={g.src} className="galleryItem">
              <img src={g.src} alt={g.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="hint" style={{ marginTop: 14 }}>
          Drop images into <span className="mono">public/gallery</span> and keep these paths.
        </div>
      </Container>
    </section>
  );
}
