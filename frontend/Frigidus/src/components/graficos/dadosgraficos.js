// src/components/graficos/dadosgraficos.js
// Converte o que a API devolve (/ambientes e /leituras) no formato que os gráficos esperam.
// Nomes de campo conforme o Swagger da API Frigidus (Listar_Ambiente e Listar_Leitura).

const CHAVES = {
  ambienteId: ["id_ambiente"],
  ambienteNome: ["sala"],
  limiteMin: ["temperatura_min"],
  limiteMax: ["temperatura_max"],
  leituraAmbiente: ["id_ambiente"],
  leituraData: ["data_hora"],
};

const pegar = (obj, chaves) => {
  for (const c of chaves) if (obj && obj[c] !== undefined && obj[c] !== null) return obj[c];
  return undefined;
};
const num = (v) => (v === null || v === undefined || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));

function normalizarAmbiente(a) {
  return {
    id: String(pegar(a, CHAVES.ambienteId) ?? ""),
    nome: pegar(a, CHAVES.ambienteNome) ?? "Ambiente",
    min: num(pegar(a, CHAVES.limiteMin)),
    max: num(pegar(a, CHAVES.limiteMax)),
  };
}

function normalizarLeitura(l) {
  const bruto = pegar(l, CHAVES.leituraData);
  const data = bruto ? new Date(bruto) : null;
  return {
    ambienteId: String(pegar(l, CHAVES.leituraAmbiente) ?? ""),
    temperatura: num(l.temperatura),
    umidade: num(l.umidade),
    data: data && !Number.isNaN(data.getTime()) ? data : null,
  };
}

const formatar = (data) =>
  data.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

const rotulo = (l, i) => (l.data ? formatar(l.data) : `#${i + 1}`);

export function prepararGraficos(
  ambientesBrutos = [],
  leiturasBrutas = [],
  filtro = "todos",
  amostrasAoVivo = []
) {
  const ambientes = ambientesBrutos.map(normalizarAmbiente);
  const achar = (id) => ambientes.find((a) => a.id === id);

  const historico = leiturasBrutas.map(normalizarLeitura).filter((l) => l.temperatura !== null);
  if (historico.length && historico.every((l) => l.data)) historico.sort((a, b) => a.data - b.data);
  const leiturasMqtt = amostrasAoVivo
    .map((amostra) => ({
      ambienteId: "",
      temperatura: num(amostra.temperatura),
      umidade: num(amostra.umidade),
      data: amostra.data ? new Date(amostra.data) : new Date(),
    }))
    .filter((l) => l.temperatura !== null || l.umidade !== null);
  const leituras = [...historico, ...leiturasMqtt].sort(
    (a, b) => (a.data?.getTime() ?? 0) - (b.data?.getTime() ?? 0)
  );
  const temperaturaMqtt = [...leiturasMqtt].reverse().find((l) => l.temperatura !== null)?.temperatura ?? null;

  // Linha do tempo (últimas 20 leituras, do ambiente escolhido ou de todos)
  const selecionado = filtro !== "todos" ? achar(filtro) : null;
  const leiturasDaSerie = selecionado
    ? historico.filter((l) => l.ambienteId === selecionado.id)
    : leituras;
  const daSerie = leiturasDaSerie.slice(-20);
  const serie = daSerie.map((l, i) => ({ hora: rotulo(l, i), temperatura: l.temperatura, umidade: l.umidade }));

  // Última leitura de cada ambiente
  const ultimas = ambientes
    .map((a) => ({ a, ult: [...historico].reverse().find((l) => l.ambienteId === a.id) }))
    .filter((x) => x.ult);

  const porAmbiente = ultimas.map(({ a, ult }) => ({
    nome: a.nome, temperatura: ult.temperatura, min: a.min, max: a.max,
  }));
  if (temperaturaMqtt !== null && filtro === "todos") {
    porAmbiente.push({
      nome: "Sensor MQTT",
      temperatura: temperaturaMqtt,
      min: null,
      max: null,
    });
  }

  // Alertas: ambientes cuja última leitura está fora do limite cadastrado
  const alertas = ultimas
    .filter(({ a, ult }) => a.min != null && a.max != null && (ult.temperatura < a.min || ult.temperatura > a.max))
    .map(({ a, ult }) => ({
      nome: a.nome,
      temperatura: ult.temperatura,
      min: a.min,
      max: a.max,
      tipo: ult.temperatura > a.max ? "acima" : "abaixo",
      quando: ult.data ? formatar(ult.data) : null,
    }));

  // Medidor: última leitura geral e o limite do ambiente dela
  const ultimaLeitura = [...leituras].reverse().find((l) => l.temperatura !== null);
  const ambUltima = ultimaLeitura ? achar(ultimaLeitura.ambienteId) : null;
  const valor = ultimaLeitura?.temperatura ?? null;
  const ref = [valor, ambUltima?.min, ambUltima?.max].filter((v) => v != null);
  const escala = ref.length
    ? { min: Math.floor(Math.min(...ref) - 10), max: Math.ceil(Math.max(...ref) + 10) }
    : { min: 0, max: 50 };

  return {
    ambientes,
    serie,
    porAmbiente,
    alertas,
    temLeituras: historico.length > 0,
    limitesSerie: { min: selecionado?.min ?? null, max: selecionado?.max ?? null },
    medidor: { valor, min: ambUltima?.min ?? null, max: ambUltima?.max ?? null, escala },
  };
}
