import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, BusFront, GraduationCap, IdCard, Users } from "lucide-react";

import { useAgora } from "@/hooks/use-agora";
import { formatarData, formatarHora, linhas, statusDaLinha } from "@/data/linhas";

export const Route = createFileRoute("/linha/$linhaId")({
  loader: ({ params }) => {
    const linha = linhas.find((l) => l.id === params.linhaId);
    if (!linha) throw notFound();
    return { linha };
  },
  head: ({ loaderData }) => {
    const nome = loaderData?.linha.nome ?? "Linha escolar";
    const descricao = `Itinerário completo da ${nome} em Irará (BA): paradas, horários de ida e volta, turno e motorista responsável.`;
    return {
      meta: [
        { title: `${nome} — Busca Escolar Irará` },
        { name: "description", content: descricao },
        { property: "og:title", content: `${nome} — Busca Escolar Irará` },
        { property: "og:description", content: descricao },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: LinhaDetalhe,
});

function LinhaDetalhe() {
  const { linha } = Route.useLoaderData();
  const agora = useAgora();
  const status = agora ? statusDaLinha(linha, agora) : null;

  return (
    <main className="min-h-screen bg-background pb-16">
      <div className="bg-sertao px-4 pb-10 pt-6 sm:px-6">
        <div className="mx-auto w-full max-w-3xl text-primary-foreground">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-background/20 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-background/30"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Todas as linhas
          </Link>
          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{linha.nome}</h1>
          <p className="mt-1 text-sm opacity-90">
            {linha.turno} · {linha.dias}
          </p>
          {status && (
            <p className="mt-3 inline-flex rounded-full bg-background/20 px-3 py-1 text-sm font-medium">
              {status.rotulo} — {status.detalhe}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <section className="-mt-6 grid gap-3 rounded-3xl border border-border bg-card p-5 shadow-card sm:grid-cols-2">
          <Info icon={<BusFront className="h-4 w-4" />} rotulo="Motorista" valor={linha.motorista} />
          <Info icon={<IdCard className="h-4 w-4" />} rotulo="Placa" valor={linha.placa} />
          <Info icon={<GraduationCap className="h-4 w-4" />} rotulo="Escola" valor={linha.escola} />
          <Info icon={<Users className="h-4 w-4" />} rotulo="Vagas" valor={`${linha.vagas} lugares`} />
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-lg font-semibold">Itinerário</h2>
            <p className="text-sm text-muted-foreground capitalize">
              {agora ? `${formatarData(agora)} · ${formatarHora(agora)}` : "Carregando…"}
            </p>
          </div>

          <ol className="mt-4 space-y-1">
            {linha.paradas.map((parada, i) => (
              <li key={parada.nome} className="flex gap-4">
                <div className="flex flex-col items-center pt-1.5">
                  <span className="h-3 w-3 rounded-full bg-primary" />
                  {i < linha.paradas.length - 1 && <span className="w-px flex-1 bg-border" />}
                </div>
                <div className="flex-1 rounded-2xl border border-border bg-card p-4 shadow-card">
                  <p className="font-medium">{parada.nome}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                      Ida {parada.horaIda}
                    </span>
                    <span className="rounded-full bg-accent/25 px-3 py-1 text-accent-foreground">
                      Volta {parada.horaVolta}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

function Info({
  icon,
  rotulo,
  valor,
}: {
  icon: React.ReactNode;
  rotulo: string;
  valor: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
        {icon}
      </span>
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{rotulo}</p>
        <p className="text-sm font-medium">{valor}</p>
      </div>
    </div>
  );
}
