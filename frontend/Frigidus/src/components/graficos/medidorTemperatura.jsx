// src/components/graficos/MedidorTemperatura.jsx
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";
import "./graficos.css";

/**
 * valor: última temperatura registrada
 * escalaMin / escalaMax: início e fim do medidor
 * limiteMin / limiteMax: faixa ideal (define a cor e o status)
 */
export default function MedidorTemperatura({
  valor, escalaMin = 0, escalaMax = 50, limiteMin, limiteMax, titulo = "Última temperatura",
}) {
  const temValor = valor != null && !Number.isNaN(Number(valor));
  const temFaixa = limiteMin != null && limiteMax != null;
  const ok = !temFaixa || (valor >= limiteMin && valor <= limiteMax);
  const cor = ok ? "#38bdf8" : "#f87171";

  return (
    <section className="grafico-card">
      <header className="grafico-cabecalho">
        <h3 className="grafico-titulo">{titulo}</h3>
      </header>

      {!temValor ? (
        <div className="grafico-vazio">Sem leitura recente.</div>
      ) : (
        <div className="medidor">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={[{ valor: Number(valor) }]} innerRadius="72%" outerRadius="100%"
              startAngle={210} endAngle={-30} barSize={16}>
              <PolarAngleAxis type="number" domain={[escalaMin, escalaMax]} tick={false} angleAxisId={0} />
              <RadialBar dataKey="valor" cornerRadius={8} fill={cor}
                background={{ fill: "#132a43" }} angleAxisId={0} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="medidor-centro">
            <div className="medidor-valor">{Number(valor).toFixed(1)}<sup>°C</sup></div>
            {temFaixa && (
              <span className={`medidor-status ${ok ? "ok" : "alerta"}`}>
                {ok ? "Dentro do limite" : "Fora do limite"}
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
