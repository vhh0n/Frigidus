// src/components/graficos/graficoUmidade.jsx
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import "./graficos.css";

const COR = "#818cf8";

function DicaUmidade({ active, payload, label }) {
  if (!active || !payload?.length || payload[0].value == null) return null;
  return (
    <div className="grafico-tooltip">
      <small>{label}</small>
      <strong>{Number(payload[0].value).toFixed(1)} %</strong>
    </div>
  );
}

/** dados: [{ hora: "10:00", umidade: 60 }, ...] */
export default function GraficoUmidade({ dados = [], titulo = "Umidade ao longo do tempo" }) {
  const semDados = dados.length === 0 || dados.every((d) => d.umidade == null);

  return (
    <section className="grafico-card">
      <header className="grafico-cabecalho">
        <h3 className="grafico-titulo">{titulo}</h3>
        <p className="grafico-sub">Umidade relativa do ar (%)</p>
      </header>

      {semDados ? (
        <div className="grafico-vazio">Ainda não há leituras de umidade.</div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={dados} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="gradUmidade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COR} stopOpacity={0.4} />
                <stop offset="100%" stopColor={COR} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e3a50" strokeDasharray="3 6" vertical={false} />
            <XAxis dataKey="hora" stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} unit="%" domain={[0, 100]} />
            <Tooltip content={<DicaUmidade />} cursor={{ stroke: COR, strokeOpacity: 0.3 }} />
            <Area type="monotone" dataKey="umidade" stroke={COR} strokeWidth={2.5} fill="url(#gradUmidade)"
              dot={false} connectNulls activeDot={{ r: 5, fill: COR, stroke: "#07121f", strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
