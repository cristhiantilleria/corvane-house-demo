import fs from 'fs';
const dims = JSON.parse(fs.readFileSync('scripts/image-dims.json','utf8'));
const photos = JSON.parse(fs.readFileSync('scripts/photos.json','utf8'));
const alt = Object.fromEntries(photos.map(p=>[p.name,p.alt]));
const css = fs.readFileSync('src/styles.css','utf8').replace(/\n\s*/g,'\n').replace(/\/\*.*?\*\//g,'');
const W = [400,640,960,1400];
const ar = n => dims[n];
function pic(name, {sizes='100vw', eager=false, w=null, hint=null, altText=null, ratio=null}={}){
  const d = ar(name); const ws = W.filter(x=>x<=d.w);
  const set = ext => ws.map(x=>`/img/${name}-${x}.${ext} ${x}w`).join(', ');
  const h = Math.round(d.h/d.w*640);
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/img/${name}-640.jpg" width="640" height="${h}" alt="${altText??alt[name]}" ${eager?'fetchpriority="high" decoding="async"':'loading="lazy" decoding="async"'}></picture>`;
}
const LABEL = 'Corvane House — independent concept by Cristhian Tilleria. Not a real venue.';
const head = (title, desc, extra='') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="theme-color" content="#14110e"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2314110e'/%3E%3Ctext x='16' y='23' font-family='Georgia,serif' font-size='20' text-anchor='middle' fill='%23f5f0e6'%3EC%3C/text%3E%3C/svg%3E">
<link rel="preload" href="/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${extra}<style>${css}</style></head>`;
const labelBar = `<div class="label-bar" role="note"><strong>Corvane House</strong> — independent concept by Cristhian Tilleria. <strong>Not a real venue.</strong></div>`;
const evlog = `<div class="evlog" id="evlog" aria-live="polite"><h3>Analytics events (demo log)</h3><ol id="evlist"><li>No events yet. Open the form, click a tour button or submit.</li></ol></div>`;
const footer = `<footer class="site"><div class="wrap">
<div><a class="brand" href="/">Corvane House</a><p class="disclaimer">${LABEL}</p><p>A fictional events house in Brooklyn, New York, built as a reusable example of a venue inquiry page. The address, capacities, policies and availability are made up. No form data leaves your browser.</p></div>
<div><p><strong>Explore</strong></p><ul><li><a href="/#spaces">Spaces</a></li><li><a href="/#packages">Packages</a></li><li><a href="/#gallery">Gallery</a></li><li><a href="/#faq">Questions</a></li><li><a href="/#inquire">Request a tour</a></li></ul></div>
<div><details><summary>Photo credits (Pexels License)</summary><ul>${photos.map(p=>`<li>${p.photographer} — <a href="https://www.pexels.com/photo/${p.slug}-${p.id}/" rel="noopener">Pexels #${p.id}</a></li>`).join('')}<li>Fonts: Fraunces and Inter, SIL Open Font License 1.1.</li></ul></details></div>
</div></footer>`;

/* ---------- index ---------- */
const spaces = [
 ['beam-hall','The Beam Hall','140','220','Timber beams, a warm wood floor and room for a long dinner or a full ceremony. Our largest room for weddings and galas.'],
 ['atrium','The Atrium','90','140','Tall windows, daylight until evening and a clear sightline from the entrance. Suited to receptions and milestone dinners.'],
 ['loft','The Loft','60','110','A wide, quiet room with a concrete floor and clean walls. Easy to dress up for launches, dinners and private parties.'],
 ['terrace','The Terrace','50','90','A canopied rooftop deck for the warmer months, open from late spring to early fall. Pairs well with the Atrium.'],
];
const packages = [
 ['The Evening','Up to 5 hours','Up to 80','<li>One room of your choice</li><li>Tables, chairs and house linen</li><li>Venue manager on the night</li>'],
 ['The Full Day','Up to 10 hours','Up to 140','<li>One room plus a private prep room</li><li>One-hour walkthrough the week before</li><li>Venue manager and setup crew</li>'],
 ['The House','Up to 14 hours','Up to 220','<li>All four spaces, exclusive use</li><li>Load-in the day before</li><li>Planning call with our events lead</li>'],
];
const faq = [
 ['How far ahead should we ask about a date?','Most requests arrive several months out, but the form takes under two minutes and we answer shorter timelines case by case. If your date is flexible, say so in step 2.'],
 ['What happens on a tour?','About 45 minutes. You walk the rooms you are considering, see them set up as a dinner and as a standing reception, and ask anything. No commitment and nothing to prepare.'],
 ['Can we bring our own caterer?','Yes. We keep a short list of caterers who know the building, and outside caterers are welcome with a short approval step. This answer is placeholder copy for the demo.'],
 ['Is the building step-free?','The main entrance, the Atrium, the Beam Hall and the lift to the Loft are step-free. Tell us about any access needs in the notes field and we will plan around them. Placeholder copy for the demo.'],
 ['Are there sound or curfew rules?','Amplified music ends at a set time in the evening, and the Terrace has an earlier cut-off. Your tour covers the details for the room you pick. Placeholder copy for the demo.'],
 ['Can you hold a date while we decide?','Yes. After your tour we can place a short courtesy hold. Terms are written down so there are no surprises. Placeholder copy for the demo.'],
];
const gal = ['hero','g-lights','g-table','g-flowers','g-chairs','beam-hall','g-rustic','g-stair'];
const gcap = {hero:'Candlelit long table',  'g-lights':'Filament lights over timber beams','g-table':'Long table with flowers','g-flowers':'White flowers and tall candles','g-chairs':'Folding chairs, ready for a ceremony','beam-hall':'The Beam Hall, set for dinner','g-rustic':'A rustic dinner table','g-stair':'A sunlit stairwell'};

const schema = {
 "@context":"https://schema.org","@type":"EventVenue","name":"Corvane House",
 "description":"Fictional events house in Brooklyn, New York, used as a demo of a venue inquiry page. Not a real venue.",
 "disambiguatingDescription":"Independent concept by Cristhian Tilleria. Not a real venue.",
 "address":{"@type":"PostalAddress","addressLocality":"Brooklyn","addressRegion":"NY","addressCountry":"US"},
 "maximumAttendeeCapacity":220,
 "amenityFeature":[{"@type":"LocationFeatureSpecification","name":"Step-free entrance","value":true},{"@type":"LocationFeatureSpecification","name":"Rooftop terrace","value":true}],
 "containsPlace":spaces.map(s=>({"@type":"Room","name":s[1],"description":s[4],"maximumAttendeeCapacity":Number(s[3])}))
};

const heroImg = pic('hero',{sizes:'100vw',eager:true,altText:''}).replace('alt=""','alt="" ');
const index = `${head('Corvane House — a fictional NYC event venue (concept)','Corvane House is a fictional Brooklyn events house: four rooms, three packages and a two-minute tour request. Independent concept, not a real venue.',
`<link rel="preload" as="image" type="image/avif" imagesrcset="/img/hero-400.avif 400w, /img/hero-640.avif 640w, /img/hero-960.avif 960w, /img/hero-1400.avif 1400w" imagesizes="100vw" fetchpriority="high">\n<script type="application/ld+json">${JSON.stringify(schema)}</script>\n`)}
<body><a class="skip" href="#main">Skip to content</a>
${labelBar}
<header class="site"><div class="wrap"><a class="brand" href="/" aria-label="Corvane House, top of page">Corvane House</a>
<nav class="main" aria-label="Primary"><a href="#spaces">Spaces</a><a href="#packages">Packages</a><a href="#gallery">Gallery</a><a href="#faq">Questions</a></nav>
<a class="btn sm" href="#inquire" data-tour="header">Request a tour</a></div></header>
<main id="main">
<section class="hero" aria-labelledby="h1">${heroImg}
<div class="wrap"><p class="eyebrow">Brooklyn, NY · Fictional venue</p>
<h1 id="h1">Four rooms. One calendar. Your evening.</h1>
<p class="lede">Corvane House hosts weddings, dinners and launches in four distinct rooms. Tell us what you are planning and book a tour in two minutes.</p>
<div class="hero-actions"><a class="btn light" href="#inquire" data-tour="hero">Request a tour</a><a class="link" href="#spaces">See the rooms ↓</a></div>
<div class="avail" role="group" aria-labelledby="av-h"><h2 id="av-h">Season availability</h2>
<dl><dt>Spring 2027</dt><dd><span class="dot limited" aria-hidden="true"></span>Limited dates</dd></dl>
<dl><dt>Summer 2027</dt><dd><span class="dot" aria-hidden="true"></span>Open</dd></dl>
<dl><dt>Fall 2027</dt><dd><span class="dot limited" aria-hidden="true"></span>Limited dates</dd></dl>
<dl><dt>Winter 2027–28</dt><dd><span class="dot" aria-hidden="true"></span>Open</dd></dl>
<small>Illustrative availability for this demo.</small></div></div></section>

<section class="block" id="spaces" aria-labelledby="sp-h"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">01 · Spaces</p><h2 id="sp-h">Pick the room, then the rest follows.</h2></div><p>Each room works on its own or in combination. Capacities are for seated dinner and standing reception, and are example figures for this demo.</p></div>
<div class="spaces">${spaces.map(([n,t,seat,stand,d],i)=>`<article class="space"><figure>${pic(n,{sizes:'(min-width:760px) 46vw, 92vw'})}</figure><h3>${t}</h3><ul class="meta"><li><b>${seat}</b> seated</li><li><b>${stand}</b> standing</li></ul><p>${d}</p></article>`).join('')}</div>
</div></section>

<section class="block tint" id="packages" aria-labelledby="pk-h"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">02 · Packages</p><h2 id="pk-h">Three ways to book the house.</h2></div><p>Every package starts with a tour. Pricing is shown as a placeholder in this demo; switch the view to see how the page reads when a venue prefers to take inquiries first.</p></div>
<div class="toggle-row"><span id="pk-lab" class="lab" style="font-weight:600;font-size:.9375rem">Pricing view</span>
<div class="switch" role="group" aria-labelledby="pk-lab"><button type="button" id="pk-start" aria-pressed="true">Starting at</button><button type="button" id="pk-inq" aria-pressed="false">Inquire</button></div></div>
<table class="pk"><caption>Packages at Corvane House</caption><thead><tr><th scope="col">Package</th><th scope="col">Time</th><th scope="col">Guests</th><th scope="col">Includes</th><th scope="col">Price</th></tr></thead><tbody>
${packages.map(([n,t,g,inc])=>`<tr><th scope="row">${n}</th><td data-label="Time">${t}</td><td data-label="Guests">${g}</td><td data-label="Includes"><ul>${inc}</ul></td><td data-label="Price"><div class="price" data-price><small>Starting at</small>[your price]</div></td></tr>`).join('')}
</tbody></table>
<p class="note">Prices are placeholders: [your price]. Taxes, service and extras are quoted with the final proposal.</p>
</div></section>

<section class="block" id="gallery" aria-labelledby="ga-h"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">03 · Gallery</p><h2 id="ga-h">The light, the tables, the details.</h2></div><p>Select a photo to see it larger. Use the arrow keys to move between photos and Escape to close.</p></div>
<div class="gallery">${gal.map((n,i)=>`<button type="button" data-i="${i}" data-full="${n}" aria-label="Open photo: ${gcap[n]}">${pic(n,{sizes:i===0?'(min-width:800px) 50vw, 50vw':'(min-width:800px) 25vw, 50vw',altText:''})}</button>`).join('')}</div>
<dialog class="lb" id="lb" aria-label="Photo viewer"><div class="lb-in"><button class="close" type="button" id="lb-close" aria-label="Close photo viewer">Close ✕</button><div class="lb-stage"><img id="lb-img" alt=""></div><div class="lb-bar"><button type="button" id="lb-prev" aria-label="Previous photo">← Prev</button><span id="lb-cap" aria-live="polite"></span><button type="button" id="lb-next" aria-label="Next photo">Next →</button></div></div></dialog>
</div></section>

<section class="block tint" id="faq" aria-labelledby="fq-h"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">04 · Questions</p><h2 id="fq-h">Before you ask.</h2></div><p>The short answers. Anything else, put it in the notes field of the form.</p></div>
<div class="faq">${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="block inquire" id="inquire" aria-labelledby="iq-h"><div class="wrap inq-grid">
<div class="inq-copy"><p class="eyebrow">05 · Request a tour</p><h2 id="iq-h" tabindex="-1">Three short steps.</h2>
<p>Tell us about the event, your date and how flexible it is, then your guest count. We will offer tour times right after you submit.</p></div>
<div class="inq-side"><div class="slot" role="note"><b>Integration slot (mock)</b>A Tripleseat, Perfect Venue or HoneyBook inquiry embed would load here. Nothing is connected in this demo, and nothing you enter is sent anywhere.</div>
${evlog}</div>
<form class="inq" id="inq" novalidate autocomplete="on" aria-labelledby="iq-h">
<ol class="steps" id="steps" aria-label="Form progress"><li aria-current="step">1 · Event</li><li>2 · Date</li><li>3 · Guests</li></ol>
<p class="hp" aria-hidden="true"><label>Leave this field empty <input type="text" name="website" id="hp" tabindex="-1" autocomplete="off"></label></p>
<fieldset data-step="1"><legend>About your event</legend>
<div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" required><p class="err" id="e-name" role="alert">Please enter your name.</p></div>
<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required><p class="err" id="e-email" role="alert">Please enter a valid email address.</p></div>
<div class="field" id="g-type"><span class="lab" id="l-type">What are you planning?</span><div class="choices two" role="radiogroup" aria-labelledby="l-type">
${['Wedding','Corporate event','Milestone party','Dinner or launch'].map((t,i)=>`<label class="choice"><input type="radio" name="type" value="${t}"${i===0?' required':''}><span>${t}</span></label>`).join('')}</div><p class="err" id="e-type" role="alert">Please choose one.</p></div>
<div class="actions"><span></span><button class="btn" type="button" data-next>Next: date</button></div></fieldset>
<fieldset data-step="2" hidden><legend>Your date</legend>
<div class="field"><label for="f-date">Preferred date</label><input id="f-date" name="date" type="date" required><p class="err" id="e-date" role="alert">Please choose a date that has not passed.</p></div>
<div class="field" id="g-flex"><span class="lab" id="l-flex">How flexible is it?</span><div class="choices" role="radiogroup" aria-labelledby="l-flex">
${['This date only','Within a week either side','Any day that month','Open to a different season'].map((t,i)=>`<label class="choice"><input type="radio" name="flex" value="${t}"${i===0?' required':''}><span>${t}</span></label>`).join('')}</div><p class="err" id="e-flex" role="alert">Please choose one.</p></div>
<div class="actions"><button class="btn ghost" type="button" data-back>Back</button><button class="btn" type="button" data-next>Next: guests</button></div></fieldset>
<fieldset data-step="3" hidden><legend>Guests and budget</legend>
<div class="field"><label for="f-guests">Expected guests</label><input id="f-guests" name="guests" type="number" min="10" max="220" inputmode="numeric" required><span class="hint" style="display:block;font-size:.8125rem;color:#5a5047;margin-top:6px">Between 10 and 220.</span><p class="err" id="e-guests" role="alert">Please enter a number from 10 to 220.</p></div>
<div class="field" id="g-budget"><span class="lab" id="l-budget">Where is your budget?</span><div class="choices" role="radiogroup" aria-labelledby="l-budget">
${['I have a set budget','I have some room to move','I would like help estimating'].map((t,i)=>`<label class="choice"><input type="radio" name="budget" value="${t}"${i===0?' required':''}><span>${t}</span></label>`).join('')}</div><p class="err" id="e-budget" role="alert">Please choose one.</p></div>
<div class="field"><label for="f-notes">Anything else? <span class="hint">Optional. Access needs, caterer, rooms you like.</span></label><textarea id="f-notes" name="notes"></textarea></div>
<p class="err" id="e-bot" role="alert" style="display:none">That was quick. Please take a moment and send it again.</p>
<div class="actions"><button class="btn ghost" type="button" data-back>Back</button><button class="btn" type="submit">Send request</button></div>
<p class="fine">Demo form: nothing is sent or stored beyond this browser tab. Spam protection is a hidden field plus a timing check.</p></fieldset>
</form></div></section>
</main>
${footer}
<div class="sticky-tour" id="sticky"><a class="btn" href="#inquire" data-tour="sticky">Request a tour</a></div>
<script src="/app.js" defer></script></body></html>`;

/* ---------- confirmation ---------- */
const conf = `${head('Request received — Corvane House (concept)','Demo confirmation page for the fictional Corvane House inquiry form, with a mock tour slot picker.','<meta name="robots" content="noindex">\n')}
<body><a class="skip" href="#main">Skip to content</a>
${labelBar}
<header class="site"><div class="wrap"><a class="brand" href="/">Corvane House</a><a class="btn sm ghost" href="/">Back to the venue</a></div></header>
<main id="main" class="conf"><div class="wrap two-col"><div>
<p class="eyebrow">Request received · Demo</p><h1 id="c-h" tabindex="-1">Thank you<span id="c-name"></span>.</h1>
<p id="c-lede">Your request is in. Choose a tour time below and we will hold it for you.</p>
<ul class="sum" id="c-sum" aria-label="Your request"></ul>
<h2 style="font-size:1.9rem;margin:36px 0 6px" id="slot-h">Pick a tour slot</h2><p style="color:var(--ink-2)">Forty-five minutes, walking the rooms you are considering.</p>
<form id="slotform"><fieldset><legend class="lab" style="font:600 .9375rem var(--sans)">Available times (example slots)</legend><div class="slots" id="slots" role="radiogroup" aria-labelledby="slot-h"></div></fieldset>
<p class="err" id="e-slot" role="alert" style="display:none;color:var(--err)">Please choose a time.</p>
<button class="btn" type="submit">Hold this slot</button></form>
<div class="ok" id="held" role="status"></div>
<p class="note">This is a mock: no email, calendar invite or booking is created, and no data left your browser.</p></div>
<aside class="panel" aria-label="Demo notes"><div class="slot" role="note" style="margin-top:0"><b>Integration slot (mock)</b>Where a scheduling widget from Tripleseat, Perfect Venue or HoneyBook would sit.</div>${evlog}</aside></div></main>
${footer}
<script src="/app.js" defer></script></body></html>`;

fs.mkdirSync('site/confirmation',{recursive:true});
fs.writeFileSync('site/index.html',index);
fs.writeFileSync('site/confirmation/index.html',conf);
fs.copyFileSync('src/app.js','site/app.js');
console.log('built', index.length, conf.length);
