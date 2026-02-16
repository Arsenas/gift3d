import { BRAND } from "../../data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          © {new Date().getFullYear()} {BRAND.name}
        </div>
        <div className="footer__right">
          <a href={BRAND.instagram}>Instagram</a>
          <a href={BRAND.whatsapp}>WhatsApp</a>
          <a href="#faq">FAQ</a>
        </div>
      </div>
    </footer>
  );
}
