import { HERO, LIBS, PROJECT, CHIPS, type Lib, type Stats } from './content'

const ext = (e?: boolean) => (e ? ' target="_blank" rel="noopener"' : '')
const isExt = (u: string) => /^https?:/.test(u)

function card(l: Lib): string {
  const go = [
    `<a href="${l.url}"${ext(isExt(l.url))}>${l.primaryLabel}</a>`,
    ...l.links.map(k => `<a class="src" href="${k.url}"${ext(k.external)}>${k.label}</a>`),
  ].join('')
  return `<div class="card${l.flagship ? ' flagship' : ''}"><span class="tech">${l.tech}</span>` +
    `<h3><a class="stretch" href="${l.url}"${ext(isExt(l.url))}>${l.name}</a></h3><p>${l.blurb}</p><div class="go">${go}</div></div>`
}

/** The whole page body, as plain HTML. Cathode islands mount over #term and #libs. */
export function renderPage(st: Stats): string {
  const heroLinks = HERO.links.map(l => `<a href="${l.url}"${ext(l.external)}>${l.label}</a>`).join('\n        ')
  const chips = CHIPS.map(([label, slug]) => `<a href="/fiddles/#${slug}">${label}</a>`).join('\n        ')
  return `
  <header class="hero">
    <div class="crt">
      <div class="prompt">brady@house:~ $ whoami</div>
      <h1>${HERO.name}</h1>
      <div class="role">${HERO.role}<span class="cursor"></span></div>
      <p class="tag">${HERO.tag}</p>
      <div class="links">
        ${heroLinks}
      </div>
      <div id="term" class="island" role="region" aria-label="Interactive terminal — type help"></div>
    </div>
  </header>

  <main class="wrap">
    <section class="sec">
      <h2>Libraries</h2>
      <div id="libs"><div class="grid">${LIBS.map(card).join('')}</div></div>
    </section>

    <section class="sec">
      <h2>By the numbers</h2>
      <div id="stats"><dl class="stats">
        <div><dt>fiddles in the gallery</dt><dd>${st.total}</dd></div>
        <div><dt>run live in the browser</dt><dd>${st.live}</dd></div>
        <div><dt>frameworks &amp; languages</dt><dd>${st.frameworks}</dd></div>
        <div><dt>npm libraries</dt><dd>${st.libs}</dd></div>
      </dl></div>
    </section>

    <section class="sec">
      <h2>Latest Projects</h2>
      <div id="projects"><div class="feature">
        <a class="feature-shot" href="${PROJECT.live}" target="_blank" rel="noopener" style="background-image:url(${PROJECT.shot})" aria-label="${PROJECT.name} screenshot"></a>
        <div class="feature-body">
          <span class="tech">${PROJECT.tech}</span>
          <h3><a href="${PROJECT.live}" target="_blank" rel="noopener">${PROJECT.name}</a></h3>
          <p>${PROJECT.blurb}</p>
          <div class="go"><a href="${PROJECT.live}" target="_blank" rel="noopener">live →</a><a class="src" href="${PROJECT.source}" target="_blank" rel="noopener">source</a></div>
        </div>
      </div></div>
    </section>

    <section class="sec">
      <h2>Earlier explorations</h2>
      <p class="browse"><a href="/fiddles/">▸ browse all ${st.total} fiddles — interactive gallery →</a></p>
      <div class="chips">
        ${chips}
      </div>
      <p class="note">// a decade of "build to learn" — full archive lives in <a href="https://github.com/bradyhouse/house" target="_blank" rel="noopener">bradyhouse/house</a></p>
    </section>
  </main>

  <footer class="wrap">
    <span>© ${HERO.name} — ${HERO.role}</span>
    <span><a href="https://github.com/bradyhouse" target="_blank" rel="noopener">github.com/bradyhouse</a> · <a href="mailto:bradyhouse@gmail.com">bradyhouse@gmail.com</a></span>
  </footer>`
}
