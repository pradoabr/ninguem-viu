import { MUNDOS } from "../pensadores/mundos"
import type { Mundo } from "../pensadores/tipos"
import { semViuva } from "../util/texto"

export const rotulos = (mundo: Mundo) =>
  mundo === "creditos" ? ["O que defendia:", "Quem discordou:"] : ["Na carta:", "Outro jeito de ver:"]

export function TextoEscondido({ mundo }: { mundo: Mundo }) {
  const { FRASES, ACHADOS } = MUNDOS[mundo]
  const ROT = rotulos(mundo)

  return (
    <section className="nv-so-leitor" aria-label="Texto do caminho">
      {[
        ...FRASES.map((f) => ({ d: f.d + (f.p ?? 0) / 1e3, t: f.texto, l: [f.sub ?? "", f.carta ?? ""] })),
        ...ACHADOS.map((x) => ({
          d: x.d + (x.p ?? 0) / 1e3,
          t: x.titulo,
          l: [x.texto[0], `${ROT[0]} ${x.texto[1]}`, `${ROT[1]} ${x.outro}`, x.fonte],
        })),
      ]
        .sort((x, y) => x.d - y.d)
        .map((x) => (
          <div key={x.d + x.t}>
            <span role="heading" aria-level={2}>
              {x.t}
            </span>
            {x.l.filter(Boolean).map((y) => (
              <span key={y}>{y} </span>
            ))}
          </div>
        ))}
    </section>
  )
}

export function TextoCorrido({ mundo }: { mundo: Mundo }) {
  const { FRASES, ACHADOS } = MUNDOS[mundo]
  const ROT = rotulos(mundo)

  return (
    <section className="nv-texto" tabIndex={-1} aria-label="Texto do caminho">
      {[
        ...FRASES.map((f) => ({ d: f.d + (f.p ?? 0) / 1e3, f, x: null })),
        ...ACHADOS.map((x) => ({ d: x.d + (x.p ?? 0) / 1e3, f: null, x })),
      ]
        .sort((m, n) => m.d - n.d)
        .map(({ f, x }) =>
          f ? (
            <h2 key={f.texto}>
              {semViuva(f.texto)}
              {f.sub && <small>{semViuva(f.sub)}</small>}
              {f.carta && <em className="nv-linha">{semViuva(`“${f.carta}”`)}</em>}
            </h2>
          ) : (
            x && (
              <div key={x.nome}>
                <h3>{semViuva(x.titulo)}</h3>
                {x.texto.map((q, i) => (
                  <p key={q}>
                    {i > 0 && <b className="nv-rotulo">{ROT[0]} </b>}
                    {semViuva(q)}
                  </p>
                ))}
                <p className="nv-outro">
                  <b>{ROT[1]}</b> {semViuva(x.outro)}
                </p>
                <cite>{semViuva(x.fonte)}</cite>
              </div>
            )
          ),
        )}
    </section>
  )
}
