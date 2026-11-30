// src/components/graficos/atualizacaoAutomatica.jsx
// Hook + seletor para atualizar os dados sozinho no intervalo que a pessoa escolher.
// A escolha fica salva no navegador, então vale para todas as páginas.
import { useEffect, useRef, useState } from "react";
import { MdAutorenew } from "react-icons/md";

export const OPCOES_INTERVALO = [
  { valor: 0, rotulo: "Desligada" },
  { valor: 10, rotulo: "A cada 10 segundos" },
  { valor: 30, rotulo: "A cada 30 segundos" },
  { valor: 60, rotulo: "A cada 1 minuto" },
  { valor: 300, rotulo: "A cada 5 minutos" },
];

const CHAVE = "frigidus_intervalo_atualizacao";

function lerSalvo(padrao) {
  try {
    const salvo = localStorage.getItem(CHAVE);
    const valor = Number(salvo);
    return salvo !== null && OPCOES_INTERVALO.some((o) => o.valor === valor) ? valor : padrao;
  } catch {
    return padrao;
  }
}

/**
 * buscar: função que carrega os dados. É chamada com `true` (modo silencioso)
 * a cada ciclo, para a tela não piscar "carregando".
 * Retorna [intervaloEmSegundos, trocarIntervalo].
 */
export function useAtualizacaoAutomatica(buscar, padrao = 30) {
  const [intervalo, setIntervaloState] = useState(() => lerSalvo(padrao));
  const buscarRef = useRef(buscar);

  useEffect(() => {
    buscarRef.current = buscar;
  });

  useEffect(() => {
    if (!intervalo) return undefined;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") buscarRef.current(true);
    }, intervalo * 1000);
    return () => clearInterval(id);
  }, [intervalo]);

  function setIntervalo(valor) {
    setIntervaloState(valor);
    try {
      localStorage.setItem(CHAVE, String(valor));
    } catch {
      /* sem armazenamento disponível: a escolha vale só nesta sessão */
    }
  }

  return [intervalo, setIntervalo];
}

const estilos = {
  caixa: { display: "inline-flex", alignItems: "center", gap: "8px", flexWrap: "wrap" },
  select: {
    padding: "9px 12px", borderRadius: "8px", fontSize: "13px",
    border: "1px solid #28516b", background: "#102b3e", color: "#7dd3fc", cursor: "pointer",
  },
  texto: { fontSize: "12px", color: "#94a3b8" },
};

export default function SeletorAtualizacao({ intervalo, onChange, ultimaAtualizacao }) {
  return (
    <div style={estilos.caixa}>
      <MdAutorenew size={18} color="#7dd3fc" aria-hidden="true" />
      <select
        value={intervalo}
        onChange={(e) => onChange(Number(e.target.value))}
        style={estilos.select}
        aria-label="Intervalo de atualização automática"
      >
        {OPCOES_INTERVALO.map((o) => (
          <option key={o.valor} value={o.valor}>{o.rotulo}</option>
        ))}
      </select>
      {ultimaAtualizacao && (
        <span style={estilos.texto}>
          Atualizado às {ultimaAtualizacao.toLocaleTimeString("pt-BR")}
        </span>
      )}
    </div>
  );
}
