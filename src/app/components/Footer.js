import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/[0.04] mx-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-serif italic font-bold text-2xl tracking-tight mb-3">
            Kumar Vaibhav.
          </span>
          <p className="text-secondary text-sm max-w-xs font-light leading-relaxed">
            Software Engineer building scalable backend systems and
            user-focused digital products.
          </p>
        </div>

        <div className="flex flex-col items-center gap-5">
          <Socials />
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/15 font-bold">
            &copy; {new Date().getFullYear()} Kumar Vaibhav · All rights
            reserved.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-sm">
          <a
            href="mailto:kumar1299.be23@chitkarauniversity.edu.in"
            className="hover:text-accent transition-all duration-300 text-secondary hover:translate-x-1"
          >
            kumar1299.be23@chitkarauniversity.edu.in
          </a>
          <span className="text-white/15 text-xs">Haryana, India</span>
        </div>
      </div>
    </footer>
  );
}
