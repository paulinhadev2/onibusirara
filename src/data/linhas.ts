export type Parada = {
  nome: string;
  horaIda: string;
  horaVolta: string;
};

export type Linha = {
  id: string;
  nome: string;
  motorista: string;
  placa: string;
  escola: string;
  turno: "Manhã" | "Tarde" | "Noite";
  dias: string;
  vagas: number;
  paradas: Parada[];
};

export const linhas: Linha[] = [
  {
    id: "l1",
    nome: "Linha 01 — Sede / Lagoa Grande",
    motorista: "José Carlos Silva",
    placa: "JQK-2C31",
    escola: "Colégio Estadual de Irará",
    turno: "Manhã",
    dias: "Segunda a sexta",
    vagas: 42,
    paradas: [
      { nome: "Praça da Matriz (Sede)", horaIda: "06:00", horaVolta: "12:40" },
      { nome: "Rua do Rosário", horaIda: "06:08", horaVolta: "12:32" },
      { nome: "Povoado de Lagoa Grande", horaIda: "06:25", horaVolta: "12:15" },
      { nome: "Fazenda Boa Vista", horaIda: "06:40", horaVolta: "12:02" },
      { nome: "Colégio Estadual de Irará", horaIda: "06:55", horaVolta: "11:50" },
    ],
  },
  {
    id: "l2",
    nome: "Linha 02 — Cancelas / Sede",
    motorista: "Maria de Fátima Rocha",
    placa: "OPL-7B88",
    escola: "Escola Municipal Anísio Teixeira",
    turno: "Tarde",
    dias: "Segunda a sexta",
    vagas: 36,
    paradas: [
      { nome: "Cancelas", horaIda: "12:10", horaVolta: "17:55" },
      { nome: "Barreiro do Meio", horaIda: "12:22", horaVolta: "17:44" },
      { nome: "Alto do Cruzeiro", horaIda: "12:35", horaVolta: "17:30" },
      { nome: "Escola Anísio Teixeira", horaIda: "12:50", horaVolta: "17:15" },
    ],
  },
  {
    id: "l3",
    nome: "Linha 03 — Pedra Branca / Sede",
    motorista: "Antônio Ferreira",
    placa: "MRT-5D02",
    escola: "Colégio Municipal de Irará",
    turno: "Manhã",
    dias: "Segunda a sexta",
    vagas: 40,
    paradas: [
      { nome: "Pedra Branca", horaIda: "05:50", horaVolta: "12:45" },
      { nome: "Sítio Novo", horaIda: "06:05", horaVolta: "12:30" },
      { nome: "Cajueiro", horaIda: "06:18", horaVolta: "12:18" },
      { nome: "Rua Nova (Sede)", horaIda: "06:35", horaVolta: "12:05" },
      { nome: "Colégio Municipal de Irará", horaIda: "06:50", horaVolta: "11:55" },
    ],
  },
  {
    id: "l4",
    nome: "Linha 04 — Água Fria / Irará",
    motorista: "Edvaldo Souza",
    placa: "HGT-9A45",
    escola: "Centro Educacional Irará",
    turno: "Noite",
    dias: "Segunda a quinta",
    vagas: 44,
    paradas: [
      { nome: "Entrada de Água Fria", horaIda: "17:40", horaVolta: "22:35" },
      { nome: "Riacho Seco", horaIda: "17:55", horaVolta: "22:20" },
      { nome: "Loteamento São José", horaIda: "18:10", horaVolta: "22:08" },
      { nome: "Centro Educacional Irará", horaIda: "18:25", horaVolta: "22:00" },
    ],
  },
];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export type StatusLinha = {
  rotulo: string;
  detalhe: string;
  tom: "ativo" | "proximo" | "encerrado";
  progresso: number;
};

export function statusDaLinha(linha: Linha, agora: Date): StatusLinha {
  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const primeira = linha.paradas[0]!;
  const ultima = linha.paradas[linha.paradas.length - 1]!;
  const inicio = toMinutes(primeira.horaIda);
  const fim = Math.max(...linha.paradas.map((p) => toMinutes(p.horaVolta)));

  if (minutos < inicio) {
    const faltam = inicio - minutos;
    return {
      rotulo: "Aguardando saída",
      detalhe: `Sai às ${primeira.horaIda} · em ${Math.floor(faltam / 60)}h ${faltam % 60}min`,
      tom: "proximo",
      progresso: 0,
    };
  }
  if (minutos > fim) {
    return {
      rotulo: "Itinerário encerrado",
      detalhe: `Último retorno às ${linha.paradas.reduce((a, p) => (toMinutes(p.horaVolta) > toMinutes(a) ? p.horaVolta : a), ultima.horaVolta)}`,
      tom: "encerrado",
      progresso: 100,
    };
  }

  const progresso = Math.round(((minutos - inicio) / (fim - inicio)) * 100);
  const proxima =
    linha.paradas.find((p) => toMinutes(p.horaIda) > minutos) ??
    linha.paradas.find((p) => toMinutes(p.horaVolta) > minutos);

  return {
    rotulo: "Em operação",
    detalhe: proxima
      ? `Próxima parada: ${proxima.nome}`
      : "Finalizando o itinerário do dia",
    tom: "ativo",
    progresso,
  };
}

export function formatarData(d: Date) {
  return d.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function formatarHora(d: Date) {
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}
