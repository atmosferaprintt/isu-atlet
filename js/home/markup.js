import{nb,esc}from"../core/dom.js";import{logoSvg,signatureImg}from"../core/brand.js";import{faqHtml}from"../core/shell.js";import{albumHtml}from"./album.js";import{CATALOG,LOOK,CUT,priceHtml,buyHtml}from"../core/catalog.js";const D=window.ISU,H=D.home,P=D.products.protein;const A="shared/img/athlete/",ISLAM=`srcset="${A}islam-user-1400.webp 1067w, ${A}islam-user.webp 1753w" src="${A}islam-user-1400.webp" width="1753" height="2300" decoding="sync"`;const product=(p,i)=>`
  <article class="prod${LOOK[p.key].ink?" is-ink":""}" data-key="${p.key}" style="--i:${i}">
    <div class="prod-field"></div>
    <div class="prod-word giant" aria-hidden="true"><span>${p.word}</span></div>
    <img class="prod-photo" src="${CUT(p.key)}" alt="${esc(p.full)}" width="272" height="440" loading="lazy">
    <div class="prod-panel">
      <p class="tag">${nb(p.tag)}</p>
      <h3 class="h2${p.long?" is-long":""}">${nb(p.name)}</h3>
      <p class="prod-text">${esc(p.text).replace(/\n/g,"<br> ")}</p>
      ${p.tastes?`<ul class="tastes">${p.tastes.map(t=>`<li><i style="background:${t.colour}"></i>${t.name}</li>`).join("")}</ul>`:""}
      <ul class="facts">${p.facts.map(f=>`<li>${nb(f)}</li>`).join("")}</ul>
      <div class="prod-buy">${priceHtml(p)}${buyHtml(p,"btn-buy")}<a class="btn btn-line" href="${p.href}"><span>Подробнее</span></a></div>
    </div>
  </article>`;export const CAPTIONS=[[P.stats[0][0],P.stats[0][1],[.617,.19,.6715,.344]],["4,5 г","BCAA",[.617,.402,.6715,.556]],["18","аминокислот",[.612,.61,.6755,.765]]];export const homeHtml=()=>`
<main id="main">
  <div class="track" id="track">
    <span class="anchor" id="story" data-at="name"></span>
    <span class="anchor" id="products" data-at="p0"></span>
    <div class="stage" id="stage">
      <div class="studio-bg" aria-hidden="true"></div>

      <section class="s-hero" aria-label="${esc(H.hero.kicker)}">
        <canvas class="letters" aria-hidden="true"></canvas>
        <div class="islam"><div class="islam-in">
          <img ${ISLAM} sizes="(max-width: 819px) 85vw, 60vw" alt="Ислам Махачев" fetchpriority="high">
          <div class="islam-shade" aria-hidden="true"></div>
        </div></div>
        <div class="hero-sig"><canvas role="img" aria-label="Islam Makhachev"></canvas></div>
        <div class="hero-floor" aria-hidden="true"></div>
        <div class="hero-lead">
          <p class="kicker">${nb(H.hero.kicker)}</p>
          <h1 class="h2">${D.brand.slogan.map(s=>`<span class="ln">${nb(s)}</span>`).join(" ")}</h1>
        </div>
        <div class="hero-cta">
          <a class="link-btn" href="${H.hero.link[1]}">${H.hero.link[0]}</a>
          <a class="btn btn-fill" href="${H.hero.cta[1]}"><span>${H.hero.cta[0]}</span></a>
        </div>
      </section>

      <section class="s-mtn" aria-label="${H.story.mountainTitle}">
        <div class="mtn"><img data-src="img/pabaku-panorama.webp" alt="${H.story.photoAlt}" width="1862" height="845"></div>
        <div class="mtn-over"><img class="mtn-front" data-src="img/pabaku-front.webp" alt="" width="1862" height="845"><div class="mtn-dark"></div></div>
        <div class="story-b">
          <div><h2 class="h1 story-mt">${nb(H.story.mountainTitle)}</h2>
          <p class="story-text">${nb(H.story.mountainText)}</p></div>
          <p class="hand"><img src="img/slogan-roots.svg" alt="${esc(H.story.quote)}" width="7176" height="1074" loading="lazy"></p>
        </div>
      </section>

      <section class="s-name" aria-label="${H.story.title}">
        <div class="veil" aria-hidden="true"></div>
        ${albumHtml()}
        <div class="story-a">
          <h2 class="story-name giant">${nb(H.story.title)}</h2>
          <p class="story-lead">${nb(H.story.text)}</p>
        </div>
        <p class="album-hint">Фото можно двигать и открывать</p>
      </section>

      <section class="s-finale" aria-label="${H.hero.h1}">
        <div class="fin-pattern" aria-hidden="true">${Array.from({length:9},()=>`<div>${Array.from({length:12},()=>logoSvg()).join("")}</div>`).join("")}</div>
        <p class="giant fin-title">${D.brand.slogan.map(s=>`<span class="ln"><span>${nb(s)}</span></span>`).join(" ")}</p>
        <div class="fin-sig">${signatureImg()}</div>
        <div class="fin-photos">${CATALOG.map(p=>`<img src="${CUT(p.key)}" alt="" width="272" height="440" loading="lazy">`).join("")}</div>
        <a class="btn btn-white fin-cta" href="${H.finalCta[1]}"><span>${H.finalCta[0]}</span></a>
      </section>

      <section class="s-label" aria-label="${P.name}">
        <div class="lab-word giant" aria-hidden="true"><span class="ln"><span>Whey</span></span><span class="ln"><span>Protein</span></span></div>
        <img class="lab-flat" src="img/label-chocolate-2048.webp" alt="Этикетка: ${P.name}" width="2048" height="601" loading="lazy">
        <div class="lab-mark" aria-hidden="true"></div>
        <div class="lab-caps">${CAPTIONS.map(([a,b])=>`<p class="cap"><b>${nb(a)}</b><span>${nb(b)}</span></p>`).join("")}</div>
      </section>

      <section class="s-products" aria-labelledby="prod-title">
        <div class="prod-head"><h2 id="prod-title" class="prod-title">${nb(H.productsTitle)}</h2>
          <nav class="prod-nav" aria-label="${H.productsTitle}">${CATALOG.map((p,i)=>`<button type="button" data-goto="p${i}">${p.nav||p.word}</button>`).join("")}</nav></div>
        ${CATALOG.map(product).join("")}
      </section>

      <canvas class="gl" aria-hidden="true"></canvas>
      <div class="grab" aria-hidden="true"></div>
      <p class="hint" aria-hidden="true"><svg viewBox="0 0 34 16" width="34" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 12C2.500 11 1 9.700 1 8.200 1 5.300 8 3 17 3s16 2.300 16 5.200c0 2.400-4.800 4.400-11.500 5"/><path d="M25 10l-4 3.200 4 2.600"/></svg>Покрути банку</p>

    </div>
  </div>

  <section class="faq" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <h2 id="faq-title" class="giant faq-title">${nb(H.faqTitle)}</h2>
      ${faqHtml(H.faq,"faq")}
    </div>
  </section>
</main>`;
