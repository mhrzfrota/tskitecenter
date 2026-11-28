import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { linkWhatsApp } from "@/marca";
import { useIdioma } from "@/idioma";
import Foto from "./foto";

type Categoria = {
  nome: string;
  texto: string;
  foto: string;
  src?: string;
  /** object-position da foto no card (o card tem altura fixa e cresce no hover) */
  posicao?: string;
  /** Versão de 800 px para o celular (fotos de câmera, 2026-11-27) */
  srcSet?: string;
  botao: string;
  href: string;
  externo?: boolean;
};

/**
 * As frentes do site em cards de foto inteira, como os de Kite, Foil e
 * Windsurf da North: só a foto, o nome embaixo à esquerda e um botão discreto.
 * No tablet e no desktop, duas fileiras de borda a borda (2 em cima, 3
 * embaixo); o card sob o mouse cresce e empurra os vizinhos. No celular, carrossel com indicador. Os cards
 * entram em cascata quando a seção aparece. A previsão não entra aqui: tem seção própria. Quando existirem páginas
 * próprias (loja, previsão), o link muda aqui.
 */
const CATEGORIAS = (t: <T>(pt: T, en: T) => T): Categoria[] => [
  {
    nome: t("Aulas de kitesurf", "Kitesurf lessons"),
    texto: t(
      "Do primeiro velejo ao avançado. A gente avalia você antes e monta o plano. Iniciante faz o curso de 10h.",
      "From your first ride to advanced. We assess you first and build the plan. Beginners take the 10-hour course.",
    ),
    foto: t("Aluno de capacete da TS segurando a barra do kite na praia do Cumbuco, com o mar atrás", "Student in a TS helmet holding the kite bar on Cumbuco beach, with the sea behind"),
    src: "/fotos/aula-aluno-barra.webp",
    srcSet: "/fotos/aula-aluno-barra-800.webp 800w, /fotos/aula-aluno-barra.webp 1400w",
    posicao: "50% 32%",
    botao: t("Reservar aula", "Book a lesson"),
    href: "#reservar",
  },
  {
    nome: "Downwind",
    texto: t(
      "Lagoinha → Guajiru e Pecém → Taíba, com 4x4 de apoio, resgate e suporte na água e em terra.",
      "Lagoinha → Guajiru and Pecém → Taíba, with a 4x4 support car, rescue and backup on the water and on land.",
    ),
    foto: t("Kitesurfista velejando no mar aberto, levantando espuma com a prancha", "Kitesurfer riding the open sea, kicking up spray with the board"),
    src: "/fotos/downwind.webp",
    posicao: "50% 60%",
    botao: t("Saiba mais", "Learn more"),
    href: linkWhatsApp(t("Olá! Quero saber sobre o downwind.", "Hi! I'd like to know about the downwind.")),
    externo: true,
  },
  {
    nome: "Kite Trip",
    texto: t(
      "Circuito dos Ventos: viagem guiada pelo litoral cearense, velejando de spot em spot.",
      "Circuito dos Ventos: a guided trip along the Ceará coast, riding from spot to spot.",
    ),
    foto: t("Kitesurfista segurando a barra na areia, de frente para o mar cheio de kites", "Kitesurfer holding the bar on the sand, facing a sea full of kites"),
    src: "/fotos/kite-trip-barra-mar.webp",
    srcSet: "/fotos/kite-trip-barra-mar-800.webp 800w, /fotos/kite-trip-barra-mar.webp 1400w",
    posicao: "50% 50%",
    botao: t("Saiba mais", "Learn more"),
    href: linkWhatsApp(t("Olá! Quero saber sobre a Kite Trip, o Circuito dos Ventos.", "Hi! I'd like to know about the Kite Trip (Circuito dos Ventos).")),
    externo: true,
  },
  {
    nome: t("Wingfoil e kite foil", "Wingfoil and kite foil"),
    texto: t(
      "Aulas personalizadas de controle da asa, equilíbrio e transições.",
      "Personalized lessons on wing control, balance and transitions.",
    ),
    foto: t("Instrutor e alunos de wingfoil com a asa na areia do Cumbuco", "Instructor and wingfoil students holding the wing on Cumbuco beach"),
    src: "/fotos/wingfoil-asa.webp",
    posicao: "40% center",
    botao: t("Saiba mais", "Learn more"),
    href: linkWhatsApp(t("Olá! Quero saber sobre as aulas de wingfoil e kite foil.", "Hi! I'd like to know about wingfoil and kite foil lessons.")),
    externo: true,
  },
  {
    nome: "TS Kite Shop",
    texto: t(
      "Kites, pranchas e acessórios com a parceria North Kiteboarding, e quem entende para indicar.",
      "Kites, boards and accessories through our North Kiteboarding partnership, with experts to advise you.",
    ),
    foto: t("Kite North Reach no céu azul do Cumbuco", "North Reach kite against the blue Cumbuco sky"),
    src: "/fotos/loja-north-reach-ceu.webp",
    srcSet: "/fotos/loja-north-reach-ceu-800.webp 800w, /fotos/loja-north-reach-ceu.webp 1400w",
    posicao: "50% 50%",
    botao: t("Ver produtos", "See products"),
    href: "#loja",
  },
];

type Revelar = { visivel: boolean; atraso: number };

