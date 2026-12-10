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
const sheet=p('dist/assets/index-rhLUlaqF.css');
writeFileSync(p('dist/assets/portfolio-buyer-review.js'),entry);
writeFileSync(p('dist/assets/portfolio-buyer-review.css'),readFileSync(sheet,'utf8')+'\n'+styles);
function refreshEntries(folder) {
  for(const item of readdirSync(folder,{withFileTypes:true})){
    const child=join(folder,item.name);
    if(item.isDirectory()) refreshEntries(child);
    else if(item.name==='index.html'){
      const html=readFileSync(child,'utf8');
      if(html.includes('/assets/index-cWA7auVp.js')) writeFileSync(child,html
        .replace('/assets/index-cWA7auVp.js','/assets/portfolio-buyer-review.js')
        .replace('/assets/index-rhLUlaqF.css','/assets/portfolio-buyer-review.css'));
    }
  }
}
refreshEntries(fileURLToPath(p('dist/')));
