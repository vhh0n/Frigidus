// src/components/graficos/GraficoAmbientes.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid, ResponsiveContainer } from "recharts";
import "./graficos.css";

const COR_OK = "#2dd4bf";
const COR_ALERTA = "#f87171";
const dentroDaFaixa = (a) =>
  a.min == null || a.max == null || (a.temperatura >= a.min && a.temperatura <= a.max);

function DicaAmbiente({ active, payload }) {
  if (!active || !payload?.length) return null;
  const a = payload[0].payload;
  return (
    <div className="grafico-tooltip">
      <small>{a.nome}</small>
      <strong>{Number(a.temperatura).toFixed(1)} °C</strong>
      {a.min != null && a.max != null && (
        <small style={{ marginTop: 4 }}>Limite: {a.min} a {a.max} °C</small>
      )}
    </div>
  );
}

/**
 * dados: [{ nome: "Câmara 1", temperatura: -18, min: -22, max: -15 }, ...]
 * Barras verdes = dentro do limite, vermelhas = fora do limite.
 */
export default function GraficoAmbientes({ dados = [], titulo = "Temperatura por ambiente" }) {
  return (
    <section className="grafico-card">
      <header className="grafico-cabecalho">
        <h3 className="grafico-titulo">{titulo}</h3>
        <p className="grafico-sub">Última leitura por ambiente e sensor MQTT</p>
      </header>

      {dados.length === 0 ? (
        <div className="grafico-vazio">Nenhum ambiente com leitura ainda.</div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={Math.max(220, dados.length * 52)}>
            <BarChart data={dados} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1e3a50" strokeDasharray="3 6" horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} unit="°" />
              <YAxis type="category" dataKey="nome" stroke="#cbd5e1" tickLine={false} axisLine={false} fontSize={13} width={90} />
              <Tooltip content={<DicaAmbiente />} cursor={{ fill: "rgba(56,189,248,.06)" }} />
              <Bar dataKey="temperatura" radius={[0, 8, 8, 0]} barSize={22}>
                {dados.map((a, i) => (
                  <Cell key={`${a.nome}-${i}`} fill={dentroDaFaixa(a) ? COR_OK : COR_ALERTA} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="grafico-legenda">
            <span><i style={{ background: COR_OK }} /> Dentro do limite</span>
            <span><i style={{ background: COR_ALERTA }} /> Fora do limite</span>
          </div>
        </>
      )}
    </section>
  );
}
