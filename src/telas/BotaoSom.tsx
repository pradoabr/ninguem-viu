export const BotaoSom = ({ ligado, alterna }: { ligado: boolean; alterna: () => void }) => (
  <button
    className="nv-som"
    onClick={alterna}
    aria-label={ligado ? "Desligar o som" : "Ligar o som"}
    title={ligado ? "Desligar o som" : "Ligar o som"}
  >
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 12.6V19.4H9.6L16 24.8V7.2L9.6 12.6Z" />
      {ligado ? <path d="M20 12.2Q22.6 16 20 19.8M23.4 9Q28.2 16 23.4 23" /> : <path d="M21 12.4L28 19.6M28 12.4L21 19.6" />}
    </svg>
  </button>
)
