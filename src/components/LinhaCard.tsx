import { Link } from "@tanstack/react-router";
import { Bus, ChevronRight, Clock, MapPin } from "lucide-react";
import type { Linha, StatusLinha } from "@/data/linhas";

const tomClasses: Record<StatusLinha["tom"], string> = {
  ativo: "bg-success/12 text-success",
  proximo: "bg-accent/25 text-accent-foreground",
  encerrado: "bg-muted text-muted-foreground",
};

export function LinhaCard({ linha, status }: { linha: Linha; status: StatusLinha | null }) {
  const primeira = linha.paradas[0]!;
  const fim = linha.paradas.reduce(
    (a, p) => (p.horaVolta > a ? p.horaVolta : a),
    linha.paradas[0]!.horaVolta,
  );


  return (
    <Link
      to="/linha/$linhaId"
      params={{ linhaId: linha.id }}
      className="group block rounded-3xl border border-border bg-card p-5 shadow-card transition-transform hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sertao text-primary-foreground">
            <Bus className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h3 className="text-base font-semibold leading-tight">{linha.nome}</h3>
            <p className="text-sm text-muted-foreground">
              {linha.turno} · {linha.dias}
            </p>
          </div>
        </div>
        <ChevronRight className="mt-3 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden />
          {primeira.horaIda} — {fim}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {linha.paradas.length} paradas
        </span>
        {status && (
          <span className={`rounded-full px-3 py-1 font-medium ${tomClasses[status.tom]}`}>
            {status.rotulo}
          </span>
        )}
      </div>

      {status && (
        <>
          <p className="mt-3 text-sm text-muted-foreground">{status.detalhe}</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-sertao transition-all"
              style={{ width: `${status.progresso}%` }}
            />
          </div>
        </>
      )}
    </Link>
  );
}
