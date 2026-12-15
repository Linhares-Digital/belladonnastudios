import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Café Aurora — café de bairro, torra da semana e bolo caseiro" },
      {
        name: "description",
        content:
          "Grãos torrados toda semana, bolo caseiro saindo do forno e mesa na calçada. Aberto de terça a domingo, das 8h às 18h.",
      },
      { property: "og:title", content: "Café Aurora" },
      {
        property: "og:description",
        content:
          "Grãos torrados toda semana, bolo caseiro saindo do forno e mesa na calçada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cardapio = [
  { nome: "Espresso", descricao: "Duas origens, tiragem curta.", preco: "R$ 7" },
  {
    nome: "Coado do dia",
    descricao: "Torra da semana, filtrado na hora.",
    preco: "R$ 10",
  },
  {
    nome: "Cappuccino",
    descricao: "Leite vaporizado e cacau por cima.",
    preco: "R$ 14",
  },
  {
    nome: "Bolo de cenoura",
    descricao: "Cobertura de brigadeiro mole.",
    preco: "R$ 12",
  },
  {
    nome: "Pão de queijo",
    descricao: "Feito na manhã, servido morno.",
    preco: "R$ 9",
  },
  {
    nome: "Torta de limão",
    descricao: "Massa amanteigada e merengue maçaricado.",
    preco: "R$ 16",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
        <span className="font-display text-xl font-semibold tracking-tight">
          Café Aurora
        </span>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <a className="transition-colors hover:text-foreground" href="#cardapio">
            Cardápio
          </a>
          <a className="transition-colors hover:text-foreground" href="#contato">
            Contato
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section className="grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-24">
          <div>
            <p className="rise rise-1 text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Torra da semana
            </p>
            <h1 className="rise rise-2 font-display mt-4 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              Um café de bairro
              <br />
              que abre cedo.
            </h1>
            <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Grãos comprados de pequenos produtores, torrados aqui toda
              segunda-feira e servidos em xícaras grandes o bastante para uma
              conversa longa.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <a
                href="#cardapio"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-warm)] transition-transform hover:-translate-y-0.5"
              >
                Ver o cardápio
              </a>
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-accent"
              >
                Onde fica
              </a>
            </div>
          </div>

          <div className="rise rise-3 rounded-3xl border border-border bg-secondary p-8">
            <p className="font-display text-2xl font-semibold">Hoje na casa</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-baseline justify-between gap-4">
                <span>Coado do dia</span>
                <span className="text-muted-foreground">etíope, frutado</span>
              </li>
              <li className="flex items-baseline justify-between gap-4">
                <span>Bolo do dia</span>
                <span className="text-muted-foreground">fubá com erva-doce</span>
              </li>
              <li className="flex items-baseline justify-between gap-4">
                <span>Horário</span>
                <span className="text-muted-foreground">8h às 18h</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="cardapio" className="border-t border-border py-16">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Cardápio
          </h2>
          <p className="mt-2 text-muted-foreground">
            O que sai da cozinha e da máquina, sem frescura.
          </p>
          <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {cardapio.map((item) => (
              <li key={item.nome} className="flex items-baseline gap-4">
                <div className="min-w-0">
                  <p className="font-medium">{item.nome}</p>
                  <p className="text-sm text-muted-foreground">{item.descricao}</p>
                </div>
                <span className="ml-auto shrink-0 font-display text-lg">
                  {item.preco}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contato" className="border-t border-border py-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Onde fica
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Rua das Acácias, 120 — Vila Aurora. A mesa da calçada fica
                disponível enquanto o tempo permitir.
              </p>
            </div>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Terça a domingo</dt>
                <dd>8h — 18h</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Segunda</dt>
                <dd>Fechado</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Telefone</dt>
                <dd>(11) 90000-0000</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <span className="font-display text-base font-semibold text-foreground">
            Café Aurora
          </span>
          <span>Feito com calma, na Vila Aurora.</span>
        </div>
      </footer>
    </div>
  );
}
