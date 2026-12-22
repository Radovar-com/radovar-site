import Link from "next/link";
import Image from "next/image";
import { LandscapeScene } from "./LandscapeScene";
import { MotionObserver } from "./Motion";
import "../motion.css";
import { ThemeSwitch } from "./ThemeSwitch";
import { GitHubMark } from "./GitHubMark";

const columns = [
  { title: "Product", links: [{ href: "/codevalanche/", label: "Codevalanche" }, { href: "/docs/", label: "Product guide" }, { href: "/changelog/", label: "Release history" }, { href: "https://codevalanche.com", label: "codevalanche.com" }, { href: "https://github.com/Radovar-com/Codevalanche", label: "Source code" }] },
  { title: "Company", links: [{ href: "/company/", label: "About Radovar" }, { href: "/press/", label: "Updates" }, { href: "/research/", label: "Research" }, { href: "/security/", label: "Security" }, { href: "mailto:info@radovar.com", label: "Contact" }] },
  { title: "Legal", links: [{ href: "/privacy/", label: "Privacy" }, { href: "/terms/", label: "Terms" }] },
];

/** `plain` drops the landscape on the home page, where the same artwork already opens the page. */
export function SiteFooter({ plain = false }: { plain?: boolean }) {
  return (
    <footer className={plain ? "footer scenic-footer scenic-footer--plain" : "footer scenic-footer"}>
      {plain ? null : <LandscapeScene variant="footer" />}
      <MotionObserver />
      <div className="shell scenic-footer__content">
        <div className="scenic-footer__top">
          <div className="footer__brand">
            <Link className="wordmark" href="/" aria-label="Radovar home"><Image className="radovar-logo" src={`${process.env.BASE_PATH || ""}/radovar-logo.svg?v=20261016-original`} alt="Radovar" width={1184} height={230} /></Link>
            <p>Questions, press or partnerships?<br />Write to us.</p>
            <a className="footer__mail" href="mailto:info@radovar.com">info@radovar.com</a>
            <a className="footer__social" href="https://x.com/radovarcom" target="_blank" rel="me noopener noreferrer" aria-label="Radovar on X (opens in a new tab)">Follow us on X <span aria-hidden="true">@radovarcom</span></a>
            <a className="footer__social footer__github" href="https://github.com/Radovar-com/Codevalanche" rel="noopener" aria-label="Codevalanche source code on GitHub"><GitHubMark size={13} /> Codevalanche on GitHub</a>
          </div>
          <div className="scenic-footer__navigation">
            {columns.map((column) => <nav key={column.title} className="footer__col" aria-labelledby={`footer-${column.title}`}><h2 id={`footer-${column.title}`}>{column.title}</h2><ul>{column.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></nav>)}
          </div>
        </div>
        {plain ? null : <div className="scenic-footer__message"><span>Makers of Codevalanche.</span><p>People in charge<br />of AI agents.</p></div>}
        <div className="scenic-footer__base"><span>© 2026 Radovar.</span>{" "}<span>Codevalanche is a product by Radovar.</span>{" "}<div className="scenic-footer__utilities"><Link href="#top">Back to top</Link><ThemeSwitch /></div></div>
      </div>
    </footer>
  );
}