/**
 * Card de foto inteira. O <li> é o item flexível (cresce no hover); o miolo
 * é que entra com a animação de revelar, para o atraso da cascata não pesar
 * no hover.
 */
function Card({ c, destaque, revelar, className = "" }: { c: Categoria; destaque?: boolean; revelar: Revelar; className?: string }) {
  return (
    <li className={`group relative ${className}`}>
      <div
        className={`absolute inset-0 isolate flex flex-col justify-end overflow-hidden rounded-cartao transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
          revelar.visivel ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
        style={{ transitionDelay: revelar.visivel ? `${revelar.atraso}ms` : "0ms" }}
      >
        {/* Foto ocupando o card inteiro, com zoom lento no hover */}
        <div className="absolute inset-0 -z-10 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none">
          <Foto
            tom="ceu"
            aviso="topo"
            descricao={c.foto}
            src={c.src}
            srcSet={c.srcSet}
            sizes={destaque ? "(min-width: 768px) 55vw, 90vw" : "(min-width: 768px) 36vw, 90vw"}
            posicao={c.posicao}
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,34,43,0)_35%,rgba(6,34,43,0.55)_65%,rgba(6,34,43,0.92)_100%)]"
        />

        {/* Largura fixa no texto: o card cresce no hover sem o parágrafo pular de linha */}
        <div className="flex flex-col items-start p-6 text-white sm:p-8">
          <h3 className={`titulo ${destaque ? "text-[2.1rem] sm:text-[2.75rem]" : "text-[1.9rem] sm:text-[2.1rem]"}`}>{c.nome}</h3>
          <p className={`mt-2 leading-relaxed text-white/85 ${destaque ? "max-w-[30rem] text-[15px] sm:text-base" : "max-w-[22rem] text-[15px]"}`}>{c.texto}</p>
          <a
            href={c.href}
            {...(c.externo && { target: "_blank", rel: "noopener noreferrer" })}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white/15 px-5 text-[14px] font-semibold ring-1 ring-inset ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-sol hover:text-mar hover:ring-sol"
          >
            {c.botao}
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </li>
  );
}

/** Revela quando a seção entra na tela (uma vez). Sem IntersectionObserver, mostra direto. */
function useRevelar<T extends Element>() {
  const ref = useRef<T>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setVisivel(true);
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visivel };
}

// Duas fileiras: aulas (o carro-chefe) e downwind em cima; o resto embaixo
const FILEIRAS = [
  { itens: [0, 1], altura: "h-[620px]" },
  { itens: [2, 3, 4], altura: "h-[500px]" },
];

export default function Categorias() {
  const { t } = useIdioma();
  const lista = CATEGORIAS(t);
  const desktop = useRevelar<HTMLDivElement>();
  const celular = useRevelar<HTMLUListElement>();
  const trilho = celular.ref;
  const [atual, setAtual] = useState(0);

  // Indicador do carrossel: qual card está mais à esquerda
  function aoRolar() {
    const el = trilho.current;
    const primeiro = el?.firstElementChild as HTMLElement | null;
    if (!el || !primeiro) return;
    setAtual(Math.min(lista.length - 1, Math.round(el.scrollLeft / (primeiro.offsetWidth + 8))));
  }

  function irPara(i: number) {
    const el = trilho.current;
    const alvo = el?.children[i] as HTMLElement | undefined;
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  }

  // Só os cards, sem título, sobre fundo branco: no desktop a seção é uma moldura de 8 px em volta deles, como uma galeria
  return (
    <section id="servicos" aria-label={t("Serviços", "Services")} className="bg-white pb-10 pt-5 md:py-2">
      {/* Tablet e desktop: duas fileiras quase de borda a borda; o card sob o mouse se expande */}
      <div ref={desktop.ref} className="hidden flex-col gap-2 px-2 md:flex">
        {FILEIRAS.map((f, fi) => (
          <ul key={fi} className={`flex gap-2 ${f.altura}`}>
            {f.itens.map((i, k) => (
              <Card
                key={lista[i].nome}
                c={lista[i]}
                destaque={i === 0}
                revelar={{ visivel: desktop.visivel, atraso: (fi * 2 + k) * 110 }}
                className={`min-w-0 basis-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:grow-[1.9] motion-reduce:transition-none ${
                  i === 0 ? "grow-[1.4]" : "grow"
                }`}
              />
            ))}
          </ul>
        ))}
      </div>

      {/* Celular: carrossel com cards grandes e indicador */}
      <div className="md:hidden">
        <ul
          ref={celular.ref}
          onScroll={aoRolar}
          className="flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {lista.map((c, i) => (
            <Card
              key={c.nome}
              c={c}
              revelar={{ visivel: celular.visivel, atraso: i * 110 }}
              className="h-[540px] w-[86%] shrink-0 snap-start"
            />
          ))}
        </ul>
        <div className="mt-5 flex justify-center gap-1.5" role="group" aria-label={t("Escolher serviço", "Choose a service")}>
          {lista.map((c, i) => (
            <button
              key={c.nome}
              type="button"
              aria-label={c.nome}
              aria-current={atual === i}
              onClick={() => irPara(i)}
              className="flex h-6 items-center"
            >
              <span className={`block h-0.5 transition-all duration-500 ${atual === i ? "w-8 bg-mar" : "w-4 bg-mar/20"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
