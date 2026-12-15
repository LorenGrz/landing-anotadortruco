import Image from 'next/image';
import { PhoneShot } from '@/components/PhoneShot';
import { BASE, GAME_URL, PORTFOLIO_URL, REPO_URL } from '@/lib/base';

const STEPS = [
  {
    title: 'Elegí a cuántos se juega',
    body: 'En Ajustes elegís a 15 o a 30 y le ponés nombre a cada equipo.',
  },
  {
    title: 'Tocá la columna del que suma',
    body: 'Cada toque agrega un fósforo y cada cuadrado son cinco puntos. El botón de abajo resta uno.',
  },
  {
    title: 'Mirá quién ganó y pedí revancha',
    body: 'Al llegar a la meta aparece el resultado. Revancha pone el partido en cero.',
  },
];

const FEATURES = [
  {
    title: 'Anota con fósforos, palitos o número',
    body: 'Los fósforos se arman como en la mesa: cuatro lados y la diagonal.',
  },
  {
    title: 'Separa malas y buenas',
    body: 'A 30, una línea marca dónde terminan las malas y empiezan las buenas.',
  },
  {
    title: 'Trae el reglamento en siete pestañas',
    body: 'Básico, cartas, envido, truco, flor, puntos y señas, con sus tablas.',
  },
  {
    title: 'Funciona sin internet',
    body: 'Se abre desde el link, se instala en el celular y anda sin conexión.',
  },
];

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
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-10">
        <div className="wrap mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <span className="flex items-center gap-3 font-display text-xl">
            <Image src={`${BASE}/icon.svg`} alt="" width={36} height={36} className="rounded-lg" />
            Anotador de truco
          </span>
          <PlayButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the game itself */}
        <section className="hero relative flex min-h-[100svh] items-center" data-enter aria-labelledby="hero-h">
          <div className="wrap mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="flex flex-col items-start gap-6">
              <h1 id="hero-h" className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.04]">
                Anotador de truco con fósforos, <span className="text-acento">a 15 o a 30</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-apagado">
                Tocás la columna del equipo que ganó la mano y se suma un fósforo. Arma los cuadrados
                de a cinco, separa malas y buenas y trae el reglamento completo.
              </p>
              <PlayButton />
              <p className="text-sm text-apagado">Anda sin internet y se instala en el celular.</p>
            </div>
            <PhoneShot
              file="score-30.webp"
              alt="Anotador de truco en un partido a 30: Nos tiene 18 fósforos y Ellos 12, en cuadrados de cinco con la línea de buenas."
              className="mx-auto w-[min(72vw,300px)] lg:mr-0"
              priority
              enterMedia
            />
          </div>
        </section>

        {/* How to play */}
        <section id="como-se-juega" className="flex min-h-[100svh] items-center border-t border-veta">
          <div className="wrap mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Un partido en tres pasos</h2>
              <p className="mt-4 max-w-xl text-lg text-apagado">
                No hace falta cuenta: abrís el link, anotás y el partido queda guardado en el celular.
              </p>
              <ol className="mt-10 flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-5">
                    <span aria-hidden className="w-8 shrink-0 font-display text-3xl leading-none text-acento">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="mt-1 text-apagado">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <PhoneShot
              file="settings.webp"
              alt="Hoja de Ajustes del anotador: partido a 15 o a 30, nombres de los equipos, tema Noche, Papel o Sistema y anotación con fósforos, palitos o número."
              className="mx-auto w-[min(72vw,280px)] lg:mr-0"
            />
          </div>
        </section>

        {/* Features, on the game's Papel theme; the dealt moment carries the ground in */}
        <section
          id="funciones"
          className="ground-papel flex min-h-[100svh] items-center"
          data-moment="line-carries-colour"
          data-moment-opts='{"from": "base"}'
        >
          <div className="wrap mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Lo que trae el anotador</h2>
              <p className="mt-4 max-w-xl text-lg text-papel-apagado">
                Se lee de lejos y no distrae durante la mano: el reglamento y los ajustes se abren desde abajo.
              </p>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li key={f.title} className="rounded-3xl border border-papel-veta bg-papel-mesa p-6">
                    <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-2 text-papel-apagado">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <PhoneShot
              file="score-15.webp"
              alt="Partido a 15 en el tema Papel: Nos 9 y Ellos 6, con fósforos sobre fondo color papel madera."
              className="mx-auto w-[min(72vw,280px)] lg:mr-0"
            />
          </div>
        </section>

        {/* Screenshots */}
        <section id="capturas" className="flex min-h-[100svh] items-center">
          <div className="wrap mx-auto w-full max-w-6xl px-6 py-24">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">Capturas del anotador</h2>
            <p className="mt-4 max-w-xl text-lg text-apagado">
              Pantallas reales, sacadas de un celular en medio de un partido.
            </p>
            <div className="mt-12 grid justify-items-center gap-10 sm:grid-cols-3">
              <PhoneShot
                file="rules.webp"
                alt="Reglamento abierto en la pestaña Envido: cómo se cantan los tantos y la tabla de puntos querido y no querido."
                className="w-[min(72vw,240px)]"
              />
              <PhoneShot
                file="palitos.webp"
                alt="Partido a 30 anotado con palitos: Nos 13 y Ellos 21, con la línea que separa malas de buenas."
                className="w-[min(72vw,240px)]"
              />
              <PhoneShot
                file="winner.webp"
                alt="Final de un partido a 15: la hoja dice Ganó Nos, 15 a 10, con los botones Ajustes y Revancha."
                className="w-[min(72vw,240px)]"
              />
            </div>
          </div>
        </section>

        {/* Closing */}
        <section id="jugar" className="flex min-h-[70svh] items-center border-t border-veta bg-mesa">
          <div className="wrap mx-auto w-full max-w-6xl px-6 py-24">
            <h2 className="max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">
              Anotá el próximo partido en el celular
            </h2>
            <p className="mt-4 max-w-xl text-lg text-apagado">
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
        </section>
      </main>

      <footer className="footer border-t border-veta bg-mesa">
        <div className="wrap mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-apagado sm:flex-row sm:items-center sm:justify-between">
          <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
          <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
            Ver el portfolio
          </a>
        </div>
      </footer>
    </>
  );
}
