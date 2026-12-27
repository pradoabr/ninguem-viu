import { chromium } from "playwright-core"

const BASE = process.env.BASE ?? "http://localhost:4350"
const NAVEGADOR = process.env.NAVEGADOR ?? "msedge"
const MUNDOS = [
  "kant",
  "platao",
  "nietzsche",
  "sartre",
  "montaigne",
  "schopenhauer",
  "confucio",
  "maquiavel",
  "creditos",
]
const TELAS = {
  computador: { viewport: { width: 1440, height: 810 } },
  celular: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
}

const navegador = await chromium.launch({
  channel: NAVEGADOR,
  headless: true,
  args: ["--mute-audio", "--enable-gpu", "--ignore-gpu-blocklist"],
})
let falhas = 0

const confere = async (aparelho, mundo) => {
  const pagina = await navegador.newPage(TELAS[aparelho])
  const erros = []
  pagina.on("pageerror", (e) => erros.push(e.message))
  pagina.on("console", (m) => m.type() === "error" && erros.push(m.text()))
  try {
    await pagina.goto(`${BASE}/?depura&direto${mundo === "kant" ? "" : "#" + mundo}`)
    await pagina.waitForSelector(".nv-pronto", { timeout: 60000 })
    for (const metro of [80, 220, 380]) {
      await pagina.evaluate(([m, d]) => scrollTo(0, window.nv[m].paraY(d)), [mundo, metro])
      await pagina.waitForTimeout(700)
    }
    if (await pagina.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
      erros.push("a página passa da largura da tela")
    }
  } catch (e) {
    erros.push(e.message)
  }
  await pagina.close()
  falhas += erros.length ? 1 : 0
  console.log(erros.length ? "falhou" : "ok    ", aparelho, mundo, erros.slice(0, 3).join(" | "))
}

for (const aparelho of Object.keys(TELAS)) {
  for (const mundo of MUNDOS) {
    await confere(aparelho, mundo)
  }
}

await navegador.close()
process.exit(falhas ? 1 : 0)
