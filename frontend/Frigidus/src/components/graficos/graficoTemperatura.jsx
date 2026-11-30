// src/components/graficos/GraficoTemperatura.jsx
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  ReferenceArea, ResponsiveContainer,
} from "recharts";
import "./graficos.css";

function DicaTemperatura({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="grafico-tooltip">
      <small>{label}</small>
      <strong>{Number(payload[0].value).toFixed(1)} °C</strong>
    </div>
  );
}

/**
 * dados: [{ hora: "10:00", temperatura: 24.5 }, ...]
 * limiteMin / limiteMax: faixa ideal (opcional) – aparece como faixa verde no fundo
 */
export default function GraficoTemperatura({
  dados = [], limiteMin, limiteMax, titulo = "Temperatura ao longo do tempo",
}) {
  const temFaixa = limiteMin != null && limiteMax != null;

  return (
    <section className="grafico-card">
      <header className="grafico-cabecalho">
        <h3 className="grafico-titulo">{titulo}</h3>
        {temFaixa && <p className="grafico-sub">Faixa ideal: {limiteMin} °C a {limiteMax} °C</p>}
      </header>

      {dados.length === 0 ? (
        <div className="grafico-vazio">Ainda não há leituras.<br />Elas aparecem aqui assim que o sensor enviar dados.</div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={dados} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e3a50" strokeDasharray="3 6" vertical={false} />
            <XAxis dataKey="hora" stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis
              stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} unit="°"
              domain={[(min) => Math.floor(min - 2), (max) => Math.ceil(max + 2)]}
            />
            {temFaixa && (
              <ReferenceArea y1={limiteMin} y2={limiteMax} fill="#2dd4bf" fillOpacity={0.08}
                stroke="#2dd4bf" strokeOpacity={0.35} strokeDasharray="4 4" ifOverflow="extendDomain" />
            )}
            <Tooltip content={<DicaTemperatura />} cursor={{ stroke: "#38bdf8", strokeOpacity: 0.3 }} />
            <Area type="monotone" dataKey="temperatura" stroke="#38bdf8" strokeWidth={2.5}
              fill="url(#gradTemp)" dot={false} activeDot={{ r: 5, fill: "#38bdf8", stroke: "#07121f", strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
