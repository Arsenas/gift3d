import { useMemo } from "react";
import { BRAND, NAV } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { Button } from "../ui/Button";

const SECTION_IDS = ["examples", "how", "pricing", "faq", "order"];

export function Header() {
  const active = useActiveSection(SECTION_IDS);
  const activeHash = useMemo(() => (active ? `#${active}` : ""), [active]);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="brand">
          <span className="brand__mark">3D</span>
          <span className="brand__name">{BRAND.name}</span>
        </a>

        <nav className="nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={`nav__link ${activeHash === n.href ? "is-active" : ""}`}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header__cta">
          <Button href={BRAND.instagram} variant="secondary">
            Message
          </Button>
          <Button href="#order" variant="primary">
            Order
          </Button>
        </div>
      </div>
    </header>
  );
}
