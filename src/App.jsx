import heroImg from "./assets/Perfil.png";

const links = [
  {
    title: "Portafolio Personal",
    url: "https://portafolio-jorge-martinez.vercel.app/",
    active: true,
  },
  {
    title: "Tiktok",
    url: "https://vt.tiktok.com/ZS4frXvrY/",
    active: true,
  },
  {
    title: "Enlace a un tutorial",
    url: "https://youtube.com/watch?v=frhLL37eZ78&si=ffkmzLiPuF7Issig",
    active: true,
  },
  {
    title: "SPA PitLane",
    url: "https://pit-lane-spa.vercel.app/",
    active: true,
  },
  {
    title: "Documento SRS",
    url: "/Documentaci%C3%B3n_%20PitLane.pdf",
    active: true,
  },
  {
    title: "Video Reflexión",
    url: "https://youtube.com/watch?v=DJYNkM4aAb0&si=QYjwFCwIP093cJaP",
    active: true,
  },
];

function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 bg-[#070D14]">
      <section className="flex flex-col items-center w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <img
            src={heroImg}
            alt="Jorge Armando Martínez Maldonado"
            className="ring-2 ring-[#00C9A7] rounded-full w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover mx-auto mb-3 sm:mb-4"
          />

          <p className="text-[#00E676] text-[10px] sm:text-xs font-mono tracking-widest mb-1 sm:mb-2">
            ESTUDIANTE DE INGENIERÍA DE SOFTWARE Y SISTEMAS COMPUTACIONALES
          </p>

          <h1 className="text-[#00C9A7] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
            Jorge Armando Martínez Maldonado
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-xs sm:max-w-sm md:max-w-md mx-auto px-2 sm:px-0">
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
                className="block w-full bg-slate-900/80 border border-emerald-500/30 rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base text-white font-medium hover:bg-slate-800 hover:border-[#00C9A7] transition-all duration-300 transform hover:-translate-y-1"
              >
                {link.title}
              </a>
            ) : (
              <div
                key={index}
                className="relative w-full bg-slate-900/50 border border-slate-700/30 rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base text-slate-500 cursor-not-allowed"
              >
                {link.title}
                <span className="block text-[9px] sm:text-[10px] text-[#00E676] mt-1 font-mono tracking-wide">
                  {link.badge}
                </span>
              </div>
            ),
          )}
        </div>
      </section>

      <footer className="text-slate-600 text-[10px] sm:text-xs text-center px-4">
        &copy; {new Date().getFullYear()} Jorge Armando Martínez Maldonado.
      </footer>
    </main>
  );
}

export default App;
