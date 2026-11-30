// src/components/graficos/alertasLimite.jsx
import { MdWarningAmber, MdCheckCircle } from "react-icons/md";

const base = {
  display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "24px",
  padding: "16px 18px", borderRadius: "12px", fontSize: "14px", lineHeight: 1.6,
};
const estilos = {
  ok: { ...base, alignItems: "center", border: "1px solid #14532d", background: "rgba(34,197,94,0.08)", color: "#86efac" },
  alerta: { ...base, border: "1px solid #7f1d35", background: "rgba(127,29,53,0.18)", color: "#fda4af" },
  titulo: { margin: "0 0 6px", fontSize: "15px", fontWeight: "bold", color: "#fecdd3" },
  lista: { margin: 0, paddingLeft: "18px" },
};

/**
 * alertas: [{ nome, temperatura, min, max, tipo: "acima" | "abaixo", quando }]
 * temLeituras: só mostra algo quando já existe pelo menos uma leitura
 */
export default function AlertasLimite({ alertas = [], temLeituras = false }) {
  if (!temLeituras) return null;

  if (alertas.length === 0) {
    return (
      <div style={estilos.ok}>
        <MdCheckCircle size={22} />
        <span>Todos os ambientes estão dentro do limite de temperatura.</span>
      </div>
    );
  }

  return (
    <div role="alert" style={estilos.alerta}>
      <MdWarningAmber size={24} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <p style={estilos.titulo}>
          {alertas.length === 1 ? "1 ambiente fora do limite" : `${alertas.length} ambientes fora do limite`}
        </p>
        <ul style={estilos.lista}>
          {alertas.map((a) => {
            const diferenca = (a.tipo === "acima" ? a.temperatura - a.max : a.min - a.temperatura).toFixed(1);
            const limite = a.tipo === "acima" ? a.max : a.min;
            return (
              <li key={a.nome}>
                <strong>{a.nome}</strong> está em {a.temperatura.toFixed(1)} °C, {diferenca} °C{" "}
                {a.tipo === "acima" ? "acima do máximo" : "abaixo do mínimo"} ({limite} °C)
                {a.quando ? ` · leitura de ${a.quando}` : ""}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
