import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { HomeIcon, MalasBuenas, RuleTabs, ScoreStyles } from '@/components/Fragments';
import { PhoneShot } from '@/components/PhoneShot';
import { BASE, GAME_URL, PORTFOLIO_URL, REPO_URL } from '@/lib/base';

const STEPS = [
  {
    title: 'Elegí los puntos del partido',
    body: 'En Ajustes elegís a 15 o a 30 y le ponés nombre a cada equipo.',
  },
  {
    title: 'Tocá la columna del que suma',
    body: 'Cada toque agrega un fósforo y cada cuadrado son cinco puntos. El botón de abajo resta uno.',
  },
  {
    title: 'Mirá el resultado y pedí la revancha',
    body: 'Al llegar a la meta aparece el ganador. Revancha pone el partido en cero.',
  },
];

const FEATURES: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: 'Anota con fósforos, palitos o número',
    body: 'Los fósforos se arman como en la mesa: cuatro lados y la diagonal.',
    visual: <ScoreStyles />,
  },
  {
    title: 'Separa las malas de las buenas',
    body: 'A 30, una línea marca dónde terminan las malas y empiezan las buenas.',
    visual: <MalasBuenas />,
  },
  {
    title: 'Trae el reglamento en siete pestañas',
    body: 'Básico, cartas, envido, truco, flor, puntos y señas, con sus tablas.',
    visual: <RuleTabs />,
  },
  {
    title: 'Funciona sin internet',
    body: 'Se abre desde el link, se instala en el celular y anda sin conexión.',
    visual: <HomeIcon />,
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function PlayButton() {
  return (
    <a href={GAME_URL} className="btn btn--primary">
      Jugar ahora
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 font-display text-xl">
            <Image src={`${BASE}/icon.svg`} alt="" width={36} height={36} className="rounded-lg" />
            <span className="hidden sm:inline">Anotador de truco</span>
          </span>
          <PlayButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the game itself.
            On a phone the screenshot fills what the words leave and bleeds off the first screen. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <h1 id="hero-h" className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.04]">
                Anotador de truco con fósforos, <span className="text-acento">a 15 o a 30</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-texto/80">
                Tocás la columna del equipo que ganó la mano y se suma un fósforo. Arma los cuadrados
                de a cinco, separa malas y buenas y trae el reglamento completo.
              </p>
              <PlayButton />
              <p className="text-sm text-texto/80">Anda sin internet y se instala en el celular.</p>
            </div>
            <div className="hero__media relative min-h-[180px] grow basis-0 overflow-hidden lg:grow-0 lg:basis-auto lg:overflow-visible">
              <PhoneShot
                file="score-30.webp"
                alt="Anotador de truco en un partido a 30: Nos tiene 18 fósforos y Ellos 12, en cuadrados de cinco con la línea de buenas."
                className="w-full sm:mx-auto sm:max-w-[360px] lg:w-[280px]"
                priority
              />
            </div>
          </div>
        </section>

        {/* How to play */}
        <section id="como-se-juega" className="section bg-mesa" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Un partido en 3 pasos</h2>
              <p className="mt-4 max-w-xl text-lg text-texto/80">
                No hace falta cuenta: abrís el link, anotás y el partido queda guardado en el celular.
              </p>
              <ol className="mt-10 flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-5">
                    <h3 className="contents">
                      <span className="row-span-2 font-display text-3xl leading-none text-acento">{i + 1}</span>
                      <span className="text-lg font-semibold">{step.title}</span>
                    </h3>
                    <p className="col-start-2 mt-1 text-texto/80">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <PhoneShot
              file="settings.webp"
              alt="Hoja de Ajustes del anotador: partido a 15 o a 30, nombres de los equipos, tema Noche, Papel o Sistema y anotación con fósforos, palitos o número."
              className="w-full sm:mx-auto sm:max-w-[320px] lg:w-[280px]"
            />
          </div>
        </section>

        {/* Features, on the game's Papel theme; the dealt moment carries the ground in */}
        <section
          id="funciones"
          className="section ground-papel"
          style={screens(1, 2)}
          data-moment="line-carries-colour"
          data-moment-opts='{"from": "base"}'
        >
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Lo que trae el anotador</h2>
              <p className="mt-4 max-w-xl text-lg text-papel-texto/85">
                Se lee de lejos y no distrae durante la mano: el reglamento y los ajustes se abren desde abajo.
              </p>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {FEATURES.map((f) => (
                  <li
                    key={f.title}
                    className="flex flex-col gap-4 rounded-3xl border border-papel-veta bg-papel-mesa p-5 sm:gap-5 sm:p-6"
                  >
                    <div className="flex h-12 items-center">{f.visual}</div>
                    <div>
                      <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                      <p className="mt-1.5 text-papel-texto/85">{f.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <PhoneShot
              file="score-15.webp"
              alt="Partido a 15 en el tema Papel: Nos 9 y Ellos 6, con fósforos sobre fondo color papel madera."
              className="h-[420px] w-full sm:mx-auto sm:h-auto sm:max-w-[320px] lg:w-[280px]"
              imgClassName="h-full object-cover object-top sm:h-auto"
            />
          </div>
        </section>

        {/* Screenshots */}
        <section id="capturas" className="section" style={screens(1)}>
          <div className="wrap">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Capturas del anotador</h2>
            <p className="mt-4 max-w-xl text-lg text-texto/80">
              Pantallas reales, sacadas de un celular en medio de un partido.
            </p>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:justify-between">
              <PhoneShot
                file="rules.webp"
                alt="Reglamento abierto en la pestaña Envido: cómo se cantan los tantos y la tabla de puntos querido y no querido."
                className="h-[420px] w-full sm:h-auto sm:w-[250px]"
                imgClassName="h-full object-cover object-top sm:h-auto"
              />
              <PhoneShot
                file="palitos.webp"
                alt="Partido a 30 anotado con palitos: Nos 13 y Ellos 21, con la línea que separa malas de buenas."
                className="h-[420px] w-full sm:h-auto sm:w-[250px]"
                imgClassName="h-full object-cover object-top sm:h-auto"
              />
              <PhoneShot
                file="winner.webp"
                alt="Final de un partido a 15: la hoja dice Ganó Nos, 15 a 10, con los botones Ajustes y Revancha."
                className="h-[420px] w-full sm:h-auto sm:w-[250px]"
                imgClassName="h-full object-cover object-bottom sm:h-auto"
              />
            </div>
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section bg-mesa" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="close-h" className="max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">
                Anotá el próximo partido en el celular
              </h2>
              <p className="mt-4 max-w-xl text-lg text-texto/80">
                Abrís el link y empezás, sin cuenta ni tienda de apps. Para tenerlo a mano, agregalo a la
                pantalla de inicio.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <PlayButton />
                <a href={REPO_URL} className="btn btn--secondary">
                  Ver el código
                </a>
              </div>
            </div>
            <Image
              src={`${BASE}/icon.svg`}
              alt=""
              width={240}
              height={240}
              className="hidden rounded-[3.25rem] lg:block"
            />
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-veta pt-8 text-sm text-texto/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
