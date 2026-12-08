import heroImg from "./assets/Perfil.png";

const links = [
  {
    title: "Portafolio Personal",
    url: "https://portafolio-jorge-martinez.vercel.app/",
    active: true,
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/jorge.martzz/",
    active: true,
  },
  {
    title: "Facebook",
    url: "https://www.facebook.com/jorge.martinez.773160",
    active: true,
  },
];

function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 bg-[radial-gradient(ellipse_at_center,var(--bg-soft)_0%,var(--bg)_72%)]">
      <section className="flex flex-col items-center w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <img
            src={heroImg}
            alt="Jorge Armando Martínez Maldonado"
            className="ring-2 ring-[var(--accent-deep)] ring-offset-4 ring-offset-[var(--bg)] rounded-full w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover mx-auto mb-3 sm:mb-4 shadow-[0_0_24px_rgba(0,139,158,0.18)]"
          />

          <p className="text-[var(--accent)] text-[10px] sm:text-xs font-mono tracking-widest mb-1 sm:mb-2">
            ESTUDIANTE DE INGENIERÍA DE SOFTWARE Y SISTEMAS COMPUTACIONALES
          </p>

          <h1 className="text-[var(--text)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
            Jorge Armando Martínez Maldonado
          </h1>

          <p className="text-[var(--text-muted)] text-xs sm:text-sm md:text-base leading-relaxed max-w-xs sm:max-w-sm md:max-w-md mx-auto px-2 sm:px-0">
            Desarrollador front-end apasionado por crear interfaces modernas,
            accesibles y responsivas.
          </p>
        </div>

        <div className="w-full space-y-3 sm:space-y-4 mb-8 sm:mb-10 md:mb-12">
          {links.map((link, index) =>
            link.active ? (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base text-[var(--text)] font-medium hover:bg-[var(--surface-hover)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300 transform hover:-translate-y-1"
              >
                {link.title}
              </a>
            ) : (
              <div
                key={index}
                className="relative w-full bg-[var(--surface)]/50 border border-[var(--border)]/60 rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base text-[var(--text-subtle)] cursor-not-allowed"
              >
                {link.title}
                <span className="block text-[9px] sm:text-[10px] text-[var(--warm)] mt-1 font-mono tracking-wide">
                  {link.badge}
                </span>
              </div>
            ),
          )}
        </div>
      </section>

      <footer className="text-[var(--text-subtle)] text-[10px] sm:text-xs text-center px-4">
        &copy; {new Date().getFullYear()} Jorge Armando Martínez Maldonado.
      </footer>
    </main>
  );
}

export default App;
