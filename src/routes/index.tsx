import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bus, CalendarDays, Search } from "lucide-react";

import heroBus from "@/assets/hero-bus.jpg";
import { LinhaCard } from "@/components/LinhaCard";
import { useAgora } from "@/hooks/use-agora";
import { formatarData, formatarHora, linhas, statusDaLinha } from "@/data/linhas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Busca Escolar Irará — Itinerários do transporte escolar" },
      {
        name: "description",
        content:
          "Acompanhe os ônibus escolares de Irará (BA): itinerários completos, paradas, horários de ida e volta e situação de cada linha em tempo real.",
      },
      { property: "og:title", content: "Busca Escolar Irará — Transporte escolar em tempo real" },
      {
        property: "og:description",
        content:
          "Itinerário, paradas e horários dos ônibus escolares de Irará, Bahia, atualizados durante o dia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const agora = useAgora();
  const [busca, setBusca] = useState("");

  const resultado = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return linhas;
    return linhas.filter(
      (l) =>
        l.nome.toLowerCase().includes(termo) ||
        l.escola.toLowerCase().includes(termo) ||
        l.paradas.some((p) => p.nome.toLowerCase().includes(termo)),
    );
  }, [busca]);

  return (
    <main className="min-h-screen bg-background pb-16">
      <header className="relative overflow-hidden">
        <img
          src={heroBus}
          alt="Ônibus escolar amarelo em estrada de terra na zona rural de Irará, Bahia"
          width={1280}
          height={720}
          className="h-64 w-full object-cover sm:h-80"
        />
        <div className="absolute inset-0 bg-foreground/55" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
          <div className="mx-auto w-full max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground">
              <Bus className="h-3.5 w-3.5" aria-hidden />
              Irará · Bahia
            </span>
            <h1 className="mt-3 text-3xl font-bold text-background sm:text-4xl">
              Transporte escolar de Irará em tempo real
            </h1>
            <p className="mt-2 max-w-xl text-sm text-background/85">
              Veja o itinerário completo de cada linha, com paradas, dias e horários de ida e
              volta.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <section className="-mt-6 rounded-3xl border border-border bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" aria-hidden />
              <span className="capitalize">{agora ? formatarData(agora) : "Carregando data…"}</span>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 font-mono text-sm text-secondary-foreground">
              {agora ? formatarHora(agora) : "--:--"}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-input bg-background px-3">
            <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar linha, povoado ou escola"
              aria-label="Buscar linha, povoado ou escola"
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Linhas em circulação</h2>
          <p className="text-sm text-muted-foreground">
            {resultado.length} linha(s) encontrada(s)
          </p>

          <div className="mt-4 grid gap-4">
            {resultado.map((linha) => (
              <LinhaCard
                key={linha.id}
                linha={linha}
                status={agora ? statusDaLinha(linha, agora) : null}
              />
            ))}
            {resultado.length === 0 && (
              <p className="rounded-3xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                Nenhuma linha corresponde à sua busca.
              </p>
            )}
          </div>
        </section>

        <footer className="mt-12 text-center text-xs text-muted-foreground">
          Horários de referência da Secretaria de Educação de Irará. Atrasos podem ocorrer por
          condições das estradas.
        </footer>
      </div>
    </main>
  );
}
