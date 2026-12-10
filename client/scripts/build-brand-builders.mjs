import { cpSync, copyFileSync, existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const base=new URL('../',import.meta.url);
const p=(x)=>new URL(x,base);
if(!existsSync(p('dist/index.html'))) throw new Error('Legacy build missing');
copyFileSync(p('dist/index.html'),p('dist/legacy.html'));
cpSync(p('brand-builders/'),p('dist/'),{recursive:true});
if (!readFileSync(p('dist/index.html'),'utf8').includes('index-cWA7auVp.js')) throw new Error('Brand Builders entry missing');

// This release layers the buyer-review changes over the existing Brand Builders export.
const bundle = p('dist/assets/index-cWA7auVp.js');
let entry = readFileSync(bundle, 'utf8');
function revise(before, after) {
  if (entry.split(before).length !== 2) throw new Error('Brand Builders markup changed: ' + before.slice(0, 80));
  entry = entry.replace(before, () => after);
}

const reel = `c.jsx("section",{
  id:"product-reel", tabIndex:-1, "aria-labelledby":"product-reel-title", className:"lg-section lg-product-reel",
  children:c.jsxs("div",{className:"lg-bound lg-stage",children:[
    c.jsxs("div",{children:[
      c.jsx("p",{className:"lg-kicker",children:"Featured product reel · JB Gadgets Hub"}),
      c.jsx("h2",{id:"product-reel-title",children:"Gear Up."}),
      c.jsx("p",{className:"lg-muted",children:"See how we turned showroom photos into an 18-second vertical promo: product close-ups, bold type and a clear finish."}),
      c.jsx("p",{className:"lg-caption",children:"Portfolio sample · Not a live advert"}),
      c.jsx(I,{className:"lg-text-link",to:"/work/jb-gadgets",children:"See the JB Gadgets case study"})
    ]}),
    c.jsx("video",{controls:true,playsInline:true,preload:"none",className:"lg-video",poster:"/campaign/jb-gear-up.jpg",src:"/campaign/jb-gadgets.mp4","aria-label":"Play Gear Up, the JB Gadgets product reel"})
  ]})
})`.replace(/\s*\n\s*/g, ' ');

const caseDetails = `c.jsxs("div",{className:"lg-case-proof",children:[
  c.jsx("p",{className:"lg-kicker",children:"Project case study · Website demo"}),
  c.jsx("h2",{children:"A faster way to find the right gadget."}),
  c.jsxs("dl",{children:[
    c.jsx("dt",{children:"The problem"}),
    c.jsx("dd",{children:"Shoppers need a way to find the products they’re interested in without searching through unrelated posts."}),
    c.jsx("dt",{children:"What Lisgraphix built"}),
    c.jsx("dd",{children:"A mobile-first catalogue with product categories and individual product details, plus a short promo made from JB Gadgets Hub’s showroom photos."}),
    c.jsx("dt",{children:"What shoppers can now do in the demo"}),
    c.jsx("dd",{children:"Open Audio, pick the silver headphones, and see their product details on a phone."})
  ]})
]})`.replace(/\s*\n\s*/g, ' ');

revise(
  'function co(){return c.jsxs(c.Fragment,{children:[c.jsx(he,{title:"Home",',
  'function co(){E.useEffect(()=>{if(location.hash==="#product-reel")document.getElementById("product-reel")?.scrollIntoView()},[]);return c.jsxs(c.Fragment,{children:[c.jsx(he,{title:"Home",'
);
revise(
  'Websites that make it easy to browse and buy. Product videos and Meta ads that help the right people find you.',
  'Mobile-friendly websites and short product videos for businesses. Start with a catalogue, a redesign, or a reel.'
);
revise(
  '["Explore the work ",c.jsx(G,{size:16,"aria-hidden":!0})]})]})]}),c.jsx(ao,{})]}),c.jsx(oo,{})',
  '["Explore the work ",c.jsx(G,{size:16,"aria-hidden":!0})]}),c.jsx("a",{className:"lg-btn lg-outline",href:"#product-reel",children:"Watch a product reel"})]})]}),c.jsx(ao,{})]}),c.jsx(oo,{}),'+reel
);
revise(
  'c.jsx("p",{className:"lg-kicker",children:"Website demo"}),c.jsx("h2",{children:"Start on your phone."}),c.jsx("p",{className:"lg-muted",children:e.web})',
  'e.id==="jb-gadgets"?'+caseDetails+':c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"lg-kicker",children:"Website demo"}),c.jsx("h2",{children:"Start on your phone."}),c.jsx("p",{className:"lg-muted",children:e.web})]})'
);
revise(
  'Develop the creatives, set up Facebook and Instagram campaigns, and manage how they run.',
  'Start with the ad creative: product images, short videos and a plan for what to test on Facebook and Instagram.'
);
revise(
  'Creative design, campaign setup, and ongoing management. No guaranteed results.',
  'Creative design first. Ask about campaign setup and management once the creative and goals are clear.'
);
revise(
  'c.jsx(is,{filterable:!0}),c.jsxs("div",{className:"lg-archive",children:[c.jsx("p",{children:"Looking for an older Lisgraphix project?"}),c.jsxs("a",{className:"lg-text-link",href:"https://lisgraphix.dev/portfolio",target:"_blank",rel:"noreferrer",children:["Open the current live portfolio ",c.jsx(G,{size:18,"aria-hidden":!0})]})]})',
  'c.jsx(is,{filterable:!0})'
);

const styles = `
/* Buyer-review additions */
.lg-product-reel{scroll-margin-top:6.5rem}
.lg-product-reel .lg-stage{align-items:center}
.lg-product-reel .lg-video{width:min(100%,275px);aspect-ratio:9/16;object-fit:contain;justify-self:center;background:#10120f}
.lg-case-proof dl{margin:1rem 0 1.5rem;display:grid;gap:.3rem}
.lg-case-proof dt{font-weight:700}
.lg-case-proof dd{margin:0 0 .55rem;line-height:1.55}
@media(max-width:650px){.lg-product-reel .lg-video{width:min(100%,245px)}}
`;
// Work Showcase and the original Lisgraphix black, white and gold palette.
const showcaseStart = entry.indexOf('function ao(){');
const showcaseEnd = entry.indexOf('function oo(){', showcaseStart);
if (showcaseStart < 0 || showcaseEnd <= showcaseStart || !entry.slice(showcaseStart, showcaseEnd).includes('JB Gadgets silver headphones showcase')) {
  throw new Error('Brand Builders hero markup changed');
}
const showcase = `function ao(){return c.jsxs("aside",{
  className:"lg-work-showcase","aria-label":"Featured Lisgraphix work",children:[
    c.jsx("p",{className:"lg-kicker",children:"Selected Lisgraphix work"}),
    c.jsx("h2",{children:"Websites + product motion"}),
    c.jsxs("div",{className:"lg-showcase-pair",children:[
      c.jsxs(I,{className:"lg-showcase-browser",to:"/work/lusso-homes",children:[
        c.jsxs("div",{className:"lg-showcase-browser-bar",children:[
          c.jsx("span",{"aria-hidden":true,children:"● ● ●"}),
          c.jsx("span",{children:"Lusso Homes"}),c.jsx(G,{size:14,"aria-hidden":true})
        ]}),
        c.jsx("img",{src:"/assets/project-lusso.jpg",alt:"Lusso Homes property website displayed on a laptop",fetchPriority:"high",width:800,height:600}),
        c.jsx("span",{className:"lg-showcase-caption",children:"Website concept"})
      ]}),
      c.jsxs(I,{className:"lg-showcase-phone",to:"/work/suit-up?view=motion",children:[
        c.jsx("img",{src:"/campaign/suit-up-studio.jpg",alt:"The Right Fit, Suit Up fashion promo",width:720,height:1280}),
        c.jsx("span",{className:"lg-showcase-caption",children:"Suit Up · Motion"})
      ]})
    ]})
  ]
})}`.replace(/\s*\n\s*/g,' ');
entry = entry.slice(0, showcaseStart) + showcase + entry.slice(showcaseEnd);
revise(
  '[r,s]=E.useState("website");return E.useEffect(()=>{s("website")},[t])',
  '[r,s]=E.useState(()=>new URLSearchParams(location.search).get("view")==="motion"?"motion":"website");return E.useEffect(()=>{s(new URLSearchParams(location.search).get("view")==="motion"?"motion":"website")},[t,location.search])'
);

const originalBrand = {
  '#171916':'#000000','#f5f3e9':'#fafafa','#c6c9ba':'#a3a3a3','#e2ff75':'#c9a96e',
  '#454b3f':'#3b3731','#22271e':'#111111','#1b2212':'#111111','#efffa9':'#e8c98d',
  '#ffa47b':'#e8c98d','#2d3822':'#1a1a1a','#edf4d8':'#fafafa','#171916f0':'#000000f0',
  '#494d3f':'#333333','#272d19':'#111111','#e1e5d4':'#ededed','#798654':'#a38452',
  '#29321a':'#111111','#252922':'#141414','#161b13ee':'#171717ee','#69725f':'#71695b',
  '#202615':'#111111','#eeefe1':'#f4f4f4','#211f19':'#151515','#474c41':'#444444',
  '#b3b8a8':'#bbb5ab','#465822':'#775724','#d2d6c6':'#dedbd5','#20251c':'#151515',
  '#20261d':'#181818','#20271b':'#1b1b1b','#242a1a':'#1a1a1a','#141b13':'#151515',
  '#141813':'#101010','#14181355':'#10101055','#121713':'#121212','#151912ed':'#151515ed',
  '#1e251b':'#161616','#2e3728':'#202020','#30392c':'#252525','#52673a':'#725a32',
  '#65705f':'#6c6558','#cfe86d':'#c9a96e','#d6dfc8':'#dad6ce','#d8fb7642':'#c9a96e42',
  '#ebefd8':'#e9e7e3','#edff9c':'#e8c98d','#efffb9':'#ead6ac'
};
function restoreBrand(css) {
  const start = css.indexOf('.lg-studio{');
  if (start < 0) throw new Error('Brand Builders stylesheet changed');
  return css.slice(0, start) + css.slice(start).replace(/#[0-9a-fA-F]{3,8}\b/g, hex => originalBrand[hex.toLowerCase()] || hex);
}
const showcaseStyles = `
.lg-work-showcase{min-width:0;padding:clamp(1rem,2.5vw,1.8rem);border:1px solid #68543a;border-radius:15px;background:radial-gradient(ellipse at 4% 0,#33291b 0,#171411 46%,#0e0e0e 85%);animation:lg-in .72s var(--ease) both}
.lg-work-showcase .lg-kicker{font-size:clamp(.68rem,2vw,.77rem);margin-bottom:.32rem!important}
.lg-work-showcase h2{font-size:clamp(1.25rem,2.5vw,2.15rem);line-height:1.12;margin-bottom:clamp(.8rem,2.1vw,1.45rem);letter-spacing:-.035em;text-wrap:normal}
.lg-showcase-pair{display:grid;grid-template-columns:minmax(0,2.3fr) minmax(0,1fr);align-items:center;gap:clamp(.42rem,1.3vw,.9rem)}
.lg-showcase-pair a{display:block;min-width:0;overflow:hidden;color:inherit;text-decoration:none;background:#111;transition:transform .25s var(--ease),border-color .25s;box-shadow:0 9px 20px #0005}
.lg-showcase-pair a:hover{transform:translateY(-4px);border-color:var(--acid)}
.lg-showcase-browser{border:1px solid #68543a;border-radius:10px}
.lg-showcase-browser img{display:block;width:100%;height:auto;aspect-ratio:1.26;object-fit:cover;object-position:50% 37%}
.lg-showcase-browser-bar{display:flex;align-items:center;justify-content:space-between;gap:.24rem;padding:.38rem .45rem;color:#f4e2c4;background:#26211b;font-size:clamp(.6rem,1.2vw,.75rem);font-weight:700}
.lg-showcase-browser-bar span:first-child{font-size:.55em;white-space:nowrap;color:var(--acid)}
.lg-showcase-phone{border:2px solid #766144;border-radius:clamp(.55rem,1.75vw,1.15rem)}
.lg-showcase-phone img{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover}
.lg-showcase-caption{display:block;padding:.38rem .4rem;background:#181613;text-align:center;color:#f4e2c4;font-size:clamp(.62rem,1.1vw,.75rem);font-weight:740;line-height:1.2}
@media(max-width:700px){.lg-compare-grid{grid-template-columns:minmax(0,1fr)}.lg-compare-grid>*{min-width:0}.lg-comparison{width:100%;min-height:0}}
@media(prefers-reduced-motion:reduce){.lg-work-showcase{animation:none}.lg-showcase-pair a{transition:none}}
`;
// The product-only side uses the exact pixels from the credited artwork via an SVG mask.
const referenceImage = '/campaign/realme-t110-reference.jpg';
const referenceBytes = Buffer.from(readFileSync(p('assets-source/realme-t110-reference.jpg.base64'),'utf8').trim(),'base64');
if(referenceBytes.length!==106793 || referenceBytes.readUInt16BE(0)!==0xffd8) throw new Error('Invalid Realme artwork asset');
writeFileSync(p('dist'+referenceImage),referenceBytes);

const budOutline = 'M 351,472 C 333,429 352,391 380,372 C 408,352 439,353 474,364 C 519,377 552,402 591,425 C 610,418 626,418 642,423 C 661,429 674,440 679,470 C 705,487 727,520 727,552 C 728,591 710,618 676,632 C 688,653 679,676 674,695 C 660,748 625,786 571,797 C 517,809 475,797 433,780 C 380,760 332,726 301,690 C 271,656 257,627 261,592 C 263,563 273,535 285,510 C 296,486 308,471 320,474 C 334,477 340,478 351,472 Z';
const budComparison = `function lo(){
  const[t,e]=E.useState(50);
  return c.jsxs("div",{id:"gadget-comparison",className:"lg-compare-grid lg-buds-grid",children:[
    c.jsxs("div",{children:[
      c.jsx(F,{label:"JB Gadgets · Before & after",title:"From product to promo.",children:"See the Realme Buds T110 and charging case on their own, then reveal the full reference design."}),
      c.jsxs("p",{className:"lg-buds-credit",children:["The product cutout was extracted from the upload. ",c.jsx("strong",{children:"Reference design by Awais Raza."})]}),
      c.jsxs(I,{className:"lg-text-link",to:"/work/jb-gadgets",children:["Open the JB Gadgets project ",c.jsx(G,{size:18,"aria-hidden":true})]})
    ]}),
    c.jsxs("div",{className:"lg-buds-media",children:[
      c.jsxs("div",{className:"lg-buds-slider",style:{"--cut":t+"%"},children:[
        c.jsxs("svg",{viewBox:"0 0 736 981",role:"img","aria-label":"Before: black and yellow Realme Buds T110 and charging case, extracted from the reference image",className:"lg-buds-original",children:[
          c.jsxs("defs",{children:[
            c.jsx("clipPath",{id:"realme-buds-outline",children:c.jsx("path",{d:${JSON.stringify(budOutline)}})}),
            c.jsxs("radialGradient",{id:"realme-buds-shadow",children:[c.jsx("stop",{stopColor:"#493826",stopOpacity:.22}),c.jsx("stop",{offset:1,stopColor:"#493826",stopOpacity:0})]})
          ]}),
          c.jsx("ellipse",{cx:372,cy:725,rx:260,ry:41,fill:"url(#realme-buds-shadow)"}),
          c.jsx("g",{transform:"translate(-122 -95)",children:c.jsx("image",{href:${JSON.stringify(referenceImage)},width:736,height:981,clipPath:"url(#realme-buds-outline)"})})
        ]}),
        c.jsx("img",{className:"lg-buds-after",src:${JSON.stringify(referenceImage)},alt:"After: the original Realme Buds T110 advertisement, signed by Awais Raza",width:736,height:981,loading:"lazy"}),
        c.jsx("div",{className:"lg-buds-rule","aria-hidden":true,children:c.jsx("span",{children:"‹ ›"})}),
        c.jsx("input",{type:"range",min:0,max:100,value:t,"aria-label":"Compare the Realme Buds product cutout and reference ad","aria-valuetext":t+" percent before, "+(100-t)+" percent after",onChange:r=>e(r.currentTarget.valueAsNumber)})
      ]}),
      c.jsxs("div",{className:"lg-buds-buttons","aria-label":"Comparison views",children:[
        c.jsx("button",{type:"button","aria-pressed":t===100,onClick:()=>e(100),children:"Before"}),
        c.jsx("button",{type:"button","aria-pressed":t===50,onClick:()=>e(50),children:"Compare"}),
        c.jsx("button",{type:"button","aria-pressed":t===0,onClick:()=>e(0),children:"After"})
      ]}),
      c.jsx("p",{className:"lg-caption",children:"Drag the divider, use the arrow keys, or select a view."})
    ]})
  ]});
}`.replace(/\s*\n\s*/g,' ');
const budsStart=entry.indexOf('function lo(){');
const budsEnd=entry.indexOf('function We(){',budsStart);
if(budsStart<0 || budsEnd<=budsStart || !entry.slice(budsStart,budsEnd).includes('From product to promo.')) throw new Error('Original product comparison changed');
entry=entry.slice(0,budsStart)+budComparison+entry.slice(budsEnd);
revise('if(location.hash==="#product-reel")document.getElementById("product-reel")?.scrollIntoView()', 'if(["#product-reel","#gadget-comparison"].includes(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView()');

const budsStyles = `
.lg-buds-grid{scroll-margin-top:6.5rem;grid-template-columns:repeat(2,minmax(0,1fr))}
.lg-buds-credit{line-height:1.5;margin:0 0 1.1rem!important}
.lg-buds-media{min-width:0;width:min(100%,440px);justify-self:center}
.lg-buds-slider{aspect-ratio:736/981;background:#eeece7;position:relative;isolation:isolate;overflow:hidden;border-radius:12px;border:1px solid #aaa092}
.lg-buds-slider .lg-buds-original,.lg-buds-slider .lg-buds-after{display:block;width:100%;height:100%;object-fit:contain}
.lg-buds-slider .lg-buds-after{position:absolute;inset:0;clip-path:inset(0 0 0 var(--cut))}
.lg-buds-slider input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}
.lg-buds-slider:focus-within{outline:3px solid #775724;outline-offset:3px}
.lg-buds-rule{position:absolute;top:0;bottom:0;left:var(--cut);border-left:2px solid white;box-shadow:0 0 8px #0007;pointer-events:none}
.lg-buds-rule span{position:absolute;top:50%;left:0;transform:translate(-50%,-50%);display:grid;place-items:center;width:40px;height:40px;background:#151515;color:#e8c98d;border:2px solid #e8c98d;border-radius:50%;font-weight:800}
.lg-buds-buttons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;margin-top:.75rem}
.lg-buds-buttons button{font-weight:740;min-height:44px;border-radius:6px;border:1px solid #877b6a;background:#fffaf2;color:#1d1b18}
.lg-buds-buttons button[aria-pressed=true]{background:#272119;color:#fff;border-color:#272119}
@media(max-width:800px){.lg-buds-grid{grid-template-columns:minmax(0,1fr)}}
`;
const sheet=p('dist/assets/index-rhLUlaqF.css');
writeFileSync(p('dist/assets/portfolio-realme-comparison.js'),entry);
writeFileSync(p('dist/assets/portfolio-realme-comparison.css'),restoreBrand(readFileSync(sheet,'utf8'))+'\n'+styles+'\n'+showcaseStyles+'\n'+budsStyles);
function refreshEntries(folder) {
  for(const item of readdirSync(folder,{withFileTypes:true})){
    const child=join(folder,item.name);
    if(item.isDirectory()) refreshEntries(child);
    else if(item.name==='index.html'){
      const html=readFileSync(child,'utf8');
      if(html.includes('/assets/index-cWA7auVp.js')) writeFileSync(child,html
        .replace('/assets/index-cWA7auVp.js','/assets/portfolio-realme-comparison.js')
        .replace('/assets/index-rhLUlaqF.css','/assets/portfolio-realme-comparison.css'));
    }
  }
}
refreshEntries(fileURLToPath(p('dist/')));
