import{nb,esc}from"../core/dom.js";import{faqHtml,accItem,stepper,tile}from"../core/shell.js";import{CATALOG,hasPrice,priceHtml,buyHtml}from"../core/catalog.js";const D=window.ISU,PC=D.productCommon;export const P=D.products.protein,K=D.products.creatine;const num=s=>parseFloat(String(s).replace(",","."));const sect=(cls,title,html)=>`<section class="sec ${cls}"><div class="wrap sec-grid"><h2 class="h2 sec-title">${nb(title)}</h2><div class="sec-body">${html}</div></div></section>`;const folds=list=>`<section class="sec sec-folds"><div class="wrap acc acc-big">${list.map(([title,hint,cls,html],i)=>accItem(title,`<div class="sec-body ${cls}">${html}</div>`,"fold-"+i,{hint})).join("")}</div></section>`;const bigs=list=>`<div class="bigs wrap">${list.map(([a,b])=>`<p class="big"><b>${nb(a)}</b><span>${nb(b)}</span></p>`).join("")}</div>`;const steps=list=>`<ol class="steps">${list.map(([n,a,b])=>`<li><i aria-hidden="true">${n}</i><b>${nb(a)}</b><span>${nb(b)}</span></li>`).join("")}</ol>`;const table=(rows,head="")=>`<table class="tbl">${head}<tbody>${rows.map(([a,b])=>`<tr><th scope="row">${nb(a)}</th><td>${nb(b)}</td></tr>`).join("")}</tbody></table>`;const delivery=()=>sect("sec-pay",PC.payTitle,`<p class="lead">${nb(PC.payText)}</p><p>${nb(PC.payText2)}</p><a class="btn btn-line" href="${PC.payLink[1]}"><span>${PC.payLink[0]}</span></a>`);const other=keys=>`<section class="sec sec-more"><div class="wrap"><h2 class="h3">${nb(D.home.productsTitle)}</h2><div class="more">${CATALOG.filter(p=>keys(p)).map(p=>`<a class="more-card" href="${p.href}">${tile(p.key)}<span><b>${nb(p.full)}</b>${priceHtml(p)}</span></a>`).join("")}</div></div></section>`;const hero=({line,h1,type,word,text,choose,item:item2,long})=>`
  <section class="pdp" aria-label="${esc(h1)}">
    <div class="fields" aria-hidden="true"></div>
    <div class="pdp-word giant" aria-hidden="true"><span>${word}</span></div>
    <canvas class="gl" aria-hidden="true"></canvas>
    <img class="pdp-photo" alt="${esc(h1)}" width="274" height="420">
    <div class="grab" aria-hidden="true"></div>
    <a class="pdp-back link-btn" href="shop.html">${PC.back}</a>
    <button class="btn btn-line pdp-label" type="button" data-label-open><span>Посмотреть этикетку</span></button>
    <div class="buy">
      <p class="kicker">${line}</p>
      <h1 class="h1${long?" is-long":""}">${nb(h1)}</h1>
      <p class="buy-type">${nb(type)}</p>
      <p class="buy-text" data-text>${text}</p>
      ${choose}
      <div class="buy-row">${priceHtml(item2)}${hasPrice(item2)?stepper(1,"x",h1):""}</div>
      ${buyHtml(item2,"btn-buy btn-wide",'data-qty="1"')}
      <p class="buy-note">${nb(PC.deliveryHint)}</p>
    </div>
  </section>`;const bar=(name,choose,item2)=>`
  <div class="bar" aria-label="${PC.buy}" role="region"><div class="wrap bar-in">
    <div class="bar-name"><b>${nb(name)}</b><span data-bar-var></span></div>${choose}
    ${priceHtml(item2)}${buyHtml(item2,"btn-fill",'data-qty="1"')}</div></div>`;const item=key=>CATALOG.find(p=>p.key===key);const gallery=()=>`<section class="sec sec-gal" aria-label="Фото"><div class="wrap gal" data-gallery></div></section>`;export const galleryHtml=list=>list.map((g,i)=>`<button class="gal-i" type="button" data-photo="${i}" aria-label="Увеличить: ${esc(g.name)}"><img src="${g.small}" alt="${esc(g.alt)}" loading="lazy" width="720" height="720"></button>`).join("");export const labelView=()=>`<div class="lv" role="dialog" aria-modal="true" aria-label="Этикетка" hidden>
  <div class="lv-slot"></div>
  <button class="icon-btn lv-x" type="button" data-label-close aria-label="Закрыть"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
  <div class="lv-zoom"><button class="icon-btn" type="button" data-zoom="-1" aria-label="Мельче">−</button><button class="icon-btn" type="button" data-zoom="1" aria-label="Крупнее">+</button></div></div>`;export function proteinHtml(f){const S=P.sections,max=Math.max(...S.amino.map(a=>num(a[1])));const opts=cls=>`<div class="flv ${cls}" role="group" aria-label="${P.flavourLabel}">${P.flavours.map(x=>`<button type="button" data-flavour="${x.name}" aria-pressed="${x===f}"><i style="background:${x.splash}"></i>${x.name}</button>`).join("")}</div>`;return`<main id="main">
    ${hero({line:P.line,h1:P.name,type:`${P.type} · ${P.format} · ${P.servings} ${P.servingsLabel}`,word:f.name,text:"",item:item(f.key),choose:`<p class="buy-label">${P.flavourLabel} <b data-fname>${f.name}</b></p>${opts("")}`})}
    <div class="light">
      ${bigs([P.stats[0],[S.bcaa.total,S.bcaa.kicker],[`${P.servings}`,P.servingsLabel],P.stats[1]])}
      ${gallery()}
      ${folds([["Состав",S.allergensTitle,"sec-comp",`<div class="two"><div><h3 class="h4"><span>${S.compositionLabel}</span><span data-fname>${f.name}</span></h3><p data-comp></p></div>
        <div><h3 class="h4">${S.allergensTitle}</h3><p>${nb(S.allergens)}</p><p>${nb(S.storage)}</p></div></div>
        <button class="btn btn-line" type="button" data-label-open><span>Посмотреть этикетку</span></button>`],[S.nutritionTitle,S.nutritionTabs.join(" · "),"sec-nut",`<div class="tabs" role="tablist">${S.nutritionTabs.map((t,i)=>`<button type="button" role="tab" id="nt${i}" aria-controls="np" aria-selected="${!i}" tabindex="${i?-1:0}" data-tab="${i}">${nb(t)}</button>`).join("")}</div>
        <div id="np" role="tabpanel" aria-labelledby="nt0">${table(S.nutrition.rows.map((r,i)=>[r,S.nutrition.portion[i]]))}</div><p class="note">${nb(S.nutritionNote)}</p>`],[S.howTitle,"","sec-how",`${steps(S.how)}<p>${nb(S.howNote)}</p><p class="note">${nb(S.legal)}</p>`]])}
      <section class="sec sec-amino"><div class="wrap"><h2 class="h2">${nb(S.aminoTitle)}</h2>
        <div class="amino-grid"><div class="bcaa"><p class="kicker">${nb(S.bcaa.kicker)}</p><p class="bcaa-n">${nb(S.bcaa.total)}</p><p>${nb(S.bcaa.text)}</p>
          <ul>${S.bcaa.items.map(([a,b])=>`<li style="flex:${num(a)}"><b>${nb(a)}</b><span>${b}</span></li>`).join("")}</ul></div>
        <ul class="amino">${S.amino.map(([a,b])=>`<li style="--v:${num(b)/max}" class="${["Валин","Лейцин","Изолейцин"].includes(a)?"is-b":""}"><span>${nb(a)}</span><b>${nb(b)}</b><i aria-hidden="true"></i></li>`).join("")}</ul></div>
        <p class="note">${nb(S.aminoNote)}</p></div></section>
      ${sect("sec-faq",S.faqTitle,faqHtml(S.faq,"pf"))}
      ${delivery()}
      ${other(p=>p.id!=="protein")}
    </div>
    ${bar(P.name,opts("flv-s"),item(f.key))}
  </main>${labelView()}`}export function creatineHtml(){const S=K.sections;const tastes=`<p class="buy-label">${K.setLabel}</p><ul class="tastes">${K.tastes.map(t=>`<li><i style="background:${t.colour}"></i>${t.name}</li>`).join("")}</ul>`;return`<main id="main">
    ${hero({line:K.line,h1:K.title,type:`${K.type} · ${K.format}`,word:"Креатин",text:nb(K.card),item:item("creatine"),choose:tastes})}
    <div class="light">
      ${bigs(K.stats)}
      ${gallery()}
      ${folds([[S.composition,`Пищевая ценность · ${S.storageTitle}`,"sec-comp",`<div class="two"><div><h3 class="h4">${S.compositionTitle}</h3><p>${nb(S.compositionText)}</p></div><div><h3 class="h4">${S.storageTitle}</h3><p>${nb(S.storage)}</p></div></div>
        ${table(S.nutrition)}<p class="note">${nb(S.nutritionNote)}</p><button class="btn btn-line" type="button" data-label-open><span>Посмотреть этикетку</span></button>`],[S.howTitle,S.contraTitle,"sec-how",`${steps(S.how)}<p>${nb(S.howNote)}</p><h3 class="h4">${S.contraTitle}</h3><p>${nb(S.contra)}</p><p class="note">${nb(S.legal)}</p>`]])}
      ${sect("sec-faq",S.faqTitle,faqHtml(S.faq,"kf"))}
      ${delivery()}
      ${other(p=>p.id!=="creatine")}
    </div>
    ${bar(K.name,"",item("creatine"))}
  </main>${labelView()}`}export function vitaminHtml(v){const[h0,h1,h2]=v.tableHead,info=list=>list.map(([t,x])=>`<div><h3 class="h4">${t}</h3><p>${nb(x)}</p></div>`).join("");return`<main id="main">
    ${hero({line:v.line,h1:v.name,type:v.card,word:v.giant,text:nb(v.legalTop),item:item(v.id),long:v.name.length>14,choose:`<ul class="buy-facts">${v.stats.slice(1).map(([a,b])=>`<li><b>${nb(a)}</b> ${nb(b)}</li>`).join("")}</ul>`})}
    <div class="light">
      ${bigs(v.stats)}
      ${gallery()}
      <section class="sec sec-vit"><div class="wrap"><h2 class="h2">${nb(v.tableTitle)}</h2>
        <table class="vit ${v.table.length>6?"vit-many":"vit-few"}"><thead><tr><th scope="col">${nb(h0)}</th><th scope="col">${nb(h1)}</th><th scope="col">${nb(h2)}</th></tr></thead>
          <tbody>${v.table.map(([a,b,c])=>`<tr><th scope="row">${nb(a)}</th><td>${nb(b)}</td><td>${nb(c)}</td></tr>`).join("")}</tbody></table>
        ${v.notes.map(n=>`<p class="note">${nb(n)}</p>`).join("")}</div></section>
      ${folds([["Состав","","sec-comp",`<p>${nb(v.composition)}</p><button class="btn btn-line" type="button" data-label-open><span>Посмотреть этикетку</span></button>`],["Рекомендации по применению","Область применения · Противопоказания","sec-use",`<p class="lead">${nb(v.usage)}</p><div class="two">${info([["Область применения",v.purpose],["Противопоказания",v.contra]])}</div>`],["Пищевая ценность","Форма выпуска · Условия хранения · Документы · Изготовитель","sec-info",`<p>${nb(v.nutrition)}</p><div class="two">${info([["Форма выпуска",v.form],["Условия хранения",v.storage],["Документы",v.docs],["Изготовитель",v.maker]])}</div><p class="warn">${nb(v.legalTop)}</p>`]])}
      ${delivery()}
      ${other(p=>p.id!==v.id)}
    </div>
    ${bar(v.name,"",item(v.id))}
  </main>${labelView()}`}export const nutritionTable=i=>table(P.sections.nutrition.rows.map((r,n)=>[r,(i?P.sections.nutrition.per100:P.sections.nutrition.portion)[n]]));
