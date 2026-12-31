/* MoonBack offline interaction logic. All in-app UI strings are English; the notes on the right are edited in index.html. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 star:'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
 home:'M3 10 12 3l9 7v10h-6v-7H9v7H3z',health:'M3 12h4l3-7 4 14 3-7h4',ai:'M5 9 4 3l6 3h4l6-3-1 6a8 8 0 1 1-14 0M8 12h1m6 0h1m-6 4q2 2 4 0',discover:'M20 12a8 8 0 1 1-8-8m0 4a4 4 0 1 0 4 4m-4 0 9-9m-5 0h5v5',profile:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-3a8 6 0 0 1 16 0v3',back:'m14 5-7 7 7 7',arrow:'m9 5 7 7-7 7',plus:'M12 4v16M4 12h16',bell:'M5 17h14l-2-4V9a5 5 0 0 0-10 0v4l-2 4m5 3h4',camera:'M3 7h12v13H3zM15 11l6-4v13l-6-4M6 4h6',scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V6m-3 5v1a6 6 0 0 0 12 0v-1m-6 7v4m-3 0h6',paw:'M9 12q3-4 6 0l3 5q0 4-6 2-6 2-6-2zM5 7a1.5 2 0 1 0 0 .1M10 4a1.5 2 0 1 0 0 .1M15 4a1.5 2 0 1 0 0 .1M20 7a1.5 2 0 1 0 0 .1',settings:'m9 3-1 3-3 1-2 3 2 2-1 3 2 3 3-1 3 3 3-3 3 1 2-3-1-3 2-2-2-3-3-1-1-3zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',heart:'M12 21 3 12C-3 3 9 0 12 7c3-7 15-4 9 5z',comment:'M21 11a9 8 0 0 1-13 7l-6 3 2-6a9 8 0 1 1 17-4',bookmark:'M6 3h12v18l-6-4-6 4z',send:'M3 3l18 8-8 3-3 8-7-19m0 0 10 11',moon:'M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10',chart:'M4 20V10h4v10m2 0V6h4v14m2 0V2h4v18M2 20h20',device:'M7 3h10v18H7zM10 17h4',fence:'m12 3 8 6-3 11H7L4 9zM12 3v4M4 9l4 2m9 0 3-2',geofence:'M4 8V5.6A1.6 1.6 0 0 1 5.6 4H8M16 4h2.4A1.6 1.6 0 0 1 20 5.6V8M20 16v2.4a1.6 1.6 0 0 1-1.6 1.6H16M8 20H5.6A1.6 1.6 0 0 1 4 18.4V16M12 9.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8',food:'M5 8h14l-2 12H7zM3 8h18M9 4h6',check:'m5 12 4 4L20 5',logout:'M9 4H4v16h5m4-13 5 5-5 5m-5-5h13',crown:'m3 6 5 5 4-7 4 7 5-5-3 14H6z',volume:'M3 9h5l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',play:'m8 4 12 8-12 8z',trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',edit:'m4 16 12-12 4 4L8 20l-5 1zM14 6l4 4',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0',lock:'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4',search:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14m5 12 6 6',share:'M12 16V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2',refresh:'M20 7a9 9 0 1 0 1 9M20 2v6h-6',info:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18m0 7v7m0-11v1',help:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M9.7 9.5a2.4 2.4 0 1 1 3.3 2.3c-.7.3-1 .8-1 1.6v.3M12 16.7v.1',power:'M12 3.5v8M7.6 6.4a7 7 0 1 0 8.8 0',mail:'M3 5h18v14H3zM3 5l9 7 9-7',phone:'M6.6 3h3l1.6 4-2 1.4a13 13 0 0 0 6.4 6.4l1.4-2 4 1.6v3a2.6 2.6 0 0 1-2.9 2.6A19.5 19.5 0 0 1 4 5.9 2.6 2.6 0 0 1 6.6 3',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18m0 4v6l4 2',close:'m5 5 14 14M19 5 5 19',alert:'M12 2 1 21h22zM12 8v6M12 16v1',pill:'M6 8h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8zM12 8v8',dna:'M4 3c0 6 16 6 16 12S4 21 4 21M20 3C20 9 4 9 4 15s16 6 16 6M7 6h10M7 12h10M7 18h10',syringe:'M18 2l4 4M19.5 3.5l-1 1M17 5L5 17l-2 4 4-2 12-12M13 5l4 4M10 8l4 4M7 11l4 4M3 21l2-2',truck:'M3 6h11v10H3zM14 9h4l3 3v4h-7zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',vial:'M9 3h6M10 3v7l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',calcheck:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5m-6 9 2 2 4-4',file:'M6 3h7l5 5v13H6zM13 3v5h5M9 13h6M9 17h4',image:'M3 5h18v14H3zM3 16l4.5-4.5L12 16l3-3 6 6',vibrate:'M8 3h8v18H8zM4.5 8v8M19.5 8v8M2 10v4M22 10v4',zap:'M13 2 4 14h6l-1 8 9-12h-6z',battery:'M2 8h16v8H2zM18 10h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2M4 10h9v4H4z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',copy:'M8 8h11v12H8zM5 16V4h11',chevron:'m6 9 6 6 6-6'
};
const BRANDS={
 facebook:{vb:'0 0 320 512',d:'M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z'},
 instagram:{vb:'0 0 448 512',d:'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z'},
 x:{vb:'0 0 512 512',d:'M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z'},
 linkedin:{vb:'0 0 448 512',d:'M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z'},
 reddit:{vb:'0 0 512 512',d:'M440.3 203.5c-15 0-28.2 6.2-37.9 15.9-35.7-24.7-83.8-40.6-137.1-42.3L293 52.3l88.2 19.8c0 21.6 17.6 39.2 39.2 39.2 22 0 39.7-18.1 39.7-39.7s-17.6-39.7-39.7-39.7c-15.4 0-28.7 9.3-35.3 22l-97.4-21.6c-4.9-1.3-9.7 2.2-11 7.1L246.3 177c-52.9 2.2-100.5 18.1-136.3 42.8-9.7-10.1-23.4-16.3-38.4-16.3-55.6 0-73.8 74.6-22.9 100.1-1.8 7.9-2.6 16.3-2.6 24.7 0 83.8 94.4 151.7 210.3 151.7 116.4 0 210.8-67.9 210.8-151.7 0-8.4-.9-17.2-3.1-25.1 49.9-25.6 31.5-99.7-23.8-99.7zM129.4 308.9c0-22 17.6-39.7 39.7-39.7 21.6 0 39.2 17.6 39.2 39.7 0 21.6-17.6 39.2-39.2 39.2-22.1 0-39.7-17.6-39.7-39.2zm214.3 93.5c-36.4 36.4-139.1 36.4-175.5 0-4-3.5-4-9.7 0-13.7 3.5-3.5 9.7-3.5 13.2 0 27.8 28.5 120 29 149 0 3.5-3.5 9.7-3.5 13.2 0 4.1 4 4.1 10.2.1 13.7zm-.8-54.2c-21.6 0-39.2-17.6-39.2-39.2 0-22 17.6-39.7 39.2-39.7 22 0 39.7 17.6 39.7 39.7-.1 21.5-17.7 39.2-39.7 39.2z'},
 save:{vb:'0 0 24 24',d:'M12 3v12m-5-5 5 5 5-5M4 19h16'}
};
const brand=(n,cls='sh-brand-ic')=>`<svg class="${cls}" viewBox="${BRANDS[n].vb}" aria-hidden="true"><path d="${BRANDS[n].d}"/></svg>`;

const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n] || paths.info}"/></svg>`;
const FACES={
 dog:{vb:'0 0 576 512',d:'M298.06,224,448,277.55V496a16,16,0,0,1-16,16H368a16,16,0,0,1-16-16V384H192V496a16,16,0,0,1-16,16H112a16,16,0,0,1-16-16V282.09C58.84,268.84,32,233.66,32,192a32,32,0,0,1,64,0,32.06,32.06,0,0,0,32,32ZM544,112v32a64,64,0,0,1-64,64H448v35.58L320,197.87V48c0-14.25,17.22-21.39,27.31-11.31L374.59,64h53.63c10.91,0,23.75,7.92,28.62,17.69L464,96h64A16,16,0,0,1,544,112Zm-112,0a16,16,0,1,0-16,16A16,16,0,0,0,432,112Z'},
 cat:{vb:'0 0 512 512',d:'M290.59 192c-20.18 0-106.82 1.98-162.59 85.95V192c0-52.94-43.06-96-96-96-17.67 0-32 14.33-32 32s14.33 32 32 32c17.64 0 32 14.36 32 32v256c0 35.3 28.7 64 64 64h176c8.84 0 16-7.16 16-16v-16c0-17.67-14.33-32-32-32h-32l128-96v144c0 8.84 7.16 16 16 16h32c8.84 0 16-7.16 16-16V289.86c-10.29 2.67-20.89 4.54-32 4.54-61.81 0-113.52-44.05-125.41-102.4zM448 96h-64l-64-64v134.4c0 53.02 42.98 96 96 96s96-42.98 96-96V32l-64 64zm-72 80c-8.84 0-16-7.16-16-16s7.16-16 16-16 16 7.16 16 16-7.16 16-16 16zm80 0c-8.84 0-16-7.16-16-16s7.16-16 16-16 16 7.16 16 16-7.16 16-16 16z'},
 user:{vb:'0 0 512 512',d:'M256 288c79.5 0 144-64.5 144-144S335.5 0 256 0 112 64.5 112 144s64.5 144 144 144zm128 32h-55.1c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16H128C57.3 320 0 377.3 0 448v16c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48v-16c0-70.7-57.3-128-128-128z'},
 repeat:{vb:'0 0 512 512',d:'M0 224c0 17.7 14.3 32 32 32s32-14.3 32-32c0-53 43-96 96-96h160v32c0 12.9 7.8 24.6 19.8 29.6s25.7 2.2 34.9-6.9l64-64c12.5-12.5 12.5-32.8 0-45.3l-64-64c-9.2-9.2-22.9-11.9-34.9-6.9S320 19.1 320 32v32H160C71.6 64 0 135.6 0 224m512 64c0-17.7-14.3-32-32-32s-32 14.3-32 32c0 53-43 96-96 96H192v-32c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6v-32h160c88.4 0 160-71.6 160-160z'}
};
const face = (kind,cls='') => {const f=FACES[kind]||FACES.user;return `<svg class="face${cls?' '+cls:''}" viewBox="${f.vb}" aria-hidden="true"><path d="${f.d}"/></svg>`;};
const swapIcon = () => `<svg class="swap-ico" viewBox="${FACES.repeat.vb}" aria-hidden="true"><path d="${FACES.repeat.d}"/></svg>`;
const dirArrow = k => `<svg class="ttc-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="${k==='b'?'M19.5 12H5.5m0 0 4.2-4.2M5.5 12l4.2 4.2':'M4.5 12h14m0 0-4.2-4.2M18.5 12l-4.2 4.2'}"/></svg>`;
const transPair=(from,to,cls='')=>{const kind=k=>k==='human'?'user':k,name=k=>kind(k)==='user'?'Human':k==='cat'?'Cat':'Dog';return `<span class="trans-tag dir-${from}-${to}${cls?' '+cls:''}" role="img" aria-label="${name(from)} to ${name(to)}">${face(kind(from))}<svg class="trans-dir-arrow" viewBox="0 0 24 12" aria-hidden="true"><path d="M2 6h18m-5-4 5 4-5 4"/></svg>${face(kind(to))}</span>`;};
const transKey=t=>{const pet=t.type==='Cat'?'cat':'dog';return String(t.direction||'').indexOf('Human')===0?`human-${pet}`:`${pet}-human`;};
const transTagFor=t=>{const [from,to]=transKey(t).split('-');return transPair(from,to);};
const BLANK_IMG='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
const img = (src,cls='',alt='') => {const s=src==null?'':String(src),u=s?(s.startsWith('blob:')||s.startsWith('data:')?s:'assets/'+s):BLANK_IMG;return `<img src="${esc(u)}" class="${esc(cls)}" alt="${esc(alt)}">`;};
const navButton = (route,label,cls='text-btn') => `<button class="${cls}" data-go="${esc(route)}">${label}</button>`;
const action = (name,label,cls='secondary',attrs='') => `<button class="${cls}" data-action="${name}" ${attrs}>${label}</button>`;
const ib = (name,label,extra='') => `<button class="icon-btn" aria-label="${esc(label)}" ${extra}>${icon(name)}</button>`;
const field = (label,name,value='',type='text',extra='') => `<label class="field">${label}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const selectField = (label,name,options,value,extra='') => `<label class="field">${label}<select name="${name}" ${extra}>${options.map(([v,t])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
const form = (name,body,submit='Save',extra='') => `<form data-form="${name}" ${extra}>${body}<p class="form-error" role="alert"></p><button class="primary" type="submit">${submit}</button></form>`;
const empty = (title,text,route,label='Add') => `<div class="empty">${icon('paw')}<strong>${esc(title)}</strong>${esc(text)}${route?navButton(route,label,'primary'):''}</div>`;
const row = (label,route,ico='arrow',sub='') => `<button class="list-row" data-go="${esc(route)}">${icon(ico)}<span class="grow">${label}</span>${sub?`<small>${sub}</small>`:''}${icon('arrow')}</button>`;
const uid = () => 'id'+Date.now().toString(36)+(++sequence).toString(36);
let sequence=0;
const authors = [
 {id:'sophie',name:'sophie.andduke',location:'San Francisco',followers:328,friends:12,avatar:'ins_a1.png',bio:'Little paws, big adventures. 🐾',photo:'ins_p1.jpg'},
 {id:'oliver',name:'oliver.the.cat',location:'Los Angeles',followers:512,friends:24,avatar:'ins_a2.png',bio:'Slow afternoons & a curious cat.',photo:'ins_p2.jpg'},
 {id:'luna',name:'luna.daily',location:'Seattle',followers:186,friends:8,avatar:'ins_a3.png',bio:'Collecting happy moments with Luna.',photo:'ins_p3.jpg'},
 {id:'max',name:'max.and.me',location:'Portland',followers:94,friends:5,avatar:'ins_a4.png',bio:'Every day is a good day for a walk.',photo:'ins_p4.jpg'},
 {id:'coco',name:'coco.adventures',location:'San Diego',followers:267,friends:17,avatar:'ins_a5.png',bio:'Life is better together.',photo:'ins_p5.jpg'}
];
const discoverChips=[['for-you','For You'],['following','Following'],['Health','Health'],['Training','Training'],['Nutrition','Nutrition'],['Care','Care'],['Grooming','Grooming'],['Play','Play'],['Adoption','Adoption']];
const discoverSub=['He always ends up on my pillow when I am up late...','A new favorite spot by the window, every single afternoon.','Weekend adventures with this little explorer.','Our daily walk went a little longer than usual today.','Happiness comes with four little paws.','A little sunshine with Lucky after breakfast.','Milo and his favorite window again.','Coco is ready for a new adventure.'];
const discoverTopicList=['Health','Training','Nutrition','Care','Grooming','Play','Adoption','Health'];
const discoverTopicOf=(p,i)=>(Array.isArray(p.topics)&&p.topics[0])||discoverTopicList[i%discoverTopicList.length];
function discoverSearchBar(){return `<label class="ds-search">${icon('search')}<input type="search" data-input="discover-search" placeholder="Search pet care, tips and stories..." aria-label="Search community posts"></label>`;}
function discoverChipRow(){const on=view.discoverTopic||view.feed;const items=discoverChips.map(([v,l])=>`<button class="ds-chip${on===v?' active':''}" data-action="feed" data-value="${v}" aria-pressed="${on===v}">${l}</button>`);items.push(`<button class="ds-chip ds-chip-round" data-action="discover-stories" aria-label="Stories">${icon('paw')}</button>`);return `<div class="ds-chips">${items.join('')}</div>`;}
function discoverCard(p,orig,topic,slot){
 const a=author(p.author),photos=postPhotos(p),sub=p.subtitle||discoverSub[orig%discoverSub.length];
 const likes=(Number(p.likes)||0).toLocaleString();
 const h=['ds-h-tall','ds-h-mid','ds-h-short','ds-h-mid'][slot%4];
 const toUrl=u=>{const s=u==null?'':String(u);return s?(s.startsWith('blob:')?s:'assets/'+s):BLANK_IMG;};
 const urls=photos.length?photos.map(toUrl):[BLANK_IMG];
 const dots=urls.length>1?`<div class="ds-dots">${urls.map((_,i)=>`<span class="ds-dot${i===0?' on':''}"></span>`).join('')}</div>`:'';
 const media=`<div class="ds-media ${h}" data-slides="${esc(JSON.stringify(urls))}" data-slide="0">${img(photos[0]||'','ds-img','Community photo')}${dots}</div>`;
 const copy=`<div class="ds-copy"><strong class="ds-title">${esc(p.body||'')}</strong><p class="ds-sub">${esc(sub)}</p><div class="ds-meta">${img(a.avatar,'ds-avatar',a.name)}<span class="ds-author">${esc(a.name)}</span><span class="ds-likes">${icon('paw')}${likes}</span></div></div>`;
 const search=((p.body||'')+' '+sub+' '+a.name+' '+(p.tags||[]).join(' ')).toLowerCase();
 return `<div class="ds-card" data-go="post?id=${esc(p.id)}" data-search="${esc(search)}" data-topic="${esc(topic)}" role="button" tabindex="0">${media}${copy}</div>`;
}
const types = {harness:['Smart Harness','home_dev_harness.jpg'],house:['Smart House','home_dev_bed.jpg']};
const devImg=t=>types[t]?.[1]||'home_dev_harness.jpg';
const seed = () => ({version:1,selected:'lucky',profile:{name:'Kevin',avatar:'profile_avatar.jpg',location:'San Francisco, CA',bio:'A pet lover who enjoys sharing the daily moments with my furry friends.'},pets:[
 {id:'lucky',name:'Lucky',type:'Dog',breed:'Golden Retriever',sex:'Male',birth:'2023-06-03',weight:28,photo:'home_pet_lucky.jpg',scene:'real_lucky_rest.jpg',status:'Resting now'},
 {id:'milo',name:'Milo',type:'Dog',breed:'Labrador Retriever',sex:'Male',birth:'2024-03-10',weight:28,photo:'home_pet_milo.jpg',scene:'real_milo_play.jpg',status:'Walking now',abnormal:true,anomalies:[{label:'Persistent High Heart Rate',value:'125 bpm',note:'Sustained above normal canine range'}]},
 {id:'coco',name:'Coco',type:'Dog',breed:'Dachshund',sex:'Female',birth:'2022-09-12',weight:9,photo:'home_pet_coco.jpg',scene:'real_coco_sleep.jpg',status:'Playing now'},
 {id:'bobo',name:'Bobo',type:'Dog',breed:'Samoyed',sex:'Male',birth:'2025-01-18',weight:14,photo:'ins_p5.jpg',scene:'ins_p5.jpg',status:'Playing now'},
 {id:'hamm',name:'Hamm',type:'Dog',breed:'Siberian Husky',sex:'Male',birth:'2024-11-05',weight:24,photo:'ins_p4.jpg',scene:'ins_p4.jpg',status:'Resting now'}
 ],devices:[
 {id:'harness',name:'Smart Harness',type:'harness',pet:'lucky',online:true,battery:90,collarBattery:76,serial:'001'},
 {id:'house',name:'Smart House',type:'house',pet:'lucky',online:true,battery:86,serial:'001'},
 {id:'harness2',name:'Smart Harness',type:'harness',pet:'milo',online:true,battery:74,collarBattery:68,serial:'001'},
 {id:'house2',name:'Smart House',type:'house',pet:'coco',online:true,battery:78,serial:'001'}
],
 posts:authors.map((a,i)=>({id:'post'+i,author:a.id,body:['A quiet afternoon with my best friend. Every little moment matters. 🐾','Milo found a new favorite spot by the window. ☀️','Weekend adventures with this little explorer.','Our daily walk, a little longer today. 🌿','Happiness comes with four little paws.'][i],photos:[a.photo,'ins_p'+(i+2)+'.jpg'],tags:['PetLife',i%2?'CatLife':'DailyWalk'],likes:124+i*17,liked:false,saved:false,comments:[{name:'Kevin',text:'So lovely! 🐾'}],time:'Today'})).concat([0,1,2].map((i)=>({id:'my-post'+i,author:'me',body:['A little sunshine with Lucky. 🐾','Milo and his favorite window.','Coco is ready for a new adventure.'][i],photos:[['ins_p6.jpg','ins_p7.jpg','real_coco_sleep.jpg'][i]],tags:['PetLife'],likes:12+i*8,liked:false,saved:false,comments:[],time:'Yesterday'})).concat([
 {id:'op1',author:'oliver',body:'Morning sunbeam, right on schedule. ☀️',photos:['ins_p5.jpg'],tags:['PetLife','Cute'],likes:96,liked:false,saved:false,comments:[{name:'sophie.andduke',text:'That light is perfect!'}],time:'2 days ago'},
 {id:'op2',author:'oliver',body:'He claimed the new cushion before I could even sit down.',photos:['ins_p6.jpg','ins_p7.jpg'],tags:['Funny','PetLife'],likes:213,liked:false,saved:false,comments:[],time:'3 days ago'},
 {id:'op3',author:'oliver',body:'Leaf season means extra sniffs on every walk. 🍂',photos:['lucky_b1.jpg'],tags:['DailyWalk'],likes:168,liked:false,saved:false,comments:[{name:'max.and.me',text:'Same here, every single leaf.'}],time:'4 days ago'},
 {id:'op4',author:'oliver',body:'Waiting by the window for the mailman again.',photos:['ins_p4.jpg','real_lucky_rest.jpg'],tags:['Funny'],likes:74,liked:false,saved:false,comments:[],time:'5 days ago'},
 {id:'op5',author:'oliver',body:'Nap time is serious business.',photos:['coco_b2.jpg','milo_b.jpg'],tags:['PetLife','Cute'],likes:302,liked:false,saved:false,comments:[{name:'luna.daily',text:'Wish I could sleep like that.'}],time:'1 week ago'}
])),following:['sophie','luna'],friends:['sophie'],requests:[{author:'oliver',status:'pending'}],sentRequests:[],messagesRead:false,
 conversations:{},chats:{},consultations:[],records:[{id:'rec1',pet:'lucky',name:'Rabies vaccine',date:'2026-06-03',next:'2027-06-03',note:'Annual vaccination (sample)'}],events:[
 {id:'se1',pet:'lucky',type:'vaccine',title:'Rabies',date:'2026-06-03',nextDues:['2027-06-03'],dose:'1 mL',vet:'Sunset Animal Clinic',note:'Annual vaccination',done:true,result:'done',doneAt:'2026-06-03',reminder:'none',auto:false,source:'manual'},
 {id:'se2',pet:'lucky',type:'vaccine',title:'DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza)',date:'2026-04-18',nextDues:['2027-04-18'],dose:'1 mL',vet:'Sunset Animal Clinic',note:'Annual booster',done:true,result:'done',doneAt:'2026-04-18',reminder:'none',auto:false,source:'manual'},
 {id:'se3',pet:'lucky',type:'vaccine',title:'Bordetella (Kennel Cough)',date:'2026-08-21',nextDues:[{date:'2026-12-21',time:'09:00'},'2027-06-21'],dose:'1 mL',vet:'Sunset Animal Clinic',note:'Every 6-12 months',done:true,result:'done',doneAt:'2026-08-21',reminder:'none',auto:false,source:'manual'},
 {id:'se4',pet:'lucky',type:'medication',title:'Heartworm pill',note:'Give with breakfast.',repeat:{freq:'daily',interval:1,weekdays:[],times:['08:00'],start:'2026-12-12',end:{type:'never'}},reminder:'on',auto:false,source:'manual'},
 {id:'se5',pet:'lucky',type:'health',title:'Mild limping',date:'2026-12-15',time:'',note:'Slight favouring of the left hind leg after the park. Rest and monitor for 3 days.',symptom:'Limps on left hind leg',done:true,result:'done',doneAt:'2026-12-15 18:40',reminder:'none',auto:false,source:'manual'},
 {id:'se6',pet:'lucky',type:'lifestyle',title:'Moved to a new home',date:'2026-12-10',time:'',note:'New address saved. Fence and device locations updated.',done:true,result:'done',doneAt:'2026-12-10',reminder:'none',auto:false,source:'manual'},
 {id:'se7',pet:'lucky',type:'abnormal',title:'Out of zone',date:'2026-12-17',time:'14:32',note:'Left Home zone at 14:32. A voice cue was sent and Lucky came back 3 minutes later.',done:true,result:'done',doneAt:'2026-12-17 14:35',reminder:'none',auto:true,source:'fence'},
 {id:'se8',pet:'lucky',type:'health',title:'Sleep slightly longer than usual',date:'2026-12-17',time:'09:41',note:'Last night’s sleep was 24 minutes above the 7-day baseline. No action needed.',done:true,result:'done',doneAt:'2026-12-17 09:41',reminder:'none',auto:true,source:'health'},
 {id:'se9',pet:'lucky',type:'lifestyle',title:'Recall Basics completed',date:'2026-12-16',time:'18:20',note:'18-minute recall session finished with a 76 score and 71% response rate.',done:true,result:'done',doneAt:'2026-12-16 18:38',reminder:'none',auto:true,source:'training'},
 {id:'se10',pet:'lucky',type:'health',title:'Vet follow-up visit',date:'2026-12-20',time:'10:30',note:'Check the limp and review the booster plan.',reminder:'1d',done:false,result:'',auto:false,source:'manual'},
 {id:'se11',pet:'milo',type:'vaccine',title:'Rabies',date:'2026-02-11',nextDues:['2027-02-11'],dose:'1 mL',vet:'Bay Pet Care',note:'Annual vaccination',done:true,result:'done',doneAt:'2026-02-11',reminder:'none',auto:false,source:'manual'},
 {id:'se12',pet:'milo',type:'medication',title:'Eye drops',note:'One drop in each eye.',repeat:{freq:'daily',interval:1,weekdays:[],times:['08:00','13:00','20:00'],start:'2026-12-17',end:{type:'days',days:7}},reminder:'on',auto:false,source:'manual'},
 {id:'se13',pet:'milo',type:'lifestyle',title:'Annual checkup',note:'Yearly wellness exam at Bay Pet Care.',repeat:{freq:'yearly',interval:1,weekdays:[],times:['09:00'],start:'2026-03-01',end:{type:'never'}},reminder:'3d',auto:false,source:'manual'},
 {id:'se14',pet:'milo',type:'abnormal',title:'Harness battery low',date:'2026-12-17',time:'13:10',note:'Milo’s Smart Harness dropped to 18%. Charge it tonight to keep overnight data complete.',done:true,result:'done',doneAt:'2026-12-17 13:10',reminder:'none',auto:true,source:'harness'},
 {id:'se15',pet:'milo',type:'abnormal',title:'Resting heart rate above baseline',date:'2026-12-16',time:'20:02',note:'Resting heart rate stayed above Milo’s personal baseline during the evening rest. This is a trend hint, not a diagnosis.',done:true,result:'done',doneAt:'2026-12-16 20:02',reminder:'none',auto:true,source:'health'},
 {id:'se16',pet:'coco',type:'lifestyle',title:'Grooming',note:'Coat trim at the groomer.',repeat:{freq:'weekly',interval:6,weekdays:[4],times:['10:00'],start:'2026-11-05',end:{type:'never'}},reminder:'none',auto:false,source:'manual'},
 {id:'se17',pet:'coco',type:'other',title:'Weight check',note:'Log Coco’s weight once a month.',repeat:{freq:'monthly',interval:1,weekdays:[],times:['09:00'],start:'2026-12-01',end:{type:'never'}},reminder:'none',auto:false,source:'manual'}
],
eventLogs:[
 {id:'sl1',eventId:'se4',pet:'lucky',dueAt:'2026-12-12 08:00',doneAt:'2026-12-12 08:05',status:'done'},
 {id:'sl2',eventId:'se4',pet:'lucky',dueAt:'2026-12-13 08:00',doneAt:'2026-12-13 08:12',status:'done'},
 {id:'sl3',eventId:'se4',pet:'lucky',dueAt:'2026-12-14 08:00',doneAt:'2026-12-14 08:02',status:'done'},
 {id:'sl4',eventId:'se4',pet:'lucky',dueAt:'2026-12-15 08:00',doneAt:'2026-12-15 08:09',status:'done'},
 {id:'sl5',eventId:'se4',pet:'lucky',dueAt:'2026-12-16 08:00',doneAt:'2026-12-16 08:04',status:'done'},
 {id:'sl6',eventId:'se4',pet:'lucky',dueAt:'2026-12-17 08:00',doneAt:'2026-12-17 08:03',status:'done'},
 {id:'sl7',eventId:'se12',pet:'milo',dueAt:'2026-12-17 08:00',doneAt:'2026-12-17 08:10',status:'done'},
 {id:'sl8',eventId:'se12',pet:'milo',dueAt:'2026-12-17 13:00',doneAt:'2026-12-17 13:06',status:'done'},
 {id:'sl9',eventId:'se13',pet:'milo',dueAt:'2026-03-01 09:00',doneAt:'2026-03-01 09:30',status:'done'},
 {id:'sl10',eventId:'se16',pet:'coco',dueAt:'2026-11-05 10:00',doneAt:'2026-11-05 10:25',status:'done'},
 {id:'sl11',eventId:'se17',pet:'coco',dueAt:'2026-12-01 09:00',doneAt:'2026-12-01 09:15',status:'done'}
],geneticTests:[{id:'gt1',pet:'lucky',kitId:'MB-DNA-240618',petInfo:{name:'Lucky',type:'Dog',breed:'Golden Retriever',sex:'Male',birth:'2023-06-03',weight:28},status:'ready',carrier:'FedEx',tracking:'9400 1102 3344 5566',submittedAt:'2026-10-12',shippingAt:'2026-10-14',testingAt:'2026-10-15',reportAt:'2026-10-29'},{id:'gt2',pet:'lucky',kitId:'MB-DNA-251102',petInfo:{name:'Lucky',type:'Dog',breed:'Golden Retriever',sex:'Male',birth:'2023-06-03',weight:28},status:'submitted',carrier:'',tracking:'',submittedAt:'2026-11-14',shippingAt:'',testingAt:'',reportAt:''},{id:'gt3',pet:'bobo',kitId:'MB-DNA-251020',petInfo:{name:'Bobo',type:'Dog',breed:'Samoyed',sex:'Male',birth:'2025-01-18',weight:14},status:'testing',carrier:'UPS',tracking:'9400 1102 8899 0011',submittedAt:'2026-11-02',shippingAt:'2026-11-04',testingAt:'2026-11-06',reportAt:''}],vaccinations:[{id:'vac1',pet:'lucky',name:'Rabies',date:'2026-06-03',next:'2027-06-03',dose:'1 mL',vet:'Sunset Animal Clinic',note:'Annual vaccination'},{id:'vac2',pet:'lucky',name:'DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza)',date:'2026-04-18',next:'2027-04-18',dose:'1 mL',vet:'Sunset Animal Clinic',note:'Annual booster'},{id:'vac3',pet:'lucky',name:'Bordetella (Kennel Cough)',date:'2026-08-21',next:'2026-12-21',dose:'1 mL',vet:'Sunset Animal Clinic',note:'Every 6-12 months'},{id:'vac4',pet:'milo',name:'Rabies',date:'2026-02-11',next:'2027-02-11',dose:'1 mL',vet:'Bay Pet Care',note:'Annual vaccination'}],
 foods:[{id:'food1',name:'Daily Balance',brand:'MoonBack',type:'Dog'},{id:'food2',name:'Indoor Cat',brand:'Nature Care',type:'Cat'}],feeding:[{id:'feed1',pet:'lucky',name:'Breakfast',time:'08:00',grams:90,food:'food1',enabled:true},{id:'feed2',pet:'milo',name:'Dinner',time:'18:30',grams:45,food:'food2',enabled:true}],fences:{},shockEnabled:false,deviceOps:[],voiceClips:[],savedSounds:[],fencePrefs:{},warningPresets:[],geofences:[{id:'gf1',pet:'lucky',name:'Home zone',shape:'circle',center:{x:46,y:54},radius:150,points:[],enabled:true,sync:'active',updatedAt:'Nov 18 · 09:12'},{id:'gf2',pet:'lucky',name:'Grandma’s yard',shape:'quad',center:{x:70,y:38},radius:180,points:[{x:60,y:24},{x:84,y:30},{x:80,y:52},{x:56,y:44}],enabled:false,sync:'failed',updatedAt:'Nov 19 · 17:40'},{id:'gf3',pet:'milo',name:'Dog park',shape:'circle',center:{x:40,y:44},radius:220,points:[],enabled:true,sync:'active',updatedAt:'Nov 20 · 08:10'},{id:'gf4',pet:'lucky',name:'Back porch',shape:'circle',center:{x:28,y:70},radius:120,points:[],enabled:false,sync:'failed',updatedAt:'Nov 21 · 07:45'},{id:'gf6',pet:'lucky',name:'Cabin gate',shape:'circle',center:{x:78,y:66},radius:110,points:[],enabled:false,sync:'draft',updatedAt:'Nov 23 · 10:05'},{id:'gf5',pet:'lucky',name:'North trail',shape:'quad',center:{x:38,y:22},radius:160,points:[{x:24,y:12},{x:52,y:14},{x:50,y:36},{x:22,y:32}],enabled:false,sync:'draft',updatedAt:'Nov 22 · 16:20'},{id:'gf7',pet:'lucky',name:'Vet route',shape:'quad',center:{x:62,y:58},radius:140,points:[{x:54,y:48},{x:72,y:50},{x:70,y:68},{x:52,y:66}],enabled:false,sync:'draft',updatedAt:'Nov 24 · 08:40'}],trainingPlans:[{id:'pl1',pet:'lucky',name:'Backyard training',start:'2026-11-30',end:'2026-12-31',from:'08:00',to:'08:30',repeat:'weekly',days:[1,3,5],every:2,doneCount:3,totalCount:12,rects:[[{x:34,y:36},{x:68,y:36},{x:68,y:70},{x:34,y:70}]],warn:{on:true},levels:null},{id:'pl2',pet:'milo',name:'Puppy recall drill',start:'2026-10-06',end:'2026-11-10',from:'17:00',to:'17:30',repeat:'weekly',days:[2,4],every:2,doneCount:12,totalCount:12,rects:[[{x:30,y:40},{x:58,y:40},{x:58,y:66},{x:30,y:66}]],warn:{on:true},levels:null}],trPlanSeed:2,checkins:[],translations:[],feedback:[],member:false,memberTier:'plus',memberPlan:null,dataServices:{},cart:0,notifications:true,notif:{device:{offline:true,battery:true,error:true},data:{collect:true,sync:true},service:{account:true,updates:true},community:{likes:true,comments:true,follows:true}},language:'Follow demo',firmware:{},healthChecks:{},emptyMode:false,quickOrder:['pets','translation','devices','fence','training','genetic','events'],quickOn:['pets','translation','devices','fence','training','genetic','events'],quickV2:1
});
const STORE='moonback-interactive-offline-v1';
let storageAvailable=true,state;
try { const raw=JSON.parse(localStorage.getItem(STORE)||'null'); state=raw&&raw.version===1&&Array.isArray(raw.pets)&&Array.isArray(raw.devices)&&Array.isArray(raw.posts)?Object.assign(seed(),raw):seed(); state.devices=(state.devices||[]).filter(d=>d.type==='harness'||d.type==='house'); if(!state.devices.length||state.devAssign!==4){state.devices=seed().devices;state.devAssign=4;(state.pets||[]).forEach(p=>{const c=seed().pets.find(x=>x.id===p.id);if(c&&(p.breed==='British Shorthair'||p.breed==='Bichon Frise'))Object.assign(p,{type:c.type,breed:c.breed,weight:c.weight,status:c.status,scene:c.scene,anomalies:c.anomalies});});} } catch(e){state=seed();storageAvailable=false;}{const sp=seed().posts.filter(x=>!state.posts.some(p=>p&&p.id===x.id));if(sp.length)state.posts.push(...sp);}normalizeState(state);try{localStorage.setItem(STORE,JSON.stringify(state));}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));}catch(e){storageAvailable=false;$('#preview-state').textContent='● 会话模式 · 刷新可能重置';}}
function normalizeState(s){
 const base=seed(),rawPosts=Array.isArray(s.posts)?s.posts:null;
 const fallbackPhotos=['ins_p1.jpg','ins_p2.jpg','ins_p3.jpg','ins_p4.jpg','ins_p5.jpg','ins_p6.jpg','ins_p7.jpg','real_coco_sleep.jpg'];
 const valid=(rawPosts||[]).filter(p=>p&&typeof p==='object');
 s.posts=valid.map((p,i)=>{const ph=(Array.isArray(p.photos)?p.photos:[]).filter(u=>u&&typeof u==='string');return Object.assign({},p,{
  id:p.id||('post'+i),author:p.author||'me',body:p.body||'',
  photos:ph.length?ph:[fallbackPhotos[i%fallbackPhotos.length]],tags:Array.isArray(p.tags)?p.tags:[],
  likes:Number(p.likes)||0,liked:!!p.liked,saved:!!p.saved,
  comments:Array.isArray(p.comments)?p.comments:[],time:p.time||'Today'
 });});
 if(!s.posts.length)s.posts=base.posts;
 ['following','friends','requests','sentRequests','pets','devices','records','geneticTests','vaccinations','feeding','feedback','consultations','translations','checkins','geofences','deviceOps','voiceClips','savedSounds','warningPresets'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=base[k]||[];});
 // 新宠物与基因检测归属迁移：Bobo / Hamm（2026-12-03）
 if(s.petSeed!==2){(base.pets||[]).forEach(c=>{if(!s.pets.some(p=>p&&p.id===c.id))s.pets.push(Object.assign({},c));});const gb=(base.geneticTests||[]).find(g=>g.id==='gt3');if(gb){let gt=(s.geneticTests||[]).find(g=>g&&g.id==='gt3');if(!gt){gt=Object.assign({},gb,{petInfo:Object.assign({},gb.petInfo)});s.geneticTests.push(gt);}else{gt.pet=gb.pet;gt.petInfo=Object.assign({},gb.petInfo);}}s.petSeed=2;}
 // 已保存声音回填到翻译历史：旧缓存按文本 + 方向关联
 (s.savedSounds||[]).forEach(snd=>{const m=(s.translations||[]).find(t=>!t.soundId&&t.text===snd.text&&t.direction===snd.direction);if(m)m.soundId=snd.id;});
  // 设备命名迁移：旧版 Smart Dog Harness/House → Smart Harness/House
 (s.devices||[]).forEach(d=>{if(typeof d.name==='string')d.name=d.name.replace(/Smart\s+Dog\s+Harness/g,'Smart Harness').replace(/Smart\s+Dog\s+House/g,'Smart House');if(d.type==='harness'&&typeof d.collarBattery!=='number')d.collarBattery=({harness:76,harness2:68}[d.id]||80);});
 if(!s.profile||typeof s.profile!=='object')s.profile=base.profile;
 // 会员订阅：三档等级 + 按设备数据服务迁移（2026-12-07）
 if(!['free','plus','pro'].includes(s.memberTier))s.memberTier=s.memberTier==='premium'?'pro':'plus';
 if(!s.dataServices||typeof s.dataServices!=='object'||Array.isArray(s.dataServices))s.dataServices={};
 Object.keys(s.dataServices).forEach(id=>{const d=s.dataServices[id];if(d&&!['month','year'].includes(d.cycle))Object.assign(d,{plan:'mobile',cycle:'month',price:9});});
 if(s.memberPlan&&!['free','plus','pro'].includes(s.memberPlan.tier))s.memberPlan.tier=s.memberPlan.tier==='premium'?'pro':'plus';
 if(s.memberPlan&&typeof s.memberPlan.auto!=='boolean')s.memberPlan.auto=false;
 if(!s.memberPending||typeof s.memberPending!=='object'||!s.memberPending.tier)s.memberPending=null;
 if(s.member&&!s.memberPlan)s.memberPlan={tier:s.memberTier,cycle:'auto-year',price:({free:0,plus:79.9,pro:159.9})[s.memberTier]||79.9};
 if(s.profile&&typeof s.profile==='object'&&!s.profile.avatar)s.profile.avatar='profile_avatar.jpg';
 ['conversations','chats','fences','firmware','healthChecks','fencePrefs'].forEach(k=>{if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]=base[k]||{};});
 {const dn=base.notif;s.notif=(s.notif&&typeof s.notif==='object')?s.notif:{};Object.keys(dn).forEach(k=>{s.notif[k]=Object.assign({},dn[k],(s.notif[k]&&typeof s.notif[k]==='object')?s.notif[k]:{});});if(typeof s.notifications!=='boolean')s.notifications=true;}
 const qk=['pets','translation','devices','fence','training','genetic','events'];s.quickOrder=Array.isArray(s.quickOrder)?s.quickOrder.filter(k=>qk.includes(k)):[];qk.forEach(k=>{if(!s.quickOrder.includes(k))s.quickOrder.push(k);});s.quickOn=Array.isArray(s.quickOn)?s.quickOn.filter(k=>qk.includes(k)):[];if(!s.quickOn.length)s.quickOn=qk.slice();if(!s.quickV2){s.quickOn=qk.slice();s.quickV2=1;}
 // 事件（Events）种子 + 旧 records / vaccinations 迁移（只做一次）
 if(s.evSeed!==1){
  const se=(base.events||[]).map(e=>JSON.parse(JSON.stringify(e))),sl=(base.eventLogs||[]).map(l=>Object.assign({},l));
  s.events=Array.isArray(s.events)&&s.events.length?s.events:se;
  s.eventLogs=Array.isArray(s.eventLogs)&&s.eventLogs.length?s.eventLogs:sl;
  const seenEv=new Set(s.events.map(e=>e.pet+'|'+e.type+'|'+e.date+'|'+String(e.title||'').toLowerCase().split(' ')[0]));
  const legacy=[];
  (s.vaccinations||[]).forEach(v=>{const f=String(v.name||'').toLowerCase().split(' ')[0],key=v.pet+'|vaccine|'+v.date+'|'+f;if(seenEv.has(key))return;seenEv.add(key);legacy.push({id:'ev-'+v.id,pet:v.pet,type:'vaccine',title:v.name,date:v.date,nextDues:v.next?[v.next]:[],dose:v.dose||'',vet:v.vet||'',note:v.note||'',done:true,result:'done',doneAt:v.date||'',reminder:'none',auto:false,source:'manual'});});
  (s.records||[]).forEach(r=>{const isVac=/vaccin|rabies|dhpp|bordetella|distemper|parvo/i.test(r.name||''),type=isVac?'vaccine':'health',f=String(r.name||'').toLowerCase().split(' ')[0],key=r.pet+'|'+type+'|'+r.date+'|'+f;if(seenEv.has(key))return;seenEv.add(key);legacy.push({id:'ev-'+r.id,pet:r.pet,type,title:r.name,date:r.date,nextDues:isVac&&r.next?[r.next]:[],note:r.note||'',done:true,result:'done',doneAt:r.date||'',reminder:'none',auto:false,source:'manual'});});
  s.events=s.events.concat(legacy);
  s.records=[];s.vaccinations=[];
  s.evSeed=1;
 }
 // Events：Next due / On date 改为多日期列表（只做一次）
 if(s.evDues!==1){
  (s.events||[]).forEach(ev=>{
   if(ev.nextDue){if(!Array.isArray(ev.nextDues))ev.nextDues=[];if(ev.nextDues.indexOf(ev.nextDue)<0)ev.nextDues.push(ev.nextDue);}
   if('nextDue' in ev)delete ev.nextDue;
   const r=ev.repeat;
   if(r&&r.end&&r.end.type==='date'){
    if(!Array.isArray(r.end.dates))r.end.dates=r.end.date?[r.end.date]:[];
    if('date' in r.end)delete r.end.date;
   }
  });
  s.evDues=1;
 }
 // 演示围栏：旧缓存补齐 gf4~gf7 并按演示顺序排列（只做一次）
 if(s.gfSeed!==1){(base.geofences||[]).filter(g=>['gf4','gf5','gf6','gf7'].indexOf(g.id)>=0).forEach(g=>{if(!s.geofences.some(x=>x.id===g.id))s.geofences.push(Object.assign({},g,{center:Object.assign({},g.center),points:(g.points||[]).map(q=>Object.assign({},q))}));});s.gfSeed=1;}
 {const ord=['gf1','gf2','gf4','gf6','gf5','gf7'],rank=id=>{const i=ord.indexOf(id);return i<0?99:i;};
  const a=s.geofences.filter(g=>g.pet==='lucky'),b=s.geofences.filter(g=>g.pet!=='lucky');
  a.sort((x,y)=>rank(x.id)-rank(y.id));s.geofences=a.concat(b);}
 // 演示围栏的启停/同步状态：每次刷新都回到初始态（用户自建围栏不受影响）
 (base.geofences||[]).forEach(g=>{const cur=s.geofences.find(x=>x.id===g.id);
  if(cur){cur.enabled=g.enabled;cur.sync=g.sync;cur.updatedAt=g.updatedAt;}});
 // 围栏依附设备：没有关联设备的宠物不保留孤儿围栏
 {const hasDev=new Set((s.devices||[]).map(d=>d.pet));s.geofences=(s.geofences||[]).filter(g=>hasDev.has(g.pet));}
 if(s.trPlanSeed!==2){const tp=[];(s.geofences||[]).forEach(g=>{if(g.kind==='training'&&Array.isArray(g.plans))g.plans.forEach(pl=>tp.push({id:pl.id||uid(),pet:g.pet,name:g.name,start:pl.start,end:pl.end,from:pl.from,to:pl.to,repeat:pl.repeat,days:(pl.days||[]).slice(),every:pl.every}));});s.trainingPlans=(Array.isArray(s.trainingPlans)&&s.trainingPlans.length)?s.trainingPlans:tp;s.geofences=(s.geofences||[]).filter(g=>g.kind!=='training');s.trPlanSeed=2;}
 (s.geofences||[]).forEach(g=>{delete g.kind;delete g.plans;});
 if(!Array.isArray(s.trainingPlans))s.trainingPlans=[];
 (s.trainingPlans||[]).forEach(tp=>{if(!Array.isArray(tp.rects)||!tp.rects.length)tp.rects=[[{x:32,y:34},{x:68,y:34},{x:68,y:70},{x:32,y:70}]];if(!tp.warn||typeof tp.warn!=='object')tp.warn={on:true};if(!Array.isArray(tp.levels)||tp.levels.length!==4)tp.levels=null;if(typeof tp.doneCount!=='number')tp.doneCount=0;if(typeof tp.totalCount!=='number')tp.totalCount=12;});
 (s.geneticTests||[]).forEach(g=>{if(g.unseen===undefined)g.unseen=true;if(g.carrier===undefined)g.carrier='';if(g.shippingAt===undefined)g.shippingAt=(g.status==='testing'||g.status==='ready')?(g.testingAt||g.submittedAt||''):(g.status==='shipping'?(g.submittedAt||''):'');});
 return s;
}

const uploadedPhotos={}; let pendingPhotos=[],uploadGeneration=0,uploadReading=false,publishDraft={body:'',tags:''};
let current={page:'home',params:new URLSearchParams()},previousHash='',toastTimer,operationTimer,bindDoneTimer,transLiveTimer,modalCallback,modalFocus;
let view={topicPanelOpen:false,discoverTopic:'',appUpdateState:'',lgStep:'buttons',lgMode:'email',lgAgreed:false,lgCooldownUntil:0,devPick:'harness',feed:'for-you',profileTab:'posts',deviceFilter:'all',range:'today',hdTab:'baseline',hbTrendTab:'trend',hbVitalTab:'hr',date:'2026-10-29',loginMode:'phone',translationDirection:'human-pet',translationType:'Dog',transDir:{Dog:'human-pet',Cat:'human-pet'},transTypeOpen:false,transText:'',recording:false,translationResult:'',listen:false,talk:false,overlay:false,camera:'cam',firmwareStage:'ready',firmwareProgress:0,healthProgress:0,postImage:0,storyIndex:0,friendSearch:'',fenceRadius:150,fenceDraft:null,fePet:'',fenceAll:false,dayL3:{},fenceFind:null,fenceListen:null,fenceShockStep:0,fenceShockLevel:1,fenceShockMs:400,fenceShockUntil:0,gtStep:'scan',gtKit:'',gtVet:'',gtPet:'',gtExpanded:{},fePlace:'park',feVoiceUrls:{},fenceSuggest:null,fenceSuggestSeen:{},fenceTrend:{},feAutoMatch:true,fePlanMode:'choose',feRepeatOpen:false,fenceAway:{},fenceAwayDemo:false,memberTab:'plan',memberTier:'plus',memberCycle:'month',memberUpTier:'',memberUpCycle:'year',memberDownTier:'',memberDownCycle:'month',memberDataDevices:[],memberDataCycles:{},memberAgree:true};
let discoverSlidesTimer=null;
function startDiscoverSlides(){
 clearInterval(discoverSlidesTimer);discoverSlidesTimer=null;
 if(!['discover','author'].includes(current.page))return;
 const media=[...document.querySelectorAll('#app-content .ds-media[data-slides]')].filter(m=>{try{return JSON.parse(m.dataset.slides).length>1;}catch(e){return false;}});
 if(!media.length)return;
 discoverSlidesTimer=setInterval(()=>{
  media.forEach(m=>{
   if(m.closest('.ds-card')?.hidden)return;
   let urls;try{urls=JSON.parse(m.dataset.slides);}catch(e){return;}
   const i=(Number(m.dataset.slide||0)+1)%urls.length;
   m.dataset.slide=i;
   const im=m.querySelector('.ds-img');
   if(im){im.src=urls[i];im.classList.remove('ds-fade');void im.offsetWidth;im.classList.add('ds-fade');}
   m.querySelectorAll('.ds-dot').forEach((d,k)=>d.classList.toggle('on',k===i));
  });
 },3000);
}
const docs=[...document.querySelectorAll('.doc-page')];
const docMap=Object.fromEntries(docs.map(e=>[e.dataset.page,e]));
const modules=[['login','账户','lock'],['home','首页','home'],['monitor','实时看护','camera'],['health','健康','health'],['ai','AI 管家','ai'],['discover','发现','discover'],['profile','我的','profile']];
const moduleName=g=>(modules.find(x=>x[0]===g)||['','Home'])[1];
const titles={home:'','status-detail':'Today · Status Analysis','setup-choice':'Get started','family-join':'Join a family',health:'Health Analysis',ai:'AI Butler','daily-sleep':'Today’s Health Report','weekly-report':'Weekly Health Report','trend-analysis':'Weekly Health Report','report-history':'Report History',discover:'Discover',profile:'User profile',monitor:'Remote care',login:'',register:'Create account',forgot:'Reset password',pets:'My pets','pet-edit':'Add Pet','pet-detail':'Pet profile',devices:'All Devices','device-add':'Add device','device-detail':'Device details',translation:'Pet Language Translator',fence:'Electronic Fence',fences:'Manage fences','fence-edit':'New fence',history:'History',trajectory:'Location history',checkin:'Check-in',metric:'Health details','health-data':'Health Data',report:'Professional report',vets:'Online vets','vet-detail':'Vet profile',consult:'Consultation','consult-history':'Consultations',post:'Post',share:'Share Post',author:'User profile',publish:'Create a post',story:'Stories',topic:'Topic',messages:'Messages',chat:'Chat',friends:'Connections','friend-add':'Add friend','friend-requests':'Friend requests',mall:'Pet shop',product:'Product',settings:'Settings',notifications:'Notifications','app-update':'App update',personal:'Edit profile',password:'Change password',firmware:'Firmware update',feedback:'Feedback',contact:'Contact & Feedback',help:'Help & Feedback','help-article':'Help & Feedback',about:'About MoonBack',agreement:'Terms & privacy',membership:'MoonBack Plus','membership-upgrade':'Upgrade plan','membership-downgrade':'Downgrade plan',feeding:'Feeding plan','feeding-edit':'Feeding plan',foods:'My foods','food-add':'Add food','food-select':'Select food',genetic:'Genetic Test','genetic-new':'New Genetic Test','genetic-report':'Genetic Test Report','device-bind':'Bind a device',training:'Training','training-plan':'Training plan','training-history':'Training history','training-report':'Training Report','training-plan-report':'Training plan report'};
Object.assign(titles,{events:'Events','event-detail':'Event details','event-edit':'Event',privacy:'Privacy Policy',terms:'Terms of Service'});
const pet=()=>state.pets.find(p=>p.id===state.selected)||state.pets[0]||null;
const petName=id=>(state.pets.find(p=>p.id===id)||{}).name||'Unlinked';
const author=id=>id==='me'?{id:'me',name:state.profile.name,location:state.profile.location,avatar:state.profile.avatar||'profile_avatar.jpg',bio:state.profile.bio}:authors.find(a=>a.id===id)||authors[0];
const param=(name,def='')=>current.params.get(name)||def;
const query=(page,params={})=>page+(Object.keys(params).length?'?'+new URLSearchParams(params).toString():'');
function go(route){closeModal();if(!route)return;if(location.hash.slice(1)===route){readRoute();return;}try{history.pushState({mb:true},'','#'+route);}catch(e){try{location.hash=route;}catch(e2){}}readRoute();}
function back(){if(history.state&&history.state.mb){history.back();}else go(docMap[current.page].dataset.group);}
function selectPet(id){if(view.aiAttach&&view.aiAttach.url)URL.revokeObjectURL(view.aiAttach.url);view.aiAttach=null;view.aiMenu=false;view.aiPetMenu=false;if(id==='all'||state.pets.some(p=>p.id===id)){state.selected=id;view.hbCombo='';save();}}
function needPet(){return pet()?null:empty('No pets yet','Add a pet first, then try this feature.','pet-edit','Add pet');}
function relatedDevices(){return state.devices.filter(d=>state.selected==='all'||!d.pet||d.pet===pet()?.id);}
function metrics(){const n=pet()?.id==='milo'?1:pet()?.id==='coco'?2:0,week=view.range==='week',dateFactor=view.range==='date'?(Number(view.date.replace(/-/g,''))%7):0;return {steps:[5462,3210,4820][n]+(week?980:dateFactor*97),sleep:[8.5,12.2,9.1][n]+(week?.4:dateFactor/10),heart:[98,125,105][n]+(week?-4:dateFactor),temp:[38.5,38.3,38.6][n],breath:[22,25,24][n],hrv:[42,38,45][n],bowel:[2,1,2][n],activity:[2.5,1.8,2.2][n]};}
const metricInfo={steps:['Daily steps','steps',6000],sleep:['Sleep','h',8.5],heart:['Heart Rate','bpm',98],temp:['Body temperature','°C',38.5],breath:['Breathing Channel','breaths/min',22],hrv:['HRV','ms',42],bowel:['Toileting','times',2],activity:['Active time','h',2.5]};
function petOptions(includeNone=false){return (includeNone?[['','Link later / Shared device']]:[]).concat(state.pets.map(p=>[p.id,p.name]));}
function petStrip(all=true,addPet=true){return `<div class="pets">${state.pets.map(p=>`<button class="pet-chip ${state.selected===p.id?'active':''}" data-action="pet" data-id="${esc(p.id)}" aria-label="Switch pet ${esc(p.name)}">${`<span class="pet-avatar">${img(p.photo,'',p.name)}${p.abnormal?'<span class="pet-warn" title="Abnormal data risk" aria-label="Abnormal data risk">!</span>':''}${famIsSharedPet(p)?`<span class="pet-family-badge" title="Family pet" aria-label="Family pet">${icon('home')}</span>`:''}</span>`}<span>${esc(p.name)}</span></button>`).join('')}${all?`<button class="pet-chip ${state.selected==='all'?'active':''}" data-action="pet" data-id="all"><span class="pet-symbol">${icon('paw')}</span><span>All Pets</span></button>`:''}${addPet?`<button class="pet-chip" data-go="pet-edit"><span class="pet-symbol">${icon('plus')}</span><span>Add Pet</span></button>`:''}</div>`;}
function petSelect(label='Current pet',value=pet()?.id,change='select-pet'){return selectField(label,'pet',petOptions(),value,`data-change="${change}"`);}
function deviceCard(d){return `<button class="device-card" data-go="${query('device-detail',{id:d.id})}">${img(devImg(d.type),'',d.name)}<span class="info"><b>${esc(d.name)}</b><span class="badge ${d.online?'':'offline'}">${d.online?'● Connected':'● Offline'}</span><small> · ${d.battery}%</small><br><small>${esc(d.pet?petName(d.pet):'Shared device')}</small></span>${icon('arrow')}</button>`;}
function heading(title,link='',text='See All'){return `<div class="section-heading"><h3>${title}</h3>${link?navButton(link,text):''}</div>`;}
function segments(items,active,act){return `<div class="segments">${items.map(([value,label])=>`<button class="${value===active?'active':''}" data-action="${act}" data-value="${value}" aria-pressed="${value===active}">${label}</button>`).join('')}</div>`;}
function chart(metric='steps',large=false){const m=metrics(),v=m[metric]||m.steps;const series=Array.from({length:12},(_,i)=>25+((i*23+Math.round(v)*3+(view.range==='week'?17:0))%65));const points=series.map((n,i)=>`${10+i*28},${110-n}`).join(' ');return `<svg class="chart" viewBox="0 0 330 120" role="img" aria-label="${esc(metric)} ${esc(view.range)} trend"><path d="M10 25H320M10 65H320M10 105H320" stroke="#e5e9ec" stroke-width="1" fill="none"/>${metric==='steps'||metric==='bowel'?series.map((n,i)=>`<rect x="${11+i*27}" y="${110-n}" width="14" height="${n}" rx="3" fill="${i===7?'#2165b0':'#9cc4db'}"/>`).join(''):`<polygon points="10,110 ${points} 318,110" fill="#2165b00c"/><polyline points="${points}" fill="none" stroke="#397eab" stroke-width="2.3" stroke-linejoin="round"/>`}</svg><div class="chart-labels"><span>${view.range==='week'?'Mon':'00:00'}</span><span>${view.range==='week'?'Wed':'08:00'}</span><span>${view.range==='week'?'Fri':'16:00'}</span><span>${view.range==='week'?'Sun':'24:00'}</span></div>`;}
function rangeSelect(){return `${segments([['today','Today'],['week','7 Days'],['date','Date']],view.range,'range')}${view.range==='date'?`<label class="field">Date<input type="date" value="${esc(view.date)}" data-change="health-date"></label>`:''}`;}
function anomalyBanner(p){if(!(p.anomalies&&p.anomalies.length))return '';const a=p.anomalies[0];let h=`<div class="anomaly-banner">${icon('alert')}<div class="grow"><b>${esc(a.label)}</b>`;if(a.note)h+=`<small>${esc(a.note)}</small>`;h+=`</div>`;if(a.value)h+=`<span class="anomaly-val">${esc(a.value)}</span>`;h+=`</div>`;return h;}

/* ===== Add-device dialog (2026-11-15) ===== */
function devPickHtml(){return `<div class="dev-pick">
  <button class="dev-opt selected" data-action="pick-device" data-value="harness"><span class="dev-ic" style="background:#2165b0">${icon('paw')}</span><span class="dev-name">Smart Harness<small>Model 001</small></span><span class="dev-check">✓</span></button>
  <button class="dev-opt" data-action="pick-device" data-value="house"><span class="dev-ic" style="background:#c4b5e0">${icon('home')}</span><span class="dev-name">Smart House<small>Model 001</small></span><span class="dev-check"></span></button>
</div>`;}
function harnessSpecHtml(){
 const row=(k,v)=>`<div class="dev-spec-row"><span>${k}</span><span>${v}</span></div>`;
 const cur=pet()?.id||state.pets[0]?.id||'';
 const petSel=`<label class="field dev-field">Linked pet<select id="dev-pet">${state.pets.map(p=>`<option value="${esc(p.id)}" ${p.id===cur?'selected':''}>${esc(p.name)} · ${esc(p.type)}</option>`).join('')||'<option value="">No pets yet</option>'}</select></label>`;
 return `<div class="dev-spec">
  <div class="dev-spec-group"><h4>Device</h4>${row('Model','Smart Harness · 001')}${row('Platform','STM32L4A6 · 4G Cat.1 + eSIM')}${row('Device ID','15-digit IMEI')}</div>
  <div class="dev-spec-group"><h4>MQTT connection</h4>${row('Protocol','MQTT 3.1.1')}${row('Broker','mqtt.your-server.com:1883 (TLS 8883)')}${row('Client ID','pet_{IMEI}')}${row('Auth','Username = IMEI · Password = token')}${row('Keep Alive','60 s · Clean Session true')}${row('Payload','UTF-8 JSON · ts in Unix seconds')}</div>
  <div class="dev-spec-group"><h4>Topics</h4>${row('Up · data','pet/{devId}/up/data · QoS 0 · 30 s')}${row('Up · event','pet/{devId}/up/event · QoS 1')}${row('Up · voice / ack','pet/{devId}/up/voice · /up/ack')}${row('Down','pet/{devId}/down/cmd · /down/voice')}</div>
  <div class="dev-spec-group"><h4>Telemetry</h4>${row('GPS','lat / lon / alt / spd / hdg / hdop / sat')}${row('IMU','pitch / roll / yaw / temp')}${row('Health','steps / spo2')}${row('Battery','pct / vol / charging')}${row('Network','csq / rssi / operator')}</div>
  <div class="dev-spec-group"><h4>Events & config</h4>${row('Events','low_battery · geofence in/out · sos · online/offline · error')}${row('Config','set_interval 10-3600 s · set_fence')}${row('Voice','ADPCM 8 kHz · up to 30 s · HTTP upload')}</div>
 </div>
  ${petSel}
  <label class="field dev-field">Device ID (IMEI)<input id="dev-imei" value="868681071353013" maxlength="15" pattern="[0-9]{15}" inputmode="numeric"></label>
  <label class="field dev-field">Report interval (10-3600 s)<input id="dev-interval" type="number" value="30" min="10" max="3600"></label>`;
}
function tidyDeviceModal(){
 const x=$('#modal-layer .row.between .icon-btn');if(x)x.remove();
 const h=$('#modal-title');if(h)h.classList.add('dev-modal-title');
 const cancel=$('#modal-layer .secondary[data-action="close-modal"]');if(cancel)cancel.textContent='Cancel';
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
}
function showHarnessSpec(){
 modal('Smart Harness','','Add device',()=>{
  const idEl=document.querySelector('#dev-imei'),ivEl=document.querySelector('#dev-interval'),petEl=document.querySelector('#dev-pet');
  const id=String(idEl?.value||'868681071353013').trim();
  const interval=Number(ivEl?.value||30);
  const linked=petEl?String(petEl.value||''):(pet()?.id||'');
  state.devices.push({id:uid(),name:'Smart Harness',type:'harness',serial:id,pet:linked,online:true,battery:100,collarBattery:100});
  save();toast('Smart Harness added · report interval '+interval+'s');render(true);
 },harnessSpecHtml());tidyDeviceModal();
}
const FA_QUICK={"dog": {"vb": "0 0 576 512", "d": "M298.06,224,448,277.55V496a16,16,0,0,1-16,16H368a16,16,0,0,1-16-16V384H192V496a16,16,0,0,1-16,16H112a16,16,0,0,1-16-16V282.09C58.84,268.84,32,233.66,32,192a32,32,0,0,1,64,0,32.06,32.06,0,0,0,32,32ZM544,112v32a64,64,0,0,1-64,64H448v35.58L320,197.87V48c0-14.25,17.22-21.39,27.31-11.31L374.59,64h53.63c10.91,0,23.75,7.92,28.62,17.69L464,96h64A16,16,0,0,1,544,112Zm-112,0a16,16,0,1,0-16,16A16,16,0,0,0,432,112Z"}, "video": {"vb": "0 0 576 512", "d": "M336.2 64H47.8C21.4 64 0 85.4 0 111.8v288.4C0 426.6 21.4 448 47.8 448h288.4c26.4 0 47.8-21.4 47.8-47.8V111.8c0-26.4-21.4-47.8-47.8-47.8zm189.4 37.7L416 177.3v157.4l109.6 75.5c21.2 14.6 50.4-.3 50.4-25.8V127.5c0-25.4-29.1-40.4-50.4-25.8z"}, "microphone": {"vb": "0 0 352 512", "d": "M176 352c53.02 0 96-42.98 96-96V96c0-53.02-42.98-96-96-96S80 42.98 80 96v160c0 53.02 42.98 96 96 96zm160-160h-16c-8.84 0-16 7.16-16 16v48c0 74.8-64.49 134.82-140.79 127.38C96.71 376.89 48 317.11 48 250.3V208c0-8.84-7.16-16-16-16H16c-8.84 0-16 7.16-16 16v40.16c0 89.64 63.97 169.55 152 181.69V464H96c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16h-56v-33.77C285.71 418.47 352 344.9 352 256v-48c0-8.84-7.16-16-16-16z"}, "heartbeat": {"vb": "0 0 512 512", "d": "M320.2 243.8l-49.7 99.4c-6 12.1-23.4 11.7-28.9-.6l-56.9-126.3-30 71.7H60.6l182.5 186.5c7.1 7.3 18.6 7.3 25.7 0L451.4 288H342.3l-22.1-44.2zM473.7 73.9l-2.4-2.5c-51.5-52.6-135.8-52.6-187.4 0L256 100l-27.9-28.5c-51.5-52.7-135.9-52.7-187.4 0l-2.4 2.4C-10.4 123.7-12.5 203 31 256h102.4l35.9-86.2c5.4-12.9 23.6-13.2 29.4-.4l58.2 129.3 49-97.9c5.9-11.8 22.7-11.8 28.6 0l27.6 55.2H481c43.5-53 41.4-132.3-7.3-182.1z"},"device": {"vb": "0 0 24 24", "d": "M7 3h10v18H7zM10 17h4"},"training": {"vb": "0 0 24 24", "d": "M2 9h4v6H2zM6 10h3v4H6zM9 7h6v10H9zM15 10h3v4h-3zM18 9h4v6h-4z"},"dna": {"vb": "0 0 24 24", "d": "M4 3c0 6 16 6 16 12S4 21 4 21M20 3C20 9 4 9 4 15s16 6 16 6M7 6h10M7 12h10M7 18h10"}};
const faIcon=k=>`<svg class="quick-fa" viewBox="${FA_QUICK[k].vb}" aria-hidden="true"><path d="${FA_QUICK[k].d}"/></svg>`;
const QUICK_ITEMS=[
 {k:'pets',t:'My Pet',r:'pets',fi:'dog',si:'paw'},
 {k:'translation',t:'Voice Translation',r:'translation',fi:'microphone',si:'mic'},
 {k:'devices',t:'Device',r:'devices',fi:'device',si:'device'},
 {k:'fence',t:'Electronic Fence',r:'fence',fi:'',si:'geofence'},
 {k:'training',t:'Training',r:'training',fi:'training',si:'clock'},
 {k:'genetic',t:'Genetic Test',r:'genetic',fi:'dna',si:'dna'},
 {k:'events',t:'Events',r:'events',fi:'',si:'alert'}
];
const QUICK_MAX=8;
const quickItem=k=>QUICK_ITEMS.find(x=>x.k===k);
const quickIcon=x=>x.fi?faIcon(x.fi):icon(x.si);
function quickOrder(){const o=(state.quickOrder||[]).filter(quickItem);QUICK_ITEMS.forEach(x=>{if(!o.includes(x.k))o.push(x.k);});return o;}
function quickOnKeys(){return (state.quickOn||[]).filter(quickItem).slice(0,QUICK_MAX);}
function quickVisible(){const on=quickOnKeys();return quickOrder().filter(k=>on.includes(k)).map(quickItem);}
function quickSettingsHtml(){
 const on=quickOnKeys();
 return `<p class="qa-sub">Drag to reorder · Up to ${QUICK_MAX} shortcuts on Home</p><ul class="qa-list">${quickOrder().map(k=>{const x=quickItem(k),isOn=on.includes(k);return `<li class="qa-item${isOn?'':' is-off'}" data-key="${k}"><span class="qa-grip" role="button" tabindex="0" aria-label="Drag ${x.t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01"/></svg></span><span class="qa-ico">${icon(x.si)}</span><span class="qa-name">${x.t}</span><button type="button" class="qa-switch${isOn?' on':''}" data-action="qa-toggle" data-value="${k}" aria-pressed="${isOn}" aria-label="Show ${x.t} on Home"><span></span></button></li>`;}).join('')}</ul>`;
}
function openQuickSettings(){modal('Quick Access','',null,null,quickSettingsHtml(),'Done');}
function toggleQuick(k){
 const on=quickOnKeys();
 if(on.includes(k)){
  if(on.length===1){toast('Keep at least one shortcut on Home');return;}
  state.quickOn=on.filter(x=>x!==k);
 }else{
  if(on.length>=QUICK_MAX){toast(`Up to ${QUICK_MAX} shortcuts can be shown`);return;}
  state.quickOn=on.concat(k);
 }
 save();render(true);
 const btn=document.querySelector(`.qa-switch[data-value="${k}"]`);
 if(btn){const isOn=quickOnKeys().includes(k);btn.classList.toggle('on',isOn);btn.setAttribute('aria-pressed',String(isOn));const li=btn.closest('.qa-item');if(li)li.classList.toggle('is-off',!isOn);}
}
function home(){const p=pet(),m=metrics();const sleepText=Math.floor(m.sleep)+'h'+String(Math.round((m.sleep%1)*60)).padStart(2,'0')+'min';const sceneMap={'real_lucky_rest.jpg':'home_status_lucky.gif','real_lucky_rest.png':'home_status_lucky.gif','real_milo_play.jpg':'home_status_milo.gif','real_coco_sleep.jpg':'home_status_coco.gif'};const scene=p?(sceneMap[p.scene]||p.scene):'home_status_lucky.gif';return `${petStrip()}${!p?empty('Welcome to MoonBack','Add a pet and a device to start using MoonBack.','pet-edit','Add your first pet'):state.selected==='all'?`<div class="card soft"><h3 class="serif">All your little companions</h3><p class="muted">${state.pets.length} pets · ${state.devices.filter(d=>d.online).length} devices online</p></div>${state.pets.map(p=>`<button class="device-card" data-action="pet" data-id="${esc(p.id)}">${img(p.photo,'',p.name)}<span class="info"><b>${esc(p.name)}</b><small>${esc(p.status)} · View today’s status</small></span>${icon('arrow')}</button>`).join('')}`:`${anomalyBanner(p)}<div class="hero hero-v2"><div class="hero-left"><h3>${esc(p.name)} is<br>doing well today!</h3><span class="badge">${icon('moon')}${esc(p.status)}</span><div class="hero-metrics">${navButton('metric?kind=activity',`Activity<b>Normal</b>`,'')}${navButton('metric?kind=sleep',`Sleep<b>${sleepText}</b>`,'')}</div></div><div class="hero-pet-photo">${img(scene,'',p.name)}</div>${navButton('ai?prompt=sleep',`${icon('chart')} Sleep was slightly longer than usual. ${icon('arrow')}`,'insight')}</div>`}
<div class="section-heading home-section"><h3>Quick Access</h3><button class="text-btn" type="button" data-action="quick-settings">See All</button></div><div class="quick-grid">${quickVisible().map(x=>x.k==='fence'?`<button class="quick" data-action="fence-entry"><span class="quick-bubble">${quickIcon(x)}</span><span>${x.t}</span></button>`:navButton(x.r,`<span class="quick-bubble">${quickIcon(x)}</span><span>${x.t}</span>`,'quick')).join('')}</div>
${heading('Focus on '+esc(p?p.name:'Lucky')).replace('class="section-heading"','class="section-heading home-section"')}<button class="focus-card" data-go="ai?prompt=sleep"><span class="focus-dot">!</span><span>Sleep was slightly longer than usual.</span>${icon('arrow')}</button>
${heading(state.selected==='all'?'All Devices':(p?esc(p.name)+'’s Devices':'My Devices'),'devices','All Devices').replace('class="section-heading"','class="section-heading home-section"')}${relatedDevices().map(deviceCard).join('')||empty('No devices yet','Add a device to start tracking.')}${action('add-device-menu',icon('plus')+' Add Device','secondary')}`;}

/* ===== Events · pet event records (2026-12-17) ===== */
const EV_TYPES=[
 {k:'vaccine',t:'Vaccine',ic:'syringe'},
 {k:'medication',t:'Medication',ic:'pill'},
 {k:'health',t:'Health',ic:'health'},
 {k:'lifestyle',t:'Lifestyle',ic:'home'},
 {k:'abnormal',t:'Abnormal',ic:'alert'},
 {k:'other',t:'Other',ic:'file'}
];
const EV_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const EV_WEEKDAYS=[[1,'Mon'],[2,'Tue'],[3,'Wed'],[4,'Thu'],[5,'Fri'],[6,'Sat'],[0,'Sun']];
const EV_SOURCES={fence:'Fence',harness:'Smart Harness',health:'Health data',training:'Training',manual:'Manual'};
const EV_REMINDERS=[['none','No reminder'],['on','On due time'],['15m','15 minutes before'],['1h','1 hour before'],['1d','1 day before'],['3d','3 days before'],['custom','Custom…']];
const REM_UNITS=[['m','minute(s)'],['h','hour(s)'],['d','day(s)']];
const evType=k=>EV_TYPES.find(x=>x.k===k)||EV_TYPES[5];
const evPad=n=>String(n).padStart(2,'0');
const evDateStr=d=>`${d.getFullYear()}-${evPad(d.getMonth()+1)}-${evPad(d.getDate())}`;
const evParse=s=>{const a=String(s||'').split('-').map(Number);return new Date(a[0]||2026,(a[1]||1)-1,a[2]||1);};
const evAddDays=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;};
const evAddMonths=(d,n)=>{const day=d.getDate();const x=new Date(d.getFullYear(),d.getMonth()+n,1);const dim=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(day,dim));return x;};
const evKeyOf=(date,time)=>time?date+' '+time:date;
const evKeyDT=key=>{const p=String(key||'').split(' '),dt=evParse(p[0]);if(p[1]){const hm=p[1].split(':').map(Number);dt.setHours(hm[0]||0,hm[1]||0,0,0);}return dt;};
const evPrettyDate=s=>{if(!s)return '';const d=evParse(s);return EV_MONTHS[d.getMonth()]+' '+d.getDate()+(d.getFullYear()!==new Date().getFullYear()?', '+d.getFullYear():'');};
const evSourceLabel=s=>EV_SOURCES[s]||'Device';
const evReminderLabel=(r,c)=>{if(r==='custom'){const n=Math.max(1,Number(c&&c.n)||1),u=(c&&c.u)||'m',lab=REM_UNITS.find(i=>i[0]===u);return `${n} ${lab?lab[1]:'minute(s)'} before`;}const x=EV_REMINDERS.find(i=>i[0]===r);return x?x[1]:'No reminder';};
const evSeg=(items,active,act,key)=>`<div class="segments ev-seg">${items.map(([v,l])=>`<button type="button" class="${v===active?'active':''}" data-action="${act}"${key?` data-key="${key}"`:''} data-value="${v}" aria-pressed="${v===active}">${l}</button>`).join('')}</div>`;
function evTimes(r){const t=((r&&r.times)||[]).filter(Boolean);return (t.length?t:['09:00']).slice().sort();}
function evUntil(r){
 if(!r)return '';
 if(r.end&&r.end.type==='date'){const ds=evEndDates(r);return ds.length?ds[ds.length-1]:'';}
 if(r.end&&r.end.type==='days')return evDateStr(evAddDays(evParse(r.start),Math.max(1,Number(r.end.days)||1)-1));
 return '';
}
function evOccDates(r){
 const out=[],start=evParse(r.start),until=evUntil(r),iv=Math.max(1,Number(r.interval)||1),cap=760;
 if(!r.start)return out;
 if(r.end&&r.end.type==='date')return evEndDates(r).filter(d=>d>=r.start);
 if(r.freq==='weekly'){
  const wds=(r.weekdays&&r.weekdays.length?r.weekdays:[start.getDay()]).map(Number);
  let d=new Date(start.getFullYear(),start.getMonth(),start.getDate());
  while(out.length<cap){
   const ds=evDateStr(d);if(until&&ds>until)break;
   const diff=Math.round((evParse(ds)-start)/86400000);
   const w=Math.floor(diff/7);
   if(diff>=0&&w%iv===0&&wds.includes(d.getDay()))out.push(ds);
   d=evAddDays(d,1);
   if(diff>366*12)break;
  }
  return out;
 }
 if(r.freq==='monthly'||r.freq==='yearly'){
  const step=(r.freq==='monthly'?iv:12*iv);
  for(let i=0;i<300&&out.length<cap;i++){
   const d=evAddMonths(start,i*step),ds=evDateStr(d);
   if(until&&ds>until)break;
   if(ds>=r.start)out.push(ds);
  }
  return out;
 }
 let d=new Date(start.getFullYear(),start.getMonth(),start.getDate());
 while(out.length<cap){
  const ds=evDateStr(d);if(until&&ds>until)break;
  out.push(ds);d=evAddDays(d,iv);
 }
 return out;
}
function evOccs(ev){
 const r=ev.repeat;if(!r)return [];
 const times=evTimes(r),out=[];
 evOccDates(r).forEach(ds=>times.forEach(t=>out.push({key:ds+' '+t,date:ds,time:t,dt:evKeyDT(ds+' '+t)})));
 return out;
}
function evLogsFor(evId){return (state.eventLogs||[]).filter(l=>l.eventId===evId);}
function evDueObj(x){
 if(x&&typeof x==='object')return {date:String(x.date||''),time:String(x.time||'')};
 const s=String(x||'').trim(),p=s.split(/\s+/);return {date:p[0]||'',time:p[1]||''};
}
const evDueKey=o=>evKeyOf(o.date,o.time);
const evDueLabel=o=>evPrettyDate(o.date)+(o.time?' '+o.time:'');
function evDues(ev){
 const arr=ev&&Array.isArray(ev.nextDues)?ev.nextDues:(ev&&ev.nextDue?[ev.nextDue]:[]);
 return arr.map(evDueObj).filter(o=>/^\d{4}-\d{2}-\d{2}$/.test(o.date))
  .filter((o,i,a)=>a.findIndex(x=>evDueKey(x)===evDueKey(o))===i)
  .sort((a,b)=>evDueKey(a).localeCompare(evDueKey(b)));
}
function evEndDates(r){
 const e=r&&r.end,arr=e&&e.type==='date'?(Array.isArray(e.dates)?e.dates:(e.date?[e.date]:[])):[];
 return arr.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(String(d||''))).slice().sort().filter((d,i,a)=>a.indexOf(d)===i);
}
function evNext(ev){
 if(!ev||!ev.repeat)return null;
 const handled=new Set(evLogsFor(ev.id).map(l=>l.dueAt)),sn=ev.snoozes||{};
 for(const o of evOccs(ev)){
  if(handled.has(o.key))continue;
  let dt=o.dt;
  if(sn[o.key])dt=evKeyDT(sn[o.key]);
  return {key:o.key,date:evDateStr(dt),time:evPad(dt.getHours())+':'+evPad(dt.getMinutes()),dt,overdue:dt.getTime()<Date.now()};
 }
 return null;
}
function evOnceNext(ev){
 const dt=evKeyDT(evKeyOf(ev.date,ev.time||''));
 return {key:evKeyOf(ev.date,ev.time||''),date:ev.date,time:ev.time||'',dt,overdue:ev.date<today(),today:ev.date===today()};
}
function evRuleShort(r){
 if(!r)return '';
 const iv=Math.max(1,Number(r.interval)||1),times=evTimes(r).join(' / ');
 if(r.end&&r.end.type==='date'){const ds=evEndDates(r);if(ds.length)return 'On '+ds.map(evPrettyDate).join(', ')+' · '+times;}
 if(r.freq==='daily')return (iv>1?'Every '+iv+' days':'Daily')+' · '+times;
 if(r.freq==='weekly'){const wds=(r.weekdays&&r.weekdays.length?r.weekdays:[evParse(r.start).getDay()]).slice().sort((x,y)=>((x+6)%7)-((y+6)%7));return (iv>1?'Every '+iv+' wks':'Weekly')+' · '+wds.map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).join(', ')+' · '+times;}
 if(r.freq==='monthly')return (iv>1?'Every '+iv+' mos':'Monthly')+' · day '+evParse(r.start).getDate()+' · '+times;
 return (iv>1?'Every '+iv+' yrs':'Yearly')+' · '+evPrettyDate(r.start)+' · '+times;
}
function evRuleFull(r){
 if(!r)return '';
 const iv=Math.max(1,Number(r.interval)||1),times=evTimes(r).join(' / ');
 let s='';
 if(r.end&&r.end.type==='date'){const ds=evEndDates(r);if(ds.length)return 'On '+ds.map(evPrettyDate).join(', ')+' at '+times;}
 if(r.freq==='daily')s=`Every ${iv} day${iv>1?'s':''} at ${times}`;
 else if(r.freq==='weekly'){const wds=(r.weekdays&&r.weekdays.length?r.weekdays:[evParse(r.start).getDay()]);s=`Every ${iv} week${iv>1?'s':''} on ${wds.map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).join(', ')} at ${times}`;}
 else if(r.freq==='monthly')s=`Every ${iv} month${iv>1?'s':''} on day ${evParse(r.start).getDate()} at ${times}`;
 else s=`Every ${iv} year${iv>1?'s':''} on ${evPrettyDate(r.start)} at ${times}`;
 if(r.end&&r.end.type==='days')s+=` · for ${r.end.days} day${Number(r.end.days)>1?'s':''}`;
 return s;
}
function evWhenChip(next){
 if(!next)return '';
 if(next.overdue)return '<span class="ev-st overdue">Overdue</span>';
 if(next.date===today())return `<span class="ev-st today">Today${next.time?' '+next.time:''}</span>`;
 return `<span class="ev-st">${evPrettyDate(next.date)}${next.time?' '+next.time:''}</span>`;
}
function evUpcoming(p){
 const out=[];
 state.events.filter(e=>e.pet===p.id).forEach(ev=>{
  if(ev.type==='vaccine'&&!ev.repeat){
   const dues=evDues(ev);
   if(dues.length){dues.forEach(o=>{const key=evDueKey(o),dt=evKeyDT(key);out.push({ev,next:{key,date:o.date,time:o.time,dt,overdue:dt.getTime()<Date.now(),today:o.date===today(),vaccineDue:true}});});return;}
  }
  if(ev.repeat){const n=evNext(ev);if(n)out.push({ev,next:n});return;}
  if(!ev.done&&ev.result!=='skipped')out.push({ev,next:evOnceNext(ev)});
 });
 return out.sort((a,b)=>a.next.dt-b.next.dt);
}
function evHistory(p){
 const out=[];
 state.events.filter(e=>e.pet===p.id).forEach(ev=>{
  if(ev.repeat){evLogsFor(ev.id).forEach(l=>out.push({ev,at:l.doneAt||l.dueAt,dueAt:l.dueAt,status:l.status||'done'}));}
  else if(ev.done||ev.result){out.push({ev,at:ev.doneAt||ev.date,dueAt:evKeyOf(ev.date,ev.time||''),status:ev.result||'done'});}
 });
 return out.sort((a,b)=>String(b.at).localeCompare(String(a.at)));
}
function evHistSub(h){
 const p=String(h.dueAt||'').split(' ');
 return evPrettyDate(p[0])+(p[1]?' '+p[1]:'');
}
function evRow(ev,next,history){
 const t=evType(ev.type);
 const sub=history?`${ev.auto?'Auto · ':''}${evHistSub(next)}`:(ev.repeat?evRuleShort(ev.repeat):(next.vaccineDue?`Next due · ${evDueLabel({date:next.date,time:next.time})}`:((ev.note||'One-time event').slice(0,46))));
 const right=history?`<span class="ev-st ${next.status==='skipped'?'skip':''}">${next.status==='skipped'?'Skipped':'Done'}</span>`:evWhenChip(next);
 const dueAttr=!history&&next&&next.vaccineDue?` data-due="${esc(next.key)}"`:'';
 const check=history?'':`<button type="button" class="ev-check" data-action="event-done" data-value="${esc(ev.id)}"${dueAttr} aria-label="Mark ${esc(ev.title)} done">${icon('check')}</button>`;
 return `<div class="ev-item"><button type="button" class="ev-main" data-go="event-detail?id=${esc(ev.id)}"><span class="ev-ic ev-ic-${esc(ev.type)}">${icon(t.ic)}</span><span class="ev-txt"><b>${esc(ev.title)}</b><small>${esc(sub)}</small></span>${right}</button>${check}</div>`;
}
function eventsPage(){
 if(needPet())return needPet();
 const p=pet(),tab=view.evTab==='history'?'history':'upcoming',flt=view.evFilter||'';
 const head=`${petStrip()}${evSeg([['upcoming','Upcoming'],['history','History']],tab,'ev-tab')}<div class="ev-pills">${[['','All']].concat(EV_TYPES.map(t=>[t.k,t.t])).map(([k,lab])=>`<button type="button" class="ev-pill${flt===k?' on':''}" data-action="ev-filter" data-value="${k}">${esc(lab)}</button>`).join('')}</div>`;
 if(tab==='history'){
  let list=evHistory(p);if(flt)list=list.filter(x=>x.ev.type===flt);
  if(!list.length)return head+empty('No past events yet','Finished and skipped events will show up here.');
  return head+`<div class="ev-list">${list.map(x=>evRow(x.ev,x,true)).join('')}</div>`;
 }
 let list=evUpcoming(p);if(flt)list=list.filter(x=>x.ev.type===flt);
 if(!list.length)return head+empty('Nothing coming up','Add an event to plan vaccines, medication or anything else.','event-edit','Add event');
 return head+`<div class="ev-list">${list.map(x=>evRow(x.ev,x.next,false)).join('')}</div>`;
}
function eventDetail(){
 const ev=state.events.find(x=>x.id===param('id'));
 if(!ev)return empty('Event not found','It may have been removed.','events','Back to Events');
 const t=evType(ev.type),p=state.pets.find(x=>x.id===ev.pet);
 const isDone=!!ev.done||!!ev.result;
 const next=ev.repeat?evNext(ev):(!isDone?evOnceNext(ev):null);
 const li=(k,v)=>v?`<div class="list-row ev-info-row"><span class="grow">${k}</span><span class="ev-iv">${v}</span></div>`:'';
 const when=ev.repeat?evRuleFull(ev.repeat):`${evPrettyDate(ev.date)}${ev.time?' · '+ev.time:''}`;
 const recent=ev.repeat?evLogsFor(ev.id).slice().sort((a,b)=>String(b.doneAt||b.dueAt).localeCompare(String(a.doneAt||a.dueAt))).slice(0,8):[];
 let ops='';
 if(ev.repeat)ops=`<button class="primary" data-action="event-done" data-value="${esc(ev.id)}">${icon('check')} Mark done</button><div class="ev-ops2"><button class="secondary" data-action="event-skip" data-value="${esc(ev.id)}">Skip</button><button class="secondary" data-action="event-snooze" data-value="${esc(ev.id)}">Snooze 1 day</button></div>`;
 else if(!isDone)ops=`<button class="primary" data-action="event-done" data-value="${esc(ev.id)}">${icon('check')} ${ev.auto?'Mark resolved':'Mark done'}</button><button class="secondary" data-action="event-skip" data-value="${esc(ev.id)}">Skip</button>`;
 else if(ev.type==='vaccine'&&evDues(ev).length)ops=`<button class="primary" data-action="ev-booster" data-value="${esc(ev.id)}">${icon('syringe')} Record booster</button>`;
 const info=[
  li('Pet',p?esc(p.name):''),
  li(ev.repeat?'Repeat':'When',esc(when)),
  ev.repeat&&ev.repeat.end&&ev.repeat.end.type==='days'?li('Duration',`${ev.repeat.end.days} day(s)`):'',
  ev.repeat&&ev.repeat.end&&ev.repeat.end.type==='date'?li('Dates',esc(evEndDates(ev.repeat).map(evPrettyDate).join(' · '))):'',
  next?li('Next',`<span class="ev-st ${next.overdue?'overdue':''}">${next.overdue?'Overdue · ':''}${esc(evPrettyDate(next.date)+(next.time?' '+next.time:''))}</span>`):'',
  ev.type==='vaccine'?evDues(ev).map((o,i)=>li(i===0?'Next due':'',esc(evDueLabel(o)))).join(''):'',
  ev.dose?li('Dose',esc(ev.dose)):'',
  ev.vet?li('Vet / clinic',esc(ev.vet)):'',
  ev.symptom?li('Symptoms',esc(ev.symptom)):'',
  ev.reminder&&ev.reminder!=='none'?li('Reminder',esc(evReminderLabel(ev.reminder,ev.reminderCustom))):'',
  ev.auto?li('Source','Auto · '+esc(evSourceLabel(ev.source))):''
 ].join('');
 return `<div class="ev-dhead"><span class="ev-ic ev-ic-${esc(ev.type)}">${icon(t.ic)}</span><div class="ev-dhead-txt"><h3>${esc(ev.title)}</h3><div class="ev-tags"><span class="ev-type-chip">${t.t}</span>${isDone?`<span class="ev-st ${ev.result==='skipped'?'skip':''}">${ev.result==='skipped'?'Skipped':'Done'}</span>`:''}${ev.auto?'<span class="ev-auto">Auto</span>':''}</div></div></div>
 <div class="card ev-info">${info}</div>
 ${ev.note?`<div class="card ev-note"><small>Notes</small><p>${esc(ev.note)}</p></div>`:''}
 ${ev.repeat?`<div class="card ev-recent"><h4 class="ev-h4">Recent</h4>${recent.length?recent.map(l=>`<div class="ev-log"><span class="ev-log-dot${l.status==='skipped'?' skip':''}"></span><span class="grow"><b>${esc(l.dueAt)}</b><small>${l.status==='skipped'?'Skipped':'Done'}${l.doneAt?' · '+esc(l.doneAt):''}</small></span></div>`).join(''):'<p class="muted">No check-ins yet.</p>'}</div>`:''}
 ${ops?`<div class="ev-actions">${ops}</div>`:''}
 <div class="ev-ops2 ev-edit-row"><button class="secondary" data-go="event-edit?id=${esc(ev.id)}">${icon('edit')} Edit</button><button class="danger" data-action="event-delete" data-value="${esc(ev.id)}">${icon('trash')} Delete</button></div>`;
}
function evDraftInit(ev){
 const r=ev&&ev.repeat;
 return {
  id:ev?ev.id:'',
  pet:(ev&&ev.pet)||(pet()?.id||state.pets[0]?.id||''),
  type:(ev&&ev.type)||'other',
  title:ev?ev.title||'':'',
  note:ev?ev.note||'':'',
  mode:r?'repeat':'once',
  date:ev?(r?r.start:(ev.date||today())):today(),
  time:ev&&!r?ev.time||'':'',
  freq:r?r.freq||'daily':'daily',
  interval:r?(r.interval||1):1,
  weekdays:r&&r.weekdays?(r.weekdays||[]).slice():[],
  times:r?(r.times&&r.times.length?r.times.slice():['08:00']):['08:00'],
  endType:r?(r.end&&r.end.type)||'never':'never',
  endDays:r&&r.end&&r.end.days?r.end.days:7,
  endDates:r&&r.end&&r.end.type==='date'?evEndDates(r):[],
  reminder:(ev&&ev.reminder)||'none',
  reminderCustom:ev&&ev.reminderCustom?{n:ev.reminderCustom.n,u:ev.reminderCustom.u}:{n:30,u:'m'},
  dose:(ev&&ev.dose)||'',
  vet:(ev&&ev.vet)||'',
  symptom:(ev&&ev.symptom)||'',
  nextDues:ev?evDues(ev).map(o=>({date:o.date,time:o.time})):((ev&&ev.type)||'vaccine')==='vaccine'?[{date:'',time:''}]:[]
 };
}
function eventEdit(){
 if(!view.evDraft)view.evDraft=evDraftInit(state.events.find(x=>x.id===param('id'))||null);
 const d=view.evDraft,editing=!!d.id;
 if(!state.pets.length)return empty('No pets yet','Add a pet first, then create events.','pet-edit','Add pet');
 const petOpts=state.pets.map(p=>`<option value="${esc(p.id)}" ${p.id===d.pet?'selected':''}>${esc(p.name)}</option>`).join('');
 const typeBtns=EV_TYPES.map(t=>`<button type="button" class="ev-type${d.type===t.k?' on':''}" data-action="ev-set" data-key="type" data-value="${t.k}"><span class="ev-ic ev-ic-${t.k}">${icon(t.ic)}</span><span>${t.t}</span></button>`).join('');
 const unit=({daily:'day(s)',weekly:'week(s)',monthly:'month(s)',yearly:'year(s)'})[d.freq]||'day(s)';
 if(d.endType==='date'&&(!Array.isArray(d.endDates)||!d.endDates.length))d.endDates=[''];
 const endDateBlock=d.endType==='date'?`<div class="field ev-subfield">On dates<div class="ev-times">${d.endDates.map((dt,i)=>`<span class="ev-time"><input type="date" name="ev-enddate" value="${esc(dt)}" data-ev-field="endDates" data-ev-array="endDates" data-ev-index="${i}" required><button type="button" class="ev-time-x" data-action="ev-date-del" data-key="endDates" data-value="${i}" aria-label="Remove date">${icon('close')}</button></span>`).join('')}</div>${d.endDates.length<8?`<button type="button" class="ev-addtime" data-action="ev-date-add" data-key="endDates">${icon('plus')} Add date</button>`:''}</div>`:'';
 const once=`${field('Date','date',d.date,'date','required data-ev-field="date"')}${field('Time (optional)','time',d.time,'time','data-ev-field="time"')}`;
 const repeat=`<label class="field">Frequency<select data-ev-change="freq"><option value="daily" ${d.freq==='daily'?'selected':''}>Daily</option><option value="weekly" ${d.freq==='weekly'?'selected':''}>Weekly</option><option value="monthly" ${d.freq==='monthly'?'selected':''}>Monthly</option><option value="yearly" ${d.freq==='yearly'?'selected':''}>Yearly</option></select></label>`+
  `<label class="field">Every<span class="ev-inline"><input name="interval" type="number" min="1" max="365" value="${esc(d.interval)}" data-ev-field="interval" required><span>${unit}</span></span></label>`+
  (d.freq==='weekly'?`<div class="field">On days<div class="ev-days">${EV_WEEKDAYS.map(([n,l])=>`<button type="button" class="ev-day${(d.weekdays||[]).includes(n)?' on':''}" data-action="ev-weekday" data-value="${n}">${l}</button>`).join('')}</div></div>`:'')+
  `<div class="field">Times<div class="ev-times">${d.times.map((t,i)=>`<span class="ev-time"><input type="time" name="ev-time" value="${esc(t)}" data-ev-field="time" data-ev-array="times" data-ev-index="${i}" required>${d.type==='medication'?`<button type="button" class="ev-time-x" data-action="ev-time-del" data-value="${i}" aria-label="Remove time">${icon('close')}</button>`:''}</span>`).join('')}</div>${d.type==='medication'&&d.times.length<8?`<button type="button" class="ev-addtime" data-action="ev-time-add">${icon('plus')} Add time</button>`:''}</div>`+
  `<div class="field">Ends${evSeg([['never','Never'],['days','After X days'],['date','On date']],d.endType,'ev-set','endType')}${d.endType==='days'?`<label class="field ev-subfield">Repeat for<span class="ev-inline"><input name="endDays" type="number" min="1" max="365" value="${esc(d.endDays)}" data-ev-field="endDays" required><span>day(s)</span></span></label>`:''}${endDateBlock}</div>`+
  field('Start date','startDate',d.date,'date','required data-ev-field="date"');
 const nextDueBlock=`<div class="field">Next due date & time (optional)<div class="ev-times">${(d.nextDues||[]).map((q,i)=>{const o=evDueObj(q);return `<span class="ev-time ev-due"><input type="date" name="ev-nextdue" value="${esc(o.date)}" data-ev-field="nextDues" data-ev-due-index="${i}" data-ev-due-part="date" aria-label="Next due date"><input type="time" name="ev-nextduetime" value="${esc(o.time)}" data-ev-field="nextDues" data-ev-due-index="${i}" data-ev-due-part="time" aria-label="Next due time"><button type="button" class="ev-time-x" data-action="ev-date-del" data-key="nextDues" data-value="${i}" aria-label="Remove date">${icon('close')}</button></span>`;}).join('')}</div>${(d.nextDues||[]).length<8?`<button type="button" class="ev-addtime" data-action="ev-date-add" data-key="nextDues">${icon('plus')} Add date</button>`:''}</div>`;
 const extra=d.type==='vaccine'?(d.mode==='repeat'?nextDueBlock:'')+field('Dose (optional)','dose',d.dose,'text','maxlength="30" data-ev-field="dose"')+field('Vet / clinic (optional)','vet',d.vet,'text','maxlength="80" data-ev-field="vet"'):d.type==='medication'?field('Dose (optional)','dose',d.dose,'text','maxlength="60" data-ev-field="dose"'):d.type==='health'?field('Symptoms (optional)','symptom',d.symptom,'text','maxlength="120" data-ev-field="symptom"'):'';
 return form('event',
  `<label class="field">Pet<select name="pet">${petOpts}</select></label>`+
  `<div class="field">Type<div class="ev-types">${typeBtns}</div></div>`+
  field('Title','title',d.title,'text','required maxlength="80" data-ev-field="title"')+
  `<div class="field">Repeat${evSeg([['once','One-time'],['repeat','Repeat']],d.mode,'ev-set','mode')}</div>`+
  (d.mode==='once'?once:repeat)+
  extra+
  selectField('Reminder','reminder',EV_REMINDERS,d.reminder,'data-ev-change="reminder"')+
  (d.reminder==='custom'?`<div class="field ev-subfield">Remind me before<span class="ev-inline"><input type="number" name="reminderN" min="1" max="999" value="${esc(d.reminderCustom&&d.reminderCustom.n||30)}" data-ev-field="reminderN" required><select name="reminderU" data-ev-field="reminderU">${REM_UNITS.map(([v,l])=>`<option value="${v}" ${((d.reminderCustom&&d.reminderCustom.u)||'m')===v?'selected':''}>${l}</option>`).join('')}</select></span></div>`:'')+
  `<label class="field">Notes<textarea name="note" maxlength="500" data-ev-field="note">${esc(d.note)}</textarea></label>`,
  editing?'Save changes':'Save event');
}
function evBooster(ev,due){
 const t=today();
 const dues=evDues(ev),target=due&&dues.some(o=>evDueKey(o)===due)?due:evDueKey(dues[0]||{date:'',time:''});
 const src=evDueObj(target||dues[0]||''),nm=evAddMonths(evParse(src.date||t),12);
 const nv=Object.assign({},ev,{id:uid(),date:t,nextDues:[{date:evDateStr(nm),time:src.time}],done:true,result:'done',doneAt:t,repeat:null,auto:false,source:'manual'});
 delete nv.nextDue;delete nv.snoozes;
 state.events.push(nv);
 ev.nextDues=dues.filter(o=>evDueKey(o)!==target);delete ev.nextDue;
 save();
}
function evFieldSync(el){
 if(!view.evDraft)return;
 const k=el.dataset.evField;
 if(el.dataset.evDueIndex!==undefined){const i=Number(el.dataset.evDueIndex),part=el.dataset.evDuePart,arr=view.evDraft.nextDues=view.evDraft.nextDues||[];const o=evDueObj(arr[i]||'');o[part]=el.value;arr[i]=o;return;}
 if(el.name==='reminderN'||el.name==='reminderU'){view.evDraft.reminderCustom=view.evDraft.reminderCustom||{n:30,u:'m'};view.evDraft.reminderCustom[el.name==='reminderN'?'n':'u']=el.name==='reminderN'?Math.max(1,Number(el.value)||1):el.value;return;}
 if(el.dataset.evIndex!==undefined){const arr=el.dataset.evArray||'times';view.evDraft[arr]=view.evDraft[arr]||[];view.evDraft[arr][Number(el.dataset.evIndex)]=el.value;}
 else view.evDraft[k]=el.value;
}
document.addEventListener('input',e=>{const el=e.target.closest&&e.target.closest('[data-ev-field]');if(el)evFieldSync(el);});
document.addEventListener('change',e=>{
 const ch=e.target.closest&&e.target.closest('[data-ev-change]');
 if(ch&&view.evDraft){view.evDraft[ch.dataset.evChange]=ch.value;render(true);return;}
 const el=e.target.closest&&e.target.closest('[data-ev-field]');if(el)evFieldSync(el);
});

/* ===== Health data · 7-day baseline & analysis (2026-12-03) ===== */
const HD_DAYS=['10/23','10/24','10/25','10/26','10/27','10/28','10/29'];
const HD_METRICS=[
 {k:'steps',label:'Daily steps',unit:'steps',u:'harness'},
 {k:'active',label:'Active time',unit:'h',u:'harness'},
 {k:'sleep',label:'Sleep duration',unit:'h',u:'sleep'},
 {k:'bed',label:'In-bed time',unit:'h',u:'house'},
 {k:'rest',label:'Resting time',unit:'h',u:'house'},
 {k:'heart',label:'Heart rate',unit:'bpm',u:'vital'},
 {k:'breath',label:'Breathing rate',unit:'breaths/min',u:'vital'},
 {k:'temp',label:'Body temperature',unit:'°C',u:'vital'},
 {k:'hrv',label:'HRV',unit:'ms',u:'vital'}
];
const HD_BASE={steps:[5462,3210,4820],active:[2.5,1.8,2.2],sleep:[8.5,12.2,9.1],bed:[9.2,10.6,10.1],rest:[11.4,13.2,12.3],heart:[98,125,105],breath:[22,25,24],temp:[38.5,38.3,38.6],hrv:[42,38,45]};
function hdCaps(p){const ds=(state.devices||[]).filter(d=>d.pet===p?.id);return{harness:ds.some(d=>d.type==='harness'),house:ds.some(d=>d.type==='house'),genetic:(state.geneticTests||[]).some(g=>g.pet===p?.id)};}
function hdRows(p){const c=hdCaps(p);return HD_METRICS.filter(m=>m.u==='harness'?c.harness:c.house);}
function hdIdx(p){return p?.id==='milo'?1:p?.id==='coco'?2:0;}
function hdValue(p,k,i){const b=HD_BASE[k][hdIdx(p)],pat=[-5,-2,3,0,4,-1,2][i];
 if(k==='steps')return Math.round(b*(1+pat/100)).toLocaleString();
 if(k==='heart')return String(Math.round(b+pat*0.7));
 if(k==='breath')return String(Math.round(b+pat*0.15));
 if(k==='hrv')return String(Math.round(b+pat*0.3));
 return (b+pat*(k==='temp'?0.02:0.05)).toFixed(1);}
function hdTone(k){const m={steps:['#eaf7ef','#2fae61','#1d7b43'],active:['#fff2e6','#e08b34','#a85d1d'],sleep:['#f0edfb','#7b6bd6','#5d51ad'],bed:['#edf3fb','#628bd1','#446aa8'],rest:['#eef8f7','#4ba89b','#347f75'],heart:['#fdeeee','#d65757','#ad3e3e'],breath:['#eaf5fd','#4b95c9','#36779f'],temp:['#fff1e8','#e18a4f','#b96b32'],hrv:['#f4edfb','#a36ad1','#7e4ba8']};return m[k]||m.steps;}
function hdGoal(k){return ({steps:10000,active:4,sleep:8,bed:10,rest:12,heart:120,breath:24,temp:38.5,hrv:45})[k]||1;}
function hdFmt(k,v){if(k==='steps')return Math.round(v).toLocaleString();if(k==='heart'||k==='breath'||k==='hrv')return String(Math.round(v));return Number(v).toFixed(1);}
function hdAvg(p,k){return HD_DAYS.reduce((s,_,i)=>s+Number(hdValue(p,k,i).replace(/,/g,'')),0)/HD_DAYS.length;}
function hdArt(k){const a={
 steps:`<svg viewBox="0 0 48 48" fill="currentColor"><ellipse cx="14" cy="16" rx="4" ry="5"/><ellipse cx="24" cy="11" rx="4" ry="5"/><ellipse cx="34" cy="16" rx="4" ry="5"/><path d="M24 20c-8 0-13 6-13 12 0 5 4 8 13 8s13-3 13-8c0-6-5-12-13-12z"/></svg>`,
 active:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M27 4c2 10-5 12-5 19 0 4 2 6 5 6s5-2 5-6c5 4 8 9 8 14 0 8-6 13-13 13S14 39 14 31c0-9 7-13 7-21 2 3 4 5 6 6 1-4 2-8 0-12z"/></svg>`,
 sleep:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M30 6a17 17 0 1 0 12 27A18 18 0 0 1 30 6z"/><path d="M10 8l1.8 4.2L16 14l-4.2 1.8L10 20l-1.8-4.2L4 14l4.2-1.8z"/></svg>`,
 bed:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M8 20L24 8l16 12v18H8z"/><rect x="13" y="27" width="22" height="9" rx="3" fill="#fff"/><path d="M16 22h16v3H16z" fill="#fff"/></svg>`,
 rest:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M15 32a9 9 0 0 1 1.5-17.8A12 12 0 0 1 39 19a7.5 7.5 0 0 1-2 13z"/><circle cx="35" cy="10" r="2.5"/></svg>`,
 heart:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M24 42S7 30 7 18.5C7 11 11.5 7 17 7c4 0 6.5 2.5 7 5.5C24.5 9.5 27 7 31 7c5.5 0 10 4 10 11.5C41 30 24 42 24 42z"/><path d="M11 23h7l3-5 4 10 3-5h9" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 breath:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M7 17c6-6 12 6 18 0s10-3 16 0"/><path d="M8 26c6-6 12 6 18 0s10-3 14 0"/><path d="M12 35c5-5 10 4 15 0s8-2 11 0"/></svg>`,
 temp:`<svg viewBox="0 0 48 48" fill="currentColor"><path d="M21 6a5 5 0 0 1 10 0v21a11 11 0 1 1-10 0z"/><circle cx="26" cy="36" r="5.5" fill="#fff"/><path d="M24 12h4v19h-4z" fill="#fff"/></svg>`,
 hrv:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27h8l4-12 6 24 5-18 4 8h11"/></svg>`
};return a[k]||a.steps;}
function hdCards(p,rows){const latest=m=>hdValue(p,m.k,6),lead=rows.find(m=>m.k==='steps')||rows.find(m=>m.k==='heart')||rows.find(m=>m.k==='sleep')||rows[0],lv=latest(lead),pct=Math.max(8,Math.min(100,Math.round(Number(String(lv).replace(/,/g,''))/hdGoal(lead.k)*100))),tone=hdTone(lead.k),level=pct>=85?'HIGH':pct>=55?'MODERATE':'LOW',rest=rows.filter(m=>m!==lead),C=2*Math.PI*31,dash=(C*pct/100).toFixed(1);return `<div class="hd-dash"><div class="hd-hero" style="--tone:${tone[1]};--tone-deep:${tone[2]};--tone-bg:${tone[0]}"><div class="hd-hero-main"><div class="hd-hero-label">${esc(lead.label)} · ${HD_DAYS[6]}</div><div class="hd-hero-value">${esc(lv)} <small>${esc(lead.unit)}</small></div><div class="hd-hero-avg">7-DAY AVG <b>${hdFmt(lead.k,hdAvg(p,lead.k))} ${esc(lead.unit)}</b></div><div class="hd-meter"><div class="hd-meter-bar"><i style="width:${pct}%"></i></div><span>${level}</span></div></div><div class="hd-ring-wrap"><svg class="hd-ring" viewBox="0 0 78 78" aria-hidden="true"><circle class="hd-ring-track" cx="39" cy="39" r="31"/><circle class="hd-ring-value" cx="39" cy="39" r="31" stroke-dasharray="${dash} ${C.toFixed(1)}"/></svg><div class="hd-ring-label"><b>${pct}%</b><small>of goal</small></div></div></div>${rest.length?`<div class="hd-mini-grid">${rest.map(m=>{const c=hdTone(m.k),a=hdAvg(p,m.k);return `<div class="hd-mini" style="--tone:${c[1]};--tone-deep:${c[2]};--tone-bg:${c[0]}"><div class="hd-mini-top"><span>${esc(m.label)}</span>${hdArt(m.k)}</div><b>${esc(latest(m))} <small>${esc(m.unit)}</small></b><div class="hd-mini-foot"><span>7-DAY AVG</span><em>${hdFmt(m.k,a)} ${esc(m.unit)}</em></div></div>`;}).join('')}</div>`:''}</div>`;}
function hdAnalysis(p,rows){const out=[],has=k=>rows.some(m=>m.k===k),val=(k,i)=>Number(hdValue(p,k,i).replace(/,/g,'')),avg=k=>(HD_DAYS.reduce((s,_,i)=>s+val(k,i),0)/HD_DAYS.length);
 if(has('steps'))out.push(`Daily steps averaged ${Math.round(avg('steps')).toLocaleString()} over the 7-day baseline.`);
 if(has('sleep'))out.push(`Sleep averaged ${avg('sleep').toFixed(1)} h per day.`);
 if(has('heart'))out.push(`Heart rate averaged ${Math.round(avg('heart'))} bpm.`);
 if(!out.length)out.push('Not enough health data to generate a summary.');
 const chg=[];
 if(has('steps')){const d=Math.round((val('steps',6)-val('steps',0))/val('steps',0)*100);chg.push(`Daily steps ${d>=0?'rose':'fell'} ${Math.abs(d)}% from 10/23 to 10/29.`);}
 if(has('sleep')){const d=Number((val('sleep',6)-val('sleep',0)).toFixed(1));chg.push(`Sleep duration ${d>=0?'increased':'decreased'} ${Math.abs(d).toFixed(1)} h.`);}
 if(!chg.length)chg.push('No trend available for this pet yet.');
 return{summary:out.join(' '),changes:chg.join(' '),attention:p.abnormal&&has('heart')?'Heart rate stayed above the typical canine range on most days.':''};}
function healthGenetic(p){const gs=(state.geneticTests||[]).filter(g=>g&&g.pet===p?.id).sort((a,b)=>String(b.submittedAt||'').localeCompare(String(a.submittedAt||'')));if(!gs.length)return '';
 return `<div class="hd-gene"><div class="row between"><h4>Genetic test results</h4>${navButton('genetic','All tests')}</div>${gs.map(g=>{const st=gtStatus[g.status]||gtStatus.submitted,ready=g.status==='ready';return `<div class="hd-gene-row"><span class="grow"><b>${icon('dna')} ${esc(g.kitId)}</b><small class="muted">${esc((g.petInfo||{}).name||p.name)} · ${esc(g.submittedAt||'—')}</small></span><span class="badge ${st.cls}">${st.label}</span>${ready?navButton('genetic-report?id='+esc(g.id),'View report'):navButton('genetic','View progress')}</div>`;}).join('')}</div>`;}
function hdDeviceInfo(p){const ds=(state.devices||[]).filter(d=>d&&d.pet===p?.id);if(!ds.length)return `<p class="muted hd-lead">No linked device</p>`;
 return `<div class="hd-devices">${ds.map(d=>{const h=d.type==='harness',name=h?'Smart Harness':'Smart House',bat=(v,label)=>`<span class="hd-dev-bat${Number(v)<20?' low':''}">${icon('battery')}<span>${label} <b>${Number(v)||0}%</b></span></span>`;return `<div class="hd-dev"><div class="hd-dev-top"><b>${icon('battery')} ${esc(name)}</b><small>${d.online?'Online':'Offline'}</small></div><div class="hd-dev-bats">${bat(d.battery,h?'Harness battery':'Battery')}${h?bat(d.collarBattery,'Collar battery'):''}</div></div>`;}).join('')}</div>`;}
function healthData(){if(needPet())return needPet();const p=pet(),tab=view.hdTab==='analysis'?'analysis':'baseline',cap=hdCaps(p),rows=hdRows(p),a=hdAnalysis(p,rows);
 const tabs=segments([['baseline','7-day baseline'],['analysis','Data & analysis']],tab,'hd-tab');
 const src=[cap.harness?'Smart Harness':'',cap.house?'Smart House':''].filter(Boolean).join(' + ')||'No device';
 const lead=hdDeviceInfo(p);
 const content=!rows.length?empty('No health data yet',cap.genetic?'No device is linked to '+esc(p.name)+' yet. Health data will appear once a Smart Harness or Smart House is linked.':'Add a Smart Harness or Smart House to start collecting health data.','devices','Add device')
  :`${hdCards(p,rows)}<div class="hd-src"><span>Source</span><b>${esc(src)}</b></div>`;
 const analysis=tab!=='analysis'?'':(!rows.length?`<p class="muted hd-note">Not enough health data to generate a summary.</p>`:`<div class="hd-card"><h4>Health summary</h4><p class="muted">${esc(a.summary)}</p></div><div class="hd-card"><h4>Important changes</h4><p class="muted">${esc(a.changes)}</p></div>${a.attention?`<div class="hd-card warn"><h4>Needs attention</h4><p class="muted">${esc(a.attention)}</p></div>`:''}<p class="muted hd-note">Rule-based demo analysis only. Not a medical diagnosis.</p>`);
 return `${petStrip(false,false)}${tabs}${lead}${content}${analysis}${healthGenetic(p)}`;}

/* ===== Health top pet card (2026-12-14) ===== */
const HB_BREED_CN={'Golden Retriever':'Golden Retriever','Labrador Retriever':'Labrador Retriever','Dachshund':'Dachshund','Samoyed':'Samoyed','Siberian Husky':'Siberian Husky'};
function hbAgeCN(p){if(!p||!p.birth)return '';const b=new Date(p.birth),n=new Date();let y=n.getFullYear()-b.getFullYear(),m=n.getMonth()-b.getMonth();if(n.getDate()<b.getDate())m--;if(m<0){y--;m+=12;}return `${y} yr ${Math.max(0,m)} mo`;}
function hbPetCard(p){
 const breed=HB_BREED_CN[p.breed]||p.breed||'';
 const devs=(state.devices||[]).filter(d=>d&&d.pet===p.id).sort((a,b)=>(a.type==='house'?0:1)-(b.type==='house'?0:1));
 const sel=`<select aria-label="Switch pet" data-change="select-pet">${petOptions().map(([v,tx])=>`<option value="${esc(v)}" ${v===p.id?'selected':''}>${esc(tx)}</option>`).join('')}</select>${icon('back')}`;
 const reportIcons=`<span class="hb-pet-reports"><button type="button" class="hb-pet-report-ic" data-go="report-history" aria-label="Report History" title="Report History">${icon('file')}</button></span>`;
 const devHtml=devs.length?devs.map(d=>{
  const name=d.type==='house'?'Smart House':'Smart Harness';
  return `<span class="hb-pet-dev"><span class="hb-pet-dev-ic">${icon(d.type==='house'?'home':'device')}</span><span class="hb-pet-dev-copy"><b>${esc(name)}</b></span></span>`;
 }).join(''):`<span class="hb-pet-dev empty"><span class="hb-pet-dev-ic">${icon('device')}</span><span class="hb-pet-dev-copy"><b>No device linked</b></span></span>`;
 return `<div class="hb-pet-card">${img(p.photo,'hb-pet-ava',p.name)}<div class="grow"><div class="hb-pet-name">${sel}</div></div>${reportIcons}</div>`;
}
/* ===== Sleep-first health pages (2026-12-14) ===== */
const HB_SLEEP_VALUES=[88,87,85,79,85,88,88],HB_DAYS=['1/14','1/15','1/16','1/17','1/18','1/19','1/20'];
function hbPetAge(p){if(!p||!p.birth)return '';const b=new Date(p.birth),now=new Date();let y=now.getFullYear()-b.getFullYear(),mo=now.getMonth()-b.getMonth();if(now.getDate()<b.getDate())mo--;if(mo<0){y--;mo+=12;}return `${y} yr ${Math.max(0,mo)} mo`;}
function hbSleep(p){return p?.id==='milo'?7:p?.id==='coco'?9:8;}
function hbRest(p){return p?.id==='milo'?4:p?.id==='coco'?6:5;}
function hbDailyList(p){return [['Sleep duration',`${hbSleep(p)} h 42 min`,'moon'],['Resting heart rate',`${p?.abnormal?125:62} bpm`,'heart'],['Breathing rate',`${p?.id==='milo'?22:18} breaths/min`,'breath']];}
function hbTinyTrend(v,color='#e08a35',fill='#fdf0e2'){
 const w=64,h=24,min=Math.min(...v)-3,max=Math.max(...v)+3;
 const pts=v.map((n,i)=>`${2+i*(w-4)/(v.length-1)},${h-2-((n-min)/(max-min||1))*(h-6)}`).join(' ');
 return `<svg class="hb-tiny" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polygon points="2,${h} ${pts} ${w-2},${h}" fill="${fill}"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;}
const HB_SLEEP_PREV=[82,84,81,80,83,84,85];
function hbWeekTrendCard(){
 const cur=HB_SLEEP_VALUES,prev=HB_SLEEP_PREV,labels=HB_DAYS,w=320,h=148,x0=26,x1=w-8,y0=16,y1=h-22,lo=60,hi=100;
 const px=i=>x0+i*(x1-x0)/(cur.length-1),py=v=>y1-(v-lo)/(hi-lo)*(y1-y0);
 const grid=[60,70,80,90,100].map(v=>{const y=py(v);return `<path d="M${x0} ${y.toFixed(1)}H${x1}" stroke="#eef1f4" stroke-width="1"/><text x="${x0-6}" y="${(y+2.5).toFixed(1)}" text-anchor="end" font-size="8" fill="#9aa4b0">${v}</text>`;}).join('');
 const line=(arr,color,dash,width)=>`<polyline points="${arr.map((v,i)=>`${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}"${dash?` stroke-dasharray="${dash}"`:''} stroke-linecap="round" stroke-linejoin="round"/>`;
 const dots=(arr,color)=>arr.map((v,i)=>i===arr.length-1?'':`<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="2.2" fill="#fff" stroke="${color}" stroke-width="1.4"/>`).join('');
 const lx=px(cur.length-1),ly=py(cur[cur.length-1]);
 const bubble=`<rect x="${(lx-13).toFixed(1)}" y="${(ly-23).toFixed(1)}" width="26" height="15" rx="7.5" fill="#e69035"/><text x="${lx.toFixed(1)}" y="${(ly-12.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${cur[cur.length-1]}</text>`;
 const xs=labels.map((l,i)=>`<text x="${px(i).toFixed(1)}" y="${h-6}" text-anchor="middle" font-size="7.5" fill="#9aa4b0">${l}</text>`).join('');
 return `<div class="hb-card hb-week-chart"><div class="hb-card-head"><b>Sleep Trends</b><span class="hb-week-legend"><i class="cur"></i>This week<i class="prev"></i>Last week</span></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Last 7 days Sleep trend, this week vs. last week">${grid}${line(prev,'#c3cad3','4 3',1.4)}${dots(prev,'#c3cad3')}${line(cur,'#e69035','',2)}${dots(cur,'#e69035')}${bubble}${xs}</svg></div>`;
}
function hbScoreRing(score,size=88){
 const c=2*Math.PI*38,on=Math.round(c*Math.min(100,Math.max(0,score))/100);
 return `<svg class="hb-score-ring" viewBox="0 0 100 100" role="img" aria-label="Sleep ${score} out of 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#f3e7d8" stroke-width="6"/><circle cx="50" cy="50" r="38" fill="none" stroke="#f29d3e" stroke-width="6" stroke-linecap="round" stroke-dasharray="${on} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="49" text-anchor="middle" font-size="27" font-weight="600" fill="#253447">${score}</text><text x="50" y="63" text-anchor="middle" font-size="9" fill="#8490a0">/ 100</text></svg>`;}
function hbMiniLine(label,value,unit,tone='moon',note=''){
 return `<div class="hb-mini"><span class="hb-mini-ic ${tone}">${icon(tone==='heart'?'heart':tone==='breath'?'breath':'moon')}</span><span class="grow"><small>${esc(label)}</small><b>${esc(value)} <em>${esc(unit)}</em></b></span>${note?`<span class="hb-mini-note">${esc(note)}</span>`:''}</div>`;}
function hbMiniRow(items){return `<div class="hb-mini-row">${items.map(x=>hbMiniRowItem(x)).join('')}</div>`;}
function hbMiniRowItem(x){const tone=x[2]||'moon',label=x[0],value=x[1];return `<button class="hb-mini-cell" ${x[3]?`data-go="${esc(x[3])}"`:''}><span class="hb-mini-ic ${tone}">${icon(tone==='heart'?'heart':tone==='breath'?'breath':tone==='bed'?'home':tone==='paw'?'paw':'moon')}</span><small>${esc(label)}</small><b>${esc(value)}</b></button>`;}
function hbSection(title,body,extra=''){return `<section class="hb-section${extra?' '+extra:''}"><h3>${esc(title)}</h3>${body}</section>`;}
function hbNav(title,sub,route,ico='arrow',tone=''){
 return `<button class="hb-nav ${tone}" data-go="${esc(route)}">${icon(ico)}<span class="grow"><b>${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${icon('arrow')}</button>`;}
function hbDateNav(){
 return `<div class="hb-date-nav"><button data-action="hb-day" data-value="-1" aria-label="Previous day">${icon('back')}</button><b>Jan 20 (Mon)<small> ▾</small></b><button data-action="hb-day" data-value="1" aria-label="Next day">${icon('arrow')}</button></div>`;}
function hbBars(){
 return `<div class="hb-bars">${Array.from({length:24},(_,i)=>`<i class="${i>=22||i<7?'sleep':i>=7&&i<9?'wake':''}" style="--i:${i}"></i>`).join('')}</div><div class="hb-bars-axis"><span>22:00</span><span>00:00</span><span>02:00</span><span>04:00</span><span>06:00</span><span>07:00</span></div>`;}
/* ===== Hardware-combination health mapping (2026-12-16) ===== */
const HB_COMBOS=[
 {k:'house',        n:'Smart House only',            dev:'house',           dims:['inHome','sleep','heart','breath','hrv','stress'], out:['Time in House','Alone Time','Sleep & Wakings','Resting HR','Breathing Rate','HRV','Stress Index'], no:['Activity','Calories','SpO2','Location','Voice','Training'], form:'Light report focused on home health'},
 {k:'harness',      n:'Smart Harness only',            dev:'harness',         dims:['steps','active','spo2'], out:['Steps','Active Time','Est. Calories','Resting SpO2','Two-way Talk'], no:['Heart Rate','Breathing Rate','HRV','Sleep Stages','Boundary Detection'], form:'Light report focused on activity and weight'},
 {k:'house+harness',n:'Smart House + Harness',        dev:'house+harness',   dims:['inHome','sleep','heart','breath','hrv','stress','steps','active','spo2'], out:['All home & activity metrics','Activity Tolerance','Cardio Recovery','Combined SpO2 Assessment'], no:['Location','Geofence','Area Training','Stimulus Intervention'], form:'Full health report (no safety or training)'},
 {k:'house+harness+gps',n:'Smart House + Harness + GPS',dev:'house+harness+gps',dims:['inHome','sleep','heart','breath','hrv','stress','steps','active','spo2','fence','area'], out:['Six health dimensions except stimulus intervention','Geofence Alerts','Voice Reminders'], no:['Vibration Escalation','Shock Escalation'], form:'Full health report, voice-only training'},
 {k:'all',          n:'All four devices',         dev:'all',             dims:['inHome','sleep','heart','breath','hrv','stress','steps','active','spo2','fence','area'], out:['Full six dimensions: Vitality / Sleep / Cardio / Mood / Safety / Area Training'], no:['Weight','Body Fat','Temperature','Environment'], form:'Full daily and weekly reports'},
 {k:'none',         n:'No compatible device',         dev:'none',            dims:[], out:[], no:['All health metrics'], form:'Empty state with device pairing prompt'}
];
const HB_DIMENSIONS=[
 {k:'inHome',n:'In House',   w:10,v:88,unit:'h', ft:'In house 11.0 h'},
 {k:'sleep', n:'Sleep',   w:20,v:88,unit:'h', ft:'12 h 40 min'},
 {k:'heart', n:'Cardio',   w:25,v:80,unit:'',  ft:'Resting 78 bpm'},
 {k:'breath',n:'Breathing',   w:0, v:86,unit:'',  ft:'18–22 bpm'},
 {k:'hrv',   n:'HRV',    w:0, v:76,unit:'ms',ft:'46 ms'},
 {k:'stress',n:'Mood',   w:15,v:76,unit:'',  ft:'Stress Index 34'},
 {k:'steps', n:'Vitality',   w:25,v:84,unit:'',  ft:'9,240 steps'},
 {k:'active',n:'Activity',   w:0, v:82,unit:'',  ft:'96 min'},
 {k:'spo2',  n:'SpO2',   w:0, v:94,unit:'',  ft:'97%'},
 {k:'fence', n:'Safety',   w:10,v:92,unit:'',  ft:'2 boundary crossings'},
 {k:'area',  n:'Area Training',w:5, v:94,unit:'',  ft:'Stay rate 94%'}
];
function hbComboOf(p){
 const override=view.hbCombo;
 if(override)return override;
 const ds=(state.devices||[]).filter(d=>d&&d.pet===p?.id);
 const has=t=>ds.some(d=>d.type===t);
 const house=has('house'),harness=has('harness');
 if(house&&harness)return 'house+harness';
 if(house)return 'house';
 if(harness)return 'harness';
 return 'none';
}
function hbComboMeta(k){return HB_COMBOS.find(c=>c.k===k)||HB_COMBOS[HB_COMBOS.length-1];}
/* Device capabilities (2026-12-18): House side = home/sleep/cardio; Harness side = activity/SpO2/geofence/training */
function hbCap(p,combo){
 combo=combo||hbComboOf(p);
 const meta=hbComboMeta(combo),dims=meta.dims,has=k=>dims.includes(k);
 const house=has('inHome')||has('sleep')||has('heart')||has('breath')||has('hrv')||has('stress');
 const harness=has('steps')||has('active')||has('spo2')||has('fence')||has('area');
 return {combo,meta,has,house,harness,
  sleep:has('sleep'),heart:has('heart'),breath:has('breath'),hrv:has('hrv'),stress:has('stress'),inHome:has('inHome'),
  steps:has('steps'),active:has('active'),spo2:has('spo2'),fence:harness,train:harness};
}
function hbScoreFor(k){
 const meta=hbComboMeta(k);
 let sum=0,wsum=0;
 HB_DIMENSIONS.forEach(d=>{if(meta.dims.includes(d.k)&&d.w){sum+=d.v*d.w;wsum+=d.w;}});
 return wsum?Math.round(sum/wsum):0;
}
function hbComboPicker(){
 const opts=[['auto','Follow device'],['house','House'],['harness','Harness'],['house+harness','House + Harness'],['house+harness+gps','+ GPS'],['all','All four'],['none','No device']];
 const active=view.hbCombo||'auto';
 return `<div class="hb-combo"><div class="hb-combo-title">${icon('device')} Hardware Combo <span>Combo Demo</span></div><div class="hb-combo-sw">${opts.map(([v,l])=>`<button class="${v===active?'active':''}" data-action="hb-combo" data-value="${v}" aria-pressed="${v===active}">${l}</button>`).join('')}</div><p class="hb-combo-note">Defaults to the devices actually paired with the current pet; switch to preview health data degradation under different hardware.</p></div>`;
}
function hbSyncDocCombo(){
 const active=view.hbCombo||'auto';
 document.querySelectorAll('[data-doc-combo]').forEach(b=>{
   const on=b.dataset.docCombo===active;
   b.classList.toggle('active',on);
   b.setAttribute('aria-pressed',on?'true':'false');
 });
}
function hbCoverageCard(k){
 const meta=hbComboMeta(k),score=hbScoreFor(k);
 const dims=HB_DIMENSIONS.map(d=>{
   const on=meta.dims.includes(d.k);
   return `<div class="hb-cdim${on?'':' off'}"><span>${esc(d.n)}</span><b>${on?d.v:'--'}</b><i><em style="width:${on?d.v+'%':'0%'}"></em></i><small>${on?esc(d.ft):'Not assessed'}</small></div>`;
 }).join('');
 return `<section class="hb-section hb-cov"><h3>Health Coverage by Hardware</h3>
  <div class="hb-cov-head"><div><span class="hb-cov-score num">${score}</span><small>/100 · Overall</small></div><div class="hb-cov-meta"><b>${esc(meta.n)}</b><small>${esc(meta.form)}</small></div></div>
  <div class="hb-cov-dims">${dims}</div>
  <div class="hb-cov-lists"><div><b>Available</b><p>${meta.out.map(esc).join(' · ')}</p></div><div><b>Unavailable</b><p>${meta.no.map(esc).join(' · ')}</p></div></div>
  <p class="hb-cov-note">Missing dimensions are marked Not assessed and weights are recalculated from the remaining dimensions; confidence-C data is excluded from the Cardio rating.</p>
 </section>`;
}
const HB_TODAY={
 lucky:{steps:9240,active:96,kcal:1180,sleep:'12 h 40 min',deep:38,cut:2,hr:78,hrMin:62,resp:'18–22',hrv:46,spo2:97,alone:'8 h 20 min',stress:34},
 milo:{steps:3210,active:58,kcal:760,sleep:'12 h 12 min',deep:34,cut:3,hr:125,hrMin:98,resp:'22–26',hrv:38,spo2:96,alone:'5 h 10 min',stress:52},
 coco:{steps:4820,active:72,kcal:520,sleep:'9 h 06 min',deep:41,cut:1,hr:105,hrMin:84,resp:'20–24',hrv:45,spo2:98,alone:'4 h 30 min',stress:28},
 bobo:{steps:3860,active:64,kcal:680,sleep:'10 h 18 min',deep:36,cut:2,hr:88,hrMin:68,resp:'19–23',hrv:44,spo2:97,alone:'6 h 05 min',stress:31},
 hamm:{steps:5120,active:81,kcal:920,sleep:'11 h 30 min',deep:35,cut:2,hr:92,hrMin:71,resp:'20–24',hrv:43,spo2:97,alone:'7 h 20 min',stress:38}
};
const HB_PREV={
 lucky:{alone:'7 h 45 min',sleep:'13 h 10 min'},
 milo:{alone:'5 h 40 min',sleep:'11 h 48 min'},
 coco:{alone:'4 h 05 min',sleep:'9 h 30 min'},
 bobo:{alone:'6 h 20 min',sleep:'10 h 00 min'},
 hamm:{alone:'7 h 00 min',sleep:'11 h 54 min'}
};
function hbHeroInsightCards(p,combo){
 const d=HB_TODAY[p.id]||HB_TODAY.lucky,meta=hbComboMeta(combo),has=k=>meta.dims.includes(k);
 const canSleep=has('sleep'),canStress=has('stress'),canHeart=has('heart');
 const pips=canSleep?Array.from({length:4},(_,i)=>`<i class="${i<d.cut?'on':''}"></i>`).join(''):'';
 const item=(cls,ic,label,val,unit,visual)=>`<div class="hb-hx-item ${cls}"><span class="hb-hx-ic">${icon(ic)}</span><span class="hb-hx-copy"><small>${label}</small><b>${esc(val)}${unit?`<em>${unit}</em>`:''}</b></span>${visual}</div>`;
 return `<section class="hb-section hb-hx hb-hero-insights"><div class="hb-hx-grid">
  ${item('hx-deep','moon','Deep Sleep',canSleep?d.deep+'%':'Not assessed','',canSleep?`<span class="hx-ring" style="--p:${d.deep}%"></span>`:'')}
  ${item('hx-cut','clock','Night Wakings',canSleep?d.cut+' times':'Not assessed','',canSleep?`<span class="hx-pips">${pips}</span>`:'')}
  ${item('hx-stress','health','Stress Index',canStress?d.stress:'--',canStress?'/100':'',canStress?`<span class="hx-gauge" style="--p:${d.stress}%"></span>`:'')}
  ${item('hx-lowhr','heart','Lowest Night HR',canHeart?d.hrMin+' bpm':'Not assessed','',canHeart?`<span class="hx-trend">${icon('chart')}</span>`:'')}
 </div></section>`;
}
function hbHarnessCard(p,combo,mode='today'){
 const d=HB_TODAY[p.id]||HB_TODAY.lucky,on=hbComboMeta(combo).dims.includes('steps'),wk=mode==='weekly';
 const steps=wk?'8,600 → '+d.steps.toLocaleString('en-US'):d.steps.toLocaleString('en-US');
 const active=wk?'82 → '+d.active:String(d.active);
 const kcal=wk?'1,060 → '+d.kcal.toLocaleString('en-US'):d.kcal.toLocaleString('en-US');
 const spo2=wk?'96 → '+d.spo2:String(d.spo2);
 const pct=Math.min(100,Math.round(d.steps/10000*100));
 const bars=[62,76,54,88,70,94,80].map((v,i)=>`<i style="height:${Math.round(v*d.active/96)}%"></i>`).join('');
 const body=on?`<div class="hb-hx-grid">
  <div class="hb-hx-item hx-steps"><span class="hb-hx-ic">${icon('paw')}</span><div class="hb-hx-copy"><small>${wk?'Daily Avg Steps':'Steps Today'}</small><b>${esc(steps)}<em>steps</em></b></div><span class="hx-ring" style="--p:${pct}%"></span></div>
  <div class="hb-hx-item hx-active"><span class="hb-hx-ic">${icon('clock')}</span><div class="hb-hx-copy"><small>${wk?'Daily Avg Active':'Active Time'}</small><b>${esc(active)}<em>min</em></b></div><span class="hx-bars">${bars}</span></div>
  <div class="hb-hx-item hx-kcal"><span class="hb-hx-ic">${icon('zap')}</span><div class="hb-hx-copy"><small>${wk?'Daily Avg Calories':'Est. Calories'}</small><b>${esc(kcal)}<em>kcal</em></b></div><span class="hx-chip">Est.</span></div>
  <div class="hb-hx-item hx-spo2"><span class="hb-hx-ic">${icon('heart')}</span><div class="hb-hx-copy"><small>Resting SpO2</small><b>${esc(spo2)}<em>%</em></b></div><span class="hx-gauge" style="--p:${d.spo2}%"></span></div>
 </div>`:`<div class="hb-hx-empty">Not assessed · No activity or SpO2 data</div>`;
 return `<section class="hb-section hb-hx">${body}</section>`;
}
function hbRecoveryModel(p,cap){
 const c=cap||hbCap(p),d=HB_TODAY[p.id]||HB_TODAY.lucky;
 const sleep=88,act=Math.min(99,Math.round(d.steps/10000*100));
 const hrv=p.id==='milo'?76:72,hr=p.abnormal?125:62,resp=p.id==='milo'?22:18;
 const loadHarness=Math.max(55,Math.min(92,Math.round(55+d.steps/10000*40)));
 const full=[
  {id:'hrv',ic:'chart',name:'HRV',val:String(hrv),unit:'ms',delta:'↑ +6 ms',tone:'good',score:p.abnormal?68:92,w:30},
  {id:'resting-hr',ic:'heart',name:'Resting HR',val:String(hr),unit:'bpm',delta:p.abnormal?'↑ +63':'↓ −2',tone:p.abnormal?'bad':'good',score:p.abnormal?45:90,w:20},
  {id:'sleep-score',ic:'moon',name:'Sleep',val:'88',unit:'/100',delta:'↑ +4',tone:'good',score:88,w:20},
  {id:'breathing-stability',ic:'health',name:'Breathing Stability',val:String(resp),unit:'bpm',delta:'→ Flat',tone:'flat',score:p.abnormal?78:92,w:15},
  {id:'load-spo2',ic:'zap',name:'Load & SpO2',val:d.spo2+'% · 6 min',unit:'',delta:'↓ −1 pt',tone:'good',score:p.abnormal?76:88,w:15}
 ];
 const house=[
  {id:'hrv',ic:'chart',name:'HRV',val:String(hrv),unit:'ms',delta:'↑ +6 ms',tone:'good',score:p.abnormal?68:88,w:30},
  {id:'resting-hr',ic:'heart',name:'Resting HR',val:String(hr),unit:'bpm',delta:p.abnormal?'↑ +63':'↓ −2',tone:p.abnormal?'bad':'good',score:p.abnormal?45:84,w:20},
  {id:'sleep-score',ic:'moon',name:'Sleep',val:'88',unit:'/100',delta:'↑ +4',tone:'good',score:88,w:20},
  {id:'breathing-stability',ic:'health',name:'Breathing Stability',val:String(resp),unit:'bpm',delta:'→ Flat',tone:'flat',score:p.abnormal?78:90,w:15}
 ];
 const harness=[
  {id:'resting-spo2',ic:'heart',name:'Resting SpO2',val:String(d.spo2),unit:'%',delta:'→ Flat',tone:'flat',score:d.spo2>=97?86:d.spo2>=95?78:62,w:45},
  {id:'activity-load',ic:'paw',name:'Activity Load',val:d.steps.toLocaleString('en-US')+' steps',unit:'',delta:d.steps>=8000?'↑ +8%':'→ Flat',tone:d.steps>=8000?'good':'flat',score:loadHarness,w:35},
  {id:'spo2-recovery',ic:'clock',name:'SpO2 Recovery',val:'6 min',unit:'',delta:'↓ −1 pt',tone:'good',score:76,w:20}
 ];
 const tier=c.house&&c.harness?'full':(c.house?'house':'harness');
 const parts=tier==='full'?full:tier==='house'?house:harness;
 const wsum=parts.reduce((s,x)=>s+x.w,0);
 const score=Math.round(parts.reduce((s,x)=>s+x.score*x.w,0)/wsum);
 const meta={
  full:{badge:'High confidence',label:'Physiological Readiness',sub:'Weighted from HRV, Resting HR, Sleep, Breathing Stability, and Load & SpO2 Recovery; reflects today’s recovery and activity readiness.'},
  house:{badge:'Resting reference',label:'Resting Readiness',sub:'Weighted from HRV, Resting HR, Sleep, and Breathing Stability; no harness connected, so Activity Load & SpO2 are excluded.'},
  harness:{badge:'Reference',label:'Activity Readiness',sub:'Weighted from Resting SpO2 and Activity Load & SpO2 Recovery; no house connected, so heart rate, HRV, and sleep are not assessed.'}
 }[tier];
 return {c,d,sleep,act,tier,parts,score,meta};
}
function hbMoodModel(p,cap){
 const c=cap||hbCap(p),d=HB_TODAY[p.id]||HB_TODAY.lucky;
 const hr=p.abnormal?125:62,hrv=p.id==='milo'?76:72;
 const stressIdx=Math.max(30,Math.min(96,100-Math.round(d.stress*.9)));
 const vol=Math.round(Math.max(35,Math.min(96,88-(p.abnormal?26:0)-(d.cut-1)*4-(hrv<70?6:0))));
 const hsr=p.abnormal?18:Math.max(2,Math.round(d.stress*.28));
 const hsrScore=Math.max(40,Math.min(98,100-hsr*2));
 const vit=Math.min(99,Math.round(d.steps/10000*100));
 const parts=[
  {id:'stress-index',ic:'health',name:'Stress Index',score:stressIdx,delta:p.abnormal?'↑ +14':'↓ −3',tone:p.abnormal?'bad':'good',col:'#c95353',avail:!!(c.heart||c.breath||c.stress),w:25},
  {id:'mood-volatility',ic:'chart',name:'Mood Volatility',score:vol,delta:p.abnormal?'↑ +11':'↓ −2',tone:p.abnormal?'bad':'good',col:'#8b6fc4',avail:!!(c.heart&&c.hrv),w:30},
  {id:'high-stress-ratio',ic:'alert',name:'High Stress Ratio',score:hsrScore,delta:p.abnormal?'↑ +6':'→ Flat',tone:p.abnormal?'bad':'flat',col:'#e9771f',avail:!!(c.stress||c.heart),w:20},
  {id:'vitality',ic:'zap',name:'Vitality',score:vit,delta:d.steps>=8000?'↑ +8%':'→ Flat',tone:d.steps>=8000?'good':'flat',col:'#2e9b8e',avail:!!c.steps,w:25}
 ].filter(x=>!(c.house&&!c.harness&&x.id==='vitality'));
 const avail=parts.filter(x=>x.avail),wsum=avail.reduce((s,x)=>s+x.w,0);
 const score=wsum?Math.round(avail.reduce((s,x)=>s+x.score*x.w,0)/wsum):0;
 const badge=avail.length===4?'High confidence':(avail.length?'Reference':'');
 return {c,d,hr,hrv,hsr,parts,avail,score,badge};
}
function hbStatusVals(p,cap){
 const m=hbRecoveryModel(p,cap);
 const mm=hbMoodModel(p,cap);
 return {c:m.c,d:m.d,sleep:m.sleep,act:m.act,rec:m.score,tier:m.tier,parts:m.parts,meta:m.meta,mood:mm.score,mm};
}
function hbStatusRing(k,label,val,tag,na){
 const dial=na
  ? `<span class="hb-ring-dial" style="--p:0"><span><b>--</b><em>/100</em></span>${tag?`<i class="hb-ring-tag na">${esc(tag)}</i>`:''}</span>`
  : `<span class="hb-ring-dial" style="--p:${val}"><span><b>${val}</b><em>/100</em></span>${tag?`<i class="hb-ring-tag">${esc(tag)}</i>`:''}</span>`;
 return `<button type="button" class="hb-ring ${k}${na?' na':''}" data-go="status-detail?type=${k}" aria-label="${esc(label)} ${na?'Not assessed':val+' /100'}, view analysis">${dial}<span class="hb-ring-name">${esc(label)}${icon('arrow')}</span></button>`;
}
function hbStatusSummary(p,cap){
 const {c,d,sleep,act,rec,mood}=hbStatusVals(p,cap);
 const both=c.house&&c.harness,harnessOnly=!c.house&&c.harness;
 let metrics='',cls='';
 /* 2026-12-30: 仅狗屋 / 仅胸背 统一为狗屋+胸背四环结构；仅狗屋首页不显示 Activity 模块；仅胸背 Sleep 置于最后 */
 if(both){metrics=hbStatusRing('recovery','Readiness',rec)+hbStatusRing('sleep','Sleep',sleep)+hbStatusRing('activity','Activity',act)+hbStatusRing('mood','Mood',mood);cls=' rings four';}
 else if(c.house){metrics=hbStatusRing('recovery','Readiness',rec)+hbStatusRing('sleep','Sleep',sleep)+hbStatusRing('mood','Mood',mood);cls=' rings';}
 else if(harnessOnly){metrics=hbStatusRing('recovery','Readiness',rec,'Reference')+hbStatusRing('activity','Activity',act)+hbStatusRing('mood','Mood',mood,'Reference')+hbStatusRing('sleep','Sleep',sleep);cls=' rings four';}
 const bad=c.house&&p.abnormal,warn=bad?'Elevated heart rate · Monitor':'No alerts today · Status is stable';
 return `<section class="hb-status">
  <div class="hb-status-top"><span>${icon('health')} Today’s Status Summary</span></div>
  <div class="hb-status-metrics${cls}">${metrics}</div>
  <div class="hb-status-alert ${bad?'warn':'ok'}"><span class="hb-status-alert-ic">${icon(bad?'alert':'check')}</span><div><small>Alerts</small><b>${esc(warn)}</b></div>${icon('arrow')}</div>
 </section>`;
}
/* ===== Metric help buttons & dialogs (2026-12-26) ===== */
const HB_METRIC_HELP={
 'duration-target':{t:'Duration Target',d:'Share of your pet’s nightly sleep need that was met. 100% means total sleep reached or exceeded the recommended duration for its profile.\nStatus bands: Poor (below goal) · On Target · Excellent (≥100%).'},
 'sleep-consistency':{t:'Sleep Consistency',d:'How regular bed and wake times are across the week. A higher percentage means your pet falls asleep and wakes up at similar times each day.\nCalculated from the variation in sleep onset and wake time over the last 7 nights.'},
 'sleep-efficiency':{t:'Sleep Efficiency',d:'Percentage of time in bed actually spent asleep, calculated as total sleep time ÷ total time in bed.\nReadings above 90% are considered healthy; 97% indicates very little time awake after falling asleep.'},
 'mood-score':{t:'Mood',d:'An overall 0–100 mood and wellbeing score combining Stress Index, Mood Volatility, High Stress Ratio, and Vitality; weights are adjusted to the connected devices. Higher is better; 85+ is excellent.'},
 'stress-index':{t:'Stress Index',d:'A 0–100 score reflecting physiological stress from resting heart rate, breathing, and overnight stress signals; a lower stress level gives a higher score.\nCompared with the 30-day personal baseline. Higher is better; 85+ is excellent.'},
 'mood-volatility':{t:'Mood Volatility',d:'A 0–100 stability score calculated from Heart Rate, HRV, and overnight restlessness. A steadier heart rate, higher HRV, and calmer rest produce a higher score.\nLarge swings or elevated restlessness lower the score.'},
 'high-stress-ratio':{t:'High Stress Ratio',d:'Share of the night spent in elevated physiological stress. A lower ratio means calmer rest and contributes more to Mood.\n0% means no high-stress periods were detected overnight.'},
 'vitality':{t:'Vitality',d:'A 0–100 score calculated from today’s step count relative to the 10,000-step daily goal; more movement gives a higher score.\nOnly available when a Smart Harness is connected.'},
 'sleep-stress':{t:'High Sleep Stress',d:'Share of the night spent in elevated physiological stress, based on heart rate and breathing variability during sleep.\n0% means no high-stress periods were detected overnight.'},
 'sleep-duration':{t:'Sleep Duration',d:'Total time spent asleep during the main overnight rest period, including light, deep, and REM sleep.\nThe dashed band on each stage bar marks the typical range for your pet. Use the arrow to switch between stage shares and the night timeline.'},
 'hours-vs-needed':{t:'Hours vs. Needed',d:'Compares actual sleep (HOURS OF SLEEP) with the estimated amount your pet needs (SLEEP NEEDED), based on age, breed size, and recent activity.\n100% means the sleep need was fully met; the vertical marker shows where the need sits on the scale.'},
 'sleep-performance':{t:'Sleep Performance',d:'A nightly 0–100 rating combining sleep duration, consistency, efficiency, and restfulness.\nBars show the last 7 nights with today highlighted; 85+ indicates excellent sleep.'},
 'hours-needed-trend':{t:'Hours vs. Needed (Hours)',d:'The last 7 nights of actual sleep (blue line) compared with the sleep need for each night (green line).\nWhere the blue line meets or rises above the green line, the nightly need was met.'},
 'sleep-score':{t:'Sleep',d:'Overall sleep quality for the night, rated 0–100 from sleep duration, continuity, restlessness, and regularity.\nIt contributes 20% of Readiness when the Smart House is connected.'},
 'recovery':{t:'Readiness',d:'An overall readiness rating (0–100) showing how well your pet has recovered and how ready it is for activity today.\nIt is a weighted average of the contributing metrics, with weights adjusted to the connected devices. Higher is better; 85+ is excellent.'},
 'hrv':{t:'HRV (Heart Rate Variability)',d:'The variation in time between heartbeats during sleep. Higher HRV generally indicates better autonomic recovery and lower stress.\nCompared with the 30-day personal baseline; an upward change is positive.'},
 'resting-hr':{t:'Resting HR',d:'Heart rate during sleep and rest, in beats per minute. A lower, stable resting heart rate usually means better cardiovascular recovery.\nAn increase above the personal baseline lowers Readiness.'},
 'breathing-stability':{t:'Breathing Stability',d:'How steady breathing rate is during sleep, in breaths per minute. Stable breathing within the personal range indicates relaxed sleep.\nLarge swings or a rise above baseline can lower Readiness.'},
 'load-spo2':{t:'Load & SpO2',d:'Combines today’s activity load with how quickly blood oxygen returned to normal after activity.\nLighter load and faster SpO2 recovery support higher Readiness.'},
 'resting-spo2':{t:'Resting SpO2',d:'Blood oxygen saturation while resting, shown as a percentage. 95–100% is the typical healthy range.\nIn harness-only mode it carries the largest weight in Readiness.'},
 'activity-load':{t:'Activity Load',d:'How much activity your pet accumulated today relative to its 7-day personal activity baseline.\nHigher load can be positive, but excessive load lowers next-day recovery.'},
 'spo2-recovery':{t:'SpO2 Recovery',d:'Time needed for blood oxygen to return to the resting level after activity; around 6 minutes is typical.\nFaster recovery suggests better cardiovascular fitness and supports Readiness.'},
 'steps-goal':{t:'Steps Goal',d:'Progress toward the daily step target of 10,000 steps. The value is the percentage of the goal attained, capped at 100.\nThe arrow shows the change versus the previous period.'},
 'active-time-goal':{t:'Active Time Goal',d:'Progress toward the 60-minute daily active-time target, based on minutes spent moving at moderate or higher intensity.\nThe arrow shows the change versus the previous period.'},
 'calories-goal':{t:'Calories Goal',d:'Estimated calories burned through activity today compared with the 1,200 kcal daily target.\nEstimates come from body weight and activity intensity and are intended for trends only.'},
 'joint-health':{t:'Joint Health',d:'A 0–100 rating of joint load and mobility, estimated from today’s activity volume, step impact, and outdoor distance relative to the personal baseline.\nSteady, moderate movement supports joint health; sudden spikes in load or distance lower the score.'},
 'distance-goal':{t:'Distance Goal',d:'Outdoor distance covered today (GPS-tracked) compared with the 2.0 km daily goal.'},
 'resting-spo2-goal':{t:'Resting SpO2 Goal',d:'Resting blood oxygen saturation compared with the ≥95% goal. Readings below 95% reduce the attainment level.'},
 'activity-performance':{t:'Activity Performance',d:'A daily 0–100 rating for how well your pet’s activity met its goals, combining steps, active time, calories, and outdoor distance.\nBars show the last 7 days with today highlighted; 85+ is On Target.'},
 'active-minutes-goal':{t:'Active Minutes vs. Goal',d:'Daily active minutes (blue line) compared with the 60-minute goal (green line) over the last 7 days.'}
};
function hbHelp(id){const h=HB_METRIC_HELP[id];return `<button type="button" class="hb-help" data-action="hb-metric-help" data-value="${esc(id)}" aria-label="About ${esc(h?h.t:'this metric')}" title="What does this mean?">${icon('help')}</button>`;}
function openMetricHelp(id){
 const h=HB_METRIC_HELP[id];if(!h)return;
 modal(h.t,'',null,null,`<p class="hb-help-text">${esc(h.d)}</p><div class="hb-help-note">${icon('info')}<span>Definitions are illustrative for this demo and not medical advice.</span></div>`,'Got it');
 const mm=$('#modal-layer .modal');if(mm)mm.classList.add('hb-help-modal');
}
function hbSleepHoursCard(lite){
 const pts=Array.from({length:96},(_,i)=>{
  const t=i/95;
  const base=62+10*Math.sin(t*7.4)+6*Math.sin(t*19.3+1.2)+4*Math.sin(t*53);
  const spike=[.13,.27,.38,.55,.68,.79,.9].some(s=>Math.abs(t-s)<.0055)?34:0;
  return `${(14+t*240).toFixed(1)},${(86-(Math.max(32,Math.min(108,base+spike))-30)/80*72).toFixed(1)}`;
 }).join(' ');
 const grid=[30,50,70,90,110].map(v=>{
  const y=(86-(v-30)/80*72).toFixed(1);
  return `<path d="M14 ${y}H254" stroke="#eef1f4" stroke-width="1"/><text x="2" y="${(+y+3).toFixed(1)}" font-size="7" fill="#a2abb6">${v}</text>`;
 }).join('');
 const marks=[14,254].map(x=>`<path d="M${x} 12V86" stroke="#b8c2cc" stroke-width="1" stroke-dasharray="3 3"/>`).join('');
 const chart=`<svg class="hb-sd-sh-line" viewBox="0 0 268 98" role="img" aria-label="Last night’s sleep waveform, 22:18 to 07:00">${grid}${marks}<polyline points="${pts}" fill="none" stroke="#5f9fc4" stroke-width="1.2" stroke-linejoin="round"/><text x="14" y="96" font-size="7.5" fill="#8c97a3">22:18</text><text x="254" y="96" text-anchor="end" font-size="7.5" fill="#8c97a3">07:00</text></svg>`;
 /* 2026-12-30: 仅胸背 Sleep 精简二级页去除 REM 相关分期参数 */
 const stages=[
  ['awake','Awake','3%','0:16',3,4,4],
  ['light','Light','40%','3:24',40,35,8],
  ['deep','Deep','38%','3:12',38,24,8],
  ...(lite?[]:[['rem','REM','22%','1:50',22,26,8]])
 ];
 const seq=[['light',0,3.6],['deep',3.6,9.7],['light',13.3,2.9],['awake',16.2,1],['light',17.2,2.9],['deep',20,8.7],['light',28.8,2.2],['rem',30.9,2.7],['light',33.6,3.6],['deep',37.2,7.8],['light',45,2.2],['light',47.1,2.9],['rem',50,3.6],['light',53.6,2.2],['deep',55.7,5.8],['light',61.5,2.2],['rem',63.7,3.6],['light',67.3,2.9],['awake',70.1,1],['light',71.1,2.9],['rem',74,3.6],['light',77.5,2.2],['deep',79.7,4.9],['light',84.5,2.2],['rem',86.7,2.7],['light',89.4,2.2],['awake',91.5,1],['rem',92.5,2.7],['light',95.2,2.2],['rem',97.3,2.7]];
 const segs=k=>seq.filter(s=>s[0]===k).map(([,l,w])=>`<b style="left:${l}%;width:${w}%"></b>`).join('');
 const rows=stages.map(([k,n,pct,dur,w,typL,typW])=>`<div class="hb-sd-sh-stage"><div class="hb-sd-sh-stage-top"><span class="hb-sd-sh-ring ${k}"></span><span class="hb-sd-sh-label">${n}<em>${pct}</em></span><b>${dur}</b></div><div class="hb-sd-sh-bar"><i class="${k}" style="width:${w}%"></i><span class="segs ${k}">${segs(k)}</span><span class="typ" style="left:${typL}%;width:${typW}%"></span></div></div>`).join('');
 return `<section class="hb-sd-sh" data-sh-card><div class="hb-sd-sh-head"><b>Sleep Duration</b><span class="hb-sd-sh-head-r"><button type="button" class="hb-sd-sh-drag" data-action="sh-toggle" title="Drag right to view sleep stage distribution" aria-label="View stage distribution">${icon('arrow')}</button></span></div><div class="hb-sd-sh-big">8 h 42 min<i>▲</i></div><div class="hb-sd-sh-prev">30-day average 8 h 14 min</div>${chart}<div class="hb-sd-sh-meta"><span>${icon('clock')}Typical range</span><b>Duration 8 h 42 min</b></div><div class="hb-sd-sh-stages">${rows}</div></section>`;
}
function hbSleepMetrics(lite){
 const items=[
  ['moon','Duration Target',100,'optimal'],
  ['moon','Sleep Consistency',93,'optimal'],
  ...(lite?[]:[['chart','Sleep Efficiency',97,'optimal'],['health','High Sleep Stress',0,'optimal']])
 ];
 const bars=t=>{const k=t==='poor'?0:t==='sufficient'?1:2;return [0,1,2].map(i=>`<i class="${i===k?t:''}"></i>`).join('');};
 return `<section class="hb-sd-metrics">${items.map(([ic,name,val,t])=>`<div class="hb-sd-metric"><span class="hb-sd-metric-ic">${icon(ic)}</span><span class="hb-sd-metric-name">${esc(name)}</span><span class="hb-sd-metric-bars">${bars(t)}</span><b class="hb-sd-metric-val">${val}%</b></div>`).join('')}${lite?'':'<div class="hb-sd-metric-legend"><span><i class="poor"></i>Poor</span><span><i class="sufficient"></i>On Target</span><span><i class="optimal"></i>Excellent</span></div>'}</section>`;
}
function hbSleepNeedCard(){
 const fmt=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
 const sleepMin=8*60+42,needMin=7*60+39,scaleMax=9*60;
 const fill=(sleepMin/scaleMax*100).toFixed(1),mark=(needMin/scaleMax*100).toFixed(1);
 return `<section class="hb-sd-need"><div class="hb-sd-need-head"><b>HOURS VS. NEEDED</b>${hbHelp('hours-vs-needed')}</div><div class="hb-sd-need-score"><b>100%</b><i>▲</i></div><div class="hb-sd-need-sub">100%</div><div class="hb-sd-need-row"><span>HOURS OF SLEEP</span><b>${fmt(sleepMin)}</b></div><div class="hb-sd-need-track" role="img" aria-label="Sleep duration ${fmt(sleepMin)}, sleep needed ${fmt(needMin)}"><span class="hb-sd-need-fill" style="width:${fill}%"></span><span class="hb-sd-need-mark" style="left:${mark}%"></span></div><div class="hb-sd-need-row need"><span>SLEEP NEEDED</span><b>${fmt(needMin)}</b></div></section>`;
}
function hbSleepConsistencyCard(){
 const top=24,bottom=120,left=28,right=272;
 const yOf=m=>top+m/960*(bottom-top);
 const ticks=[[0,'20:00'],[240,'00:00'],[480,'04:00'],[720,'08:00'],[960,'12:00']];
 const grid=ticks.map(([m,t])=>`<path d="M${left} ${yOf(m).toFixed(1)}H${right}" stroke="#eef1f4" stroke-width="1"/><text x="${left-6}" y="${(yOf(m)+2.5).toFixed(1)}" text-anchor="end" font-size="7" fill="#a2abb6">${t}</text>`).join('');
 const optTop=yOf(210).toFixed(1),optBot=yOf(690).toFixed(1);
 const opt=`<path d="M${left} ${optTop}H${right}" stroke="#b8c2cc" stroke-width="1" stroke-dasharray="2 3"/><path d="M${left} ${optBot}H${right}" stroke="#b8c2cc" stroke-width="1" stroke-dasharray="2 3"/><text x="${right}" y="12" text-anchor="end" font-size="6.5" font-weight="700" letter-spacing=".4" fill="#8c97a3">OPTIMAL BED/WAKETIME</text>`;
 const days=[['Mon',160,670],['Tue',170,685],['Wed',200,675],['Thu',190,665],['Fri',260,764]];
 const xs=[70,112,154,196,238];
 const bars=days.map(([d,s,e],i)=>{const x=xs[i],y1=yOf(s),y2=yOf(e),today=d==='Fri';return `<rect x="${x-5}" y="${y1.toFixed(1)}" width="10" height="${(y2-y1).toFixed(1)}" rx="2.5" fill="${today?'#5aa5cf':'#9aa4b0'}"/>`+(today?`<text x="${x}" y="${(y1-4).toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#33414f">0:20</text><text x="${x}" y="${(y2+10).toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#33414f">8:44</text>`:'');}).join('');
 const xl=xs.map((x,i)=>`<text x="${x}" y="142" text-anchor="middle" font-size="7.5" font-weight="${i===4?'700':'400'}" fill="${i===4?'#3b82b8':'#9aa4b0'}">${days[i][0]}</text>`).join('');
 const svg=`<svg class="hb-sd-mini-svg" viewBox="0 0 280 150" role="img" aria-label="Weekly sleep consistency chart of bed and wake times">${grid}${opt}${bars}${xl}</svg>`;
 return `<section class="hb-sd-mini"><div class="hb-sd-mini-head"><b>SLEEP CONSISTENCY</b>${hbHelp('sleep-consistency')}</div><div class="hb-sd-mini-score"><b>93%</b><i>▲</i></div><div class="hb-sd-mini-sub">83%</div>${svg}</section>`;
}
function hbSleepEfficiencyCard(){
 const segs=[[11,'#7bb8da'],[16,'#5aa5cf'],[13,'#8cc4e2'],[18,'#4e96ba'],[14,'#6faed4'],[12,'#93c8e4'],[16,'#5aa5cf']];
 const bar=segs.map(([w,c])=>`<i style="flex:${w};background:${c}"></i>`).join('');
 return `<section class="hb-sd-mini"><div class="hb-sd-mini-head"><b>SLEEP EFFICIENCY</b>${hbHelp('sleep-efficiency')}</div><div class="hb-sd-mini-score"><b>97%</b><i class="flat">•</i></div><div class="hb-sd-mini-sub">97%</div><div class="hb-sd-ef-row"><span>ASLEEP</span><b>8:42</b></div><div class="hb-sd-ef-bar" role="img" aria-label="Asleep to awake 8:42">${bar}</div></section>`;
}
function hbSleepStressCard(){
 const left=28,right=272,top=16,bottom=92,span=234;
 const xOf=min=>left+4+(min/621)*span;
 const yOf=v=>bottom-v/3*(bottom-top);
 const ticks=[[3,'3.0'],[2,'2.0'],[1,'1.0'],[0,'0.0']];
 const grid=ticks.map(([v,t])=>`<path d="M${left} ${yOf(v).toFixed(1)}H${right}" stroke="#eef1f4" stroke-width="1"/><text x="${left-6}" y="${(yOf(v)+2.5).toFixed(1)}" text-anchor="end" font-size="7" fill="#a2abb6">${t}</text>`).join('');
 const pts=Array.from({length:72},(_,i)=>{
  const t=i/71;
  let v=0.42+0.22*Math.sin(t*23)+0.12*Math.sin(t*57+1.1);
  if(t<0.18)v+=0.55+0.75*Math.sin(t/0.18*Math.PI)*Math.abs(Math.sin(t*60));
  if(t>0.88)v+=(t-0.88)/0.12*1.7*(0.72+0.28*Math.abs(Math.sin(t*110)));
  v=Math.max(0.15,Math.min(2.55,v));
  return [xOf(t*621),yOf(v)];
 });
 const line=pts.map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
 const last=pts[pts.length-1];
 const svg=`<svg class="hb-sd-mini-svg" viewBox="0 0 280 118" role="img" aria-label="Sleep stress curve, 23:20 to 09:41">${grid}<path d="M${left} ${yOf(3).toFixed(1)}H${last[0].toFixed(1)}" stroke="#b8c2cc" stroke-width="1" stroke-dasharray="3 3"/><line x1="${last[0].toFixed(1)}" y1="${top}" x2="${last[0].toFixed(1)}" y2="${bottom}" stroke="#b8c2cc" stroke-width="1" stroke-dasharray="2 3"/><polyline points="${line}" fill="none" stroke="#2e9b8e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.4" fill="#fff" stroke="#e0b93f" stroke-width="1.6"/><circle cx="${last[0].toFixed(1)}" cy="${bottom}" r="2.2" fill="#fff" stroke="#a2abb6" stroke-width="1.4"/><text x="${xOf(0).toFixed(1)}" y="110" font-size="7" fill="#8c97a3">23:20</text><text x="${xOf(220).toFixed(1)}" y="110" text-anchor="middle" font-size="7" fill="#8c97a3">03:00</text><text x="${xOf(400).toFixed(1)}" y="110" text-anchor="middle" font-size="7" fill="#8c97a3">06:00</text><text x="${last[0].toFixed(1)}" y="110" text-anchor="end" font-size="7" font-weight="700" fill="#33414f">09:41</text></svg>`;
 return `<section class="hb-sd-mini"><div class="hb-sd-mini-head"><b>SLEEP STRESS</b>${hbHelp('sleep-stress')}</div><div class="hb-sd-mini-score"><b>0%</b><i class="flat">•</i></div><div class="hb-sd-mini-sub">0%</div>${svg}<div class="hb-sd-st-row"><span><b>HIGH</b><em class="hi">0%</em></span><b>0:00</b></div><div class="hb-sd-st-bar"><i style="width:0%"></i></div><div class="hb-sd-st-row"><span><b>MEDIUM</b><em class="md">17%</em></span><b>1:25</b></div><div class="hb-sd-st-bar"><i class="md" style="width:17%"></i></div></section>`;
}
function hbSleepWeeklyTrends(){
 const days=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],dd=['19','20','21','22','23','24','25'];
 const cx=i=>20+i*(240/6);
 const perf=[98,81,85,89,94,98,100];
 const bTop=20,bBot=94;
 const bGrid=[0,.33,.66,1].map(r=>`<path d="M10 ${(bTop+r*(bBot-bTop)).toFixed(1)}H270" stroke="#eef1f4" stroke-width="1"/>`).join('');
 const bars=perf.map((v,i)=>{
  const x=cx(i)-7,y=bBot-v/100*(bBot-bTop),h=bBot-y,today=i===6;
  return `${today?`<rect x="${cx(i)-14}" y="10" width="28" height="126" rx="6" fill="#f2f5f7"/>`:''}<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="2.5" fill="${today?'#5c8fb3':'#7ea5c2'}"/><text x="${cx(i)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${today?'#3b82b8':'#4e86ad'}">${v}%</text>`;
 }).join('');
 const bXl=days.map((d,i)=>`<text x="${cx(i)}" y="118" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${d}</text><text x="${cx(i)}" y="131" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#a2abb6'}">${dd[i]}</text>`).join('');
 const barSvg=`<svg class="hb-sd-wt-svg" viewBox="0 0 280 140" role="img" aria-label="Weekly Sleep Performance bar chart: 98%, 81%, 85%, 89%, 94%, 98%, 100%">${bGrid}${bars}${bXl}</svg>`;
 const sVals=[486,463,526,493,484,505,489],nVals=[459,418,480,458,459,460,459];
 const fmt=v=>`${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`;
 const lTop=22,lBot=100;
 const yOf=v=>lBot-(v-400)/140*(lBot-lTop);
 const lBand=`<rect x="${cx(6)-14}" y="6" width="28" height="140" rx="6" fill="#f2f5f7"/>`;
 const lGrid=[0,.5,1].map(r=>`<path d="M10 ${(lTop+r*(lBot-lTop)).toFixed(1)}H270" stroke="#eef1f4" stroke-width="1"/>`).join('');
 const sPts=sVals.map((v,i)=>`${cx(i)},${yOf(v).toFixed(1)}`).join(' ');
 const nPts=nVals.map((v,i)=>`${cx(i)},${yOf(v).toFixed(1)}`).join(' ');
 const sDots=sVals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(v).toFixed(1)}" r="2.8" fill="#fff" stroke="#6fa6c8" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="#4e86ad">${fmt(v)}</text>`).join('');
 const nDots=nVals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(v).toFixed(1)}" r="2.8" fill="#fff" stroke="#2e9b8e" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(v)+11).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="#2e9b8e">${fmt(v)}</text>`).join('');
 const lXl=days.map((d,i)=>`<text x="${cx(i)}" y="122" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${d}</text><text x="${cx(i)}" y="134" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#a2abb6'}">${dd[i]}</text>`).join('');
 const lineSvg=`<svg class="hb-sd-wt-svg" viewBox="0 0 280 146" role="img" aria-label="Weekly Sleep Duration vs. sleep needed line chart">${lBand}${lGrid}<polyline points="${nPts}" fill="none" stroke="#2e9b8e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${sPts}" fill="none" stroke="#6fa6c8" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>${nDots}${sDots}${lXl}</svg>`;
 return `<div class="hb-sd-wt"><div class="hb-sd-wt-title">Weekly Trends</div><section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>SLEEP PERFORMANCE</b><span class="hb-sd-wt-head-r">${hbHelp('sleep-performance')}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div>${barSvg}</section><section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>HOURS VS. NEEDED (HOURS)</b><span class="hb-sd-wt-head-r">${hbHelp('hours-needed-trend')}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div><div class="hb-sd-wt-legend"><span><i class="sleep"></i>HOURS OF SLEEP</span><span><i class="need"></i>SLEEP NEEDED</span></div>${lineSvg}</section></div>`;
}
function hbActivityWeeklyTrends(){
 const days=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],dd=['19','20','21','22','23','24','25'];
 const cx=i=>20+i*(240/6);
 const perf=[82,76,91,79,88,96,92];
 const bTop=20,bBot=94;
 const bGrid=[0,.33,.66,1].map(r=>`<path d="M10 ${(bTop+r*(bBot-bTop)).toFixed(1)}H270" stroke="#eef1f4" stroke-width="1"/>`).join('');
 const bars=perf.map((v,i)=>{
  const x=cx(i)-7,y=bBot-v/100*(bBot-bTop),h=bBot-y,today=i===6;
  return `${today?`<rect x="${cx(i)-14}" y="10" width="28" height="126" rx="6" fill="#f2f5f7"/>`:''}<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="2.5" fill="${today?'#5c8fb3':'#7ea5c2'}"/><text x="${cx(i)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${today?'#3b82b8':'#4e86ad'}">${v}%</text>`;
 }).join('');
 const bXl=days.map((d,i)=>`<text x="${cx(i)}" y="118" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${d}</text><text x="${cx(i)}" y="131" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#a2abb6'}">${dd[i]}</text>`).join('');
 const barSvg=`<svg class="hb-sd-wt-svg" viewBox="0 0 280 140" role="img" aria-label="Weekly Activity Performance bar chart: 82%, 76%, 91%, 79%, 88%, 96%, 92%">${bGrid}${bars}${bXl}</svg>`;
 const aVals=[82,68,90,76,88,101,96],gVals=[60,60,60,60,60,60,60];
 const lTop=22,lBot=100;
 const yOf=v=>lBot-(v-50)/60*(lBot-lTop);
 const lBand=`<rect x="${cx(6)-14}" y="6" width="28" height="140" rx="6" fill="#f2f5f7"/>`;
 const lGrid=[0,.5,1].map(r=>`<path d="M10 ${(lTop+r*(lBot-lTop)).toFixed(1)}H270" stroke="#eef1f4" stroke-width="1"/>`).join('');
 const aPts=aVals.map((v,i)=>`${cx(i)},${yOf(v).toFixed(1)}`).join(' ');
 const gPts=gVals.map((v,i)=>`${cx(i)},${yOf(v).toFixed(1)}`).join(' ');
 const aDots=aVals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(v).toFixed(1)}" r="2.8" fill="#fff" stroke="#6fa6c8" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="#4e86ad">${v}</text>`).join('');
 const gDots=gVals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(v).toFixed(1)}" r="2.8" fill="#fff" stroke="#2e9b8e" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(v)+11).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="#2e9b8e">${v}</text>`).join('');
 const lXl=days.map((d,i)=>`<text x="${cx(i)}" y="122" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${d}</text><text x="${cx(i)}" y="134" text-anchor="middle" font-size="7.5" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#a2abb6'}">${dd[i]}</text>`).join('');
 const lineSvg=`<svg class="hb-sd-wt-svg" viewBox="0 0 280 146" role="img" aria-label="Weekly active minutes vs. goal line chart">${lBand}${lGrid}<polyline points="${gPts}" fill="none" stroke="#2e9b8e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${aPts}" fill="none" stroke="#6fa6c8" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>${gDots}${aDots}${lXl}</svg>`;
 const trendCard=(hid,title,la,lb,vals,goal,color,fmt)=>{
  const all=vals.concat([goal]),mn=Math.min.apply(null,all),mx=Math.max.apply(null,all),pad=(mx-mn)*.3||1,lo=mn-pad,hi=mx+pad;
  const yOf=v=>lBot-(v-lo)/(hi-lo)*(lBot-lTop);
  const vPts=vals.map((v,i)=>`${cx(i)},${yOf(v).toFixed(1)}`).join(' ');
  const gPts=vals.map((v,i)=>`${cx(i)},${yOf(goal).toFixed(1)}`).join(' ');
  const gDots=vals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(goal).toFixed(1)}" r="2.8" fill="#fff" stroke="#2e9b8e" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(goal)+(v>=goal?11:-6)).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="#2e9b8e">${fmt(goal)}</text>`).join('');
  const vDots=vals.map((v,i)=>`<circle cx="${cx(i)}" cy="${yOf(v).toFixed(1)}" r="2.8" fill="#fff" stroke="${color}" stroke-width="1.6"/><text x="${cx(i)}" y="${(yOf(v)+(v>=goal?-7:11)).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="${color}">${fmt(v)}</text>`).join('');
  const svg=`<svg class="hb-sd-wt-svg" viewBox="0 0 280 146" role="img" aria-label="${title} weekly trend line chart">${lBand}${lGrid}<polyline points="${gPts}" fill="none" stroke="#2e9b8e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${vPts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>${gDots}${vDots}${lXl}</svg>`;
  return `<section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>${title}</b><span class="hb-sd-wt-head-r">${hbHelp(hid)}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div><div class="hb-sd-wt-legend"><span><i style="border-color:${color}"></i>${la}</span><span><i class="need"></i>${lb}</span></div>${svg}</section>`;
 };
 const stepsCard=trendCard('steps-goal','STEPS VS. GOAL (STEPS)','STEPS','STEP GOAL',[6240,5480,7920,6860,8340,10320,9240],10000,'#3b82b8',v=>v.toLocaleString('en-US'));
 const kcalCard=trendCard('calories-goal','CALORIES VS. GOAL (KCAL)','CALORIES','CALORIE GOAL',[980,860,1110,940,1090,1230,1180],1200,'#e9771f',v=>String(v));
 const distCard=trendCard('distance-goal','OUTDOOR DISTANCE VS. GOAL (KM)','OUTDOOR DISTANCE','DISTANCE GOAL',[1.3,1.1,1.5,1.2,1.4,1.8,1.6],2.0,'#8b6fc4',v=>v.toFixed(1));
 const jVals=[82,80,84,81,86,87,88],jCol='#c06c84',jLo=Math.min(...jVals)-4,jHi=Math.max(...jVals)+4,jY=v=>lBot-(v-jLo)/(jHi-jLo)*(lBot-lTop);
 const jPts=jVals.map((v,i)=>`${cx(i)},${jY(v).toFixed(1)}`).join(' ');
 const jDots=jVals.map((v,i)=>`<circle cx="${cx(i)}" cy="${jY(v).toFixed(1)}" r="2.8" fill="#fff" stroke="${jCol}" stroke-width="1.6"/><text x="${cx(i)}" y="${(jY(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'600'}" fill="${jCol}">${v}</text>`).join('');
 const jointCard=`<section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>JOINT HEALTH (SCORE)</b><span class="hb-sd-wt-head-r">${hbHelp('joint-health')}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div><div class="hb-sd-wt-legend"><span><i style="border-color:${jCol}"></i>JOINT HEALTH</span></div><svg class="hb-sd-wt-svg" viewBox="0 0 280 146" role="img" aria-label="Joint Health weekly trend line chart">${lBand}${lGrid}<polyline points="${jPts}" fill="none" stroke="${jCol}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>${jDots}${lXl}</svg></section>`;
 const spo2Card=trendCard('resting-spo2-goal','RESTING SpO2 VS. GOAL (%)','RESTING SpO2','SpO2 GOAL',[97,96,97,96,97,98,97],95,'#c95353',v=>v+'%');
 return `<div class="hb-sd-wt"><div class="hb-sd-wt-title">Weekly Trends</div><section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>ACTIVITY PERFORMANCE</b><span class="hb-sd-wt-head-r">${hbHelp('activity-performance')}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div>${barSvg}</section>${stepsCard}<section class="hb-sd-wt-card"><div class="hb-sd-wt-head"><b>ACTIVE MINUTES VS. GOAL (MIN)</b><span class="hb-sd-wt-head-r">${hbHelp('active-minutes-goal')}<span class="hb-sd-wt-arrow">${icon('arrow')}</span></span></div><div class="hb-sd-wt-legend"><span><i class="sleep"></i>ACTIVE MINUTES</span><span><i class="need"></i>MINUTES GOAL</span></div>${lineSvg}</section>${kcalCard}${distCard}${jointCard}${spo2Card}</div>`;
}
function hbRecoveryTrend(p,cap){
 const m=hbRecoveryModel(p,cap);
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],dd=['20','21','22','23','24','25','26'];
 const off=[-5,-2,-4,-1,-3,-2,0],rec=off.map(o=>Math.max(40,Math.min(100,m.score+o)));
 const GREEN='#4c9a6b',ORANGE='#e9771f';
 const COLORS={'HRV':'#8b6fc4','Resting HR':'#c95353','Sleep':'#e9771f','Breathing Stability':'#3b82b8','Load & SpO2':'#2e9b8e','Resting SpO2':'#3b82b8','Activity Load':'#e9771f','SpO2 Recovery':'#8b6fc4'};
 const colorOf=name=>COLORS[name]||'#4e96ba';
 const axes=(cx,top,bottom)=>`<rect x="${(cx(6)-15).toFixed(1)}" y="${top}" width="30" height="${bottom-top}" rx="5" fill="#f2f5f7"/>`+wd.map((s,i)=>`<text x="${cx(i).toFixed(1)}" y="${bottom+14}" text-anchor="middle" font-size="8" fill="${i===6?'#33414f':'#9aa4b0'}">${s}</text><text x="${cx(i).toFixed(1)}" y="${bottom+24}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${dd[i]}</text>`).join('');
 const cx=i=>18+i*(232/6);
 const barTop=18,barBottom=94,py=v=>barBottom-(v-50)/50*(barBottom-barTop);
 const bars=rec.map((v,i)=>{
  const col=v<70?ORANGE:GREEN,x=cx(i)-9,y=py(v),h=barBottom-y;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="18" height="${h.toFixed(1)}" rx="4" fill="${col}"/><text x="${cx(i).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="${col}">${v}</text>`;
 }).join('');
 const barChart=`<section class="hb-sd-chart"><div class="hb-sd-chart-head"><span class="hb-sd-ic">${icon('health')}</span><b>Readiness</b><span class="hb-sd-chart-r"><span class="hb-sd-chart-arrow">${icon('arrow')}</span></span></div><svg class="hb-sd-chart-svg" viewBox="0 0 268 124" role="img" aria-label="Weekly Readiness bar chart">${axes(cx,10,barBottom)}${bars}</svg></section>`;
 const lineChart=(x,i)=>{
  const ser=off.map((o,k)=>Math.max(40,Math.min(100,x.score+o+(i%2&&k%2?2:0))));
  const min=Math.min(...ser)-4,max=Math.max(...ser)+4;
  const y0=20,y1=76,ly=v=>y1-(v-min)/(max-min||1)*(y1-y0);
  const pts=ser.map((v,k)=>`${cx(k).toFixed(1)},${ly(v).toFixed(1)}`).join(' ');
  const grid=[0.25,0.5,0.75].map(r=>`<path d="M12 ${(y0+r*(y1-y0)).toFixed(1)}H256" stroke="#eef1f4" stroke-width="1"/>`).join('');
  const col=colorOf(x.name);
  const dots=ser.map((v,k)=>`<circle cx="${cx(k).toFixed(1)}" cy="${ly(v).toFixed(1)}" r="2.8" fill="#fff" stroke="${col}" stroke-width="1.5"/><text x="${cx(k).toFixed(1)}" y="${(ly(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="600" fill="${col}">${v}</text>`).join('');
  return `<section class="hb-sd-chart"><div class="hb-sd-chart-head"><span class="hb-sd-ic" style="color:${col};background:${col}1a">${icon(x.ic)}</span><b>${esc(x.name)}</b><span class="hb-sd-chart-r">${hbHelp(x.id)}<span class="hb-sd-chart-arrow">${icon('arrow')}</span></span></div><svg class="hb-sd-chart-svg" viewBox="0 0 268 104" role="img" aria-label="${esc(x.name)} weekly line chart">${axes(cx,10,y1+4)}${grid}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg></section>`;
 };
 return barChart;
}
function hbReadinessL2List(p,cap){
 const m=hbRecoveryModel(p,cap),d=m.d,hr=p.abnormal?125:62,hrv=p.id==='milo'?76:72,resp=p.id==='milo'?22:18;
 const houseOnly=!!(m.c.house&&!m.c.harness);
 const items=[
  {id:'hb-dim-heart',ic:'heart',name:'Heart Health',col:'#c95353',val:hr+' bpm'},
  {id:'hb-dim-breath',ic:'health',name:'Breathing',col:'#3b82b8',val:resp+' br/min'},
  {id:'hb-dim-sleep',ic:'moon',name:'Sleep Quality',col:'#e9771f',val:'8:42 h'},
  {id:'hb-dim-activity',ic:'paw',name:'Recent Activity',col:'#2e9b8e',val:d.steps.toLocaleString('en-US')+' steps'}
 ].filter(x=>!(houseOnly&&x.id==='hb-dim-activity'));
 return `<section class="hb-rd-l2list"><div class="hb-rd-l2list-head"><b>Health Dimensions</b><span class="hb-rd-lv lv2">L2</span></div>${items.map(x=>`<button class="hb-rd-l2row" data-action="hb-jump" data-id="${x.id}"><span class="hb-rd-l2ic" style="color:${x.col};background:${x.col}1a">${icon(x.ic)}</span><b>${esc(x.name)}</b><span class="hb-rd-l2val">${esc(x.val)}</span><span class="hb-rd-l2arrow">${icon('arrow')}</span></button>`).join('')}</section>`;
}
function hbReadinessGroups(p,cap,compactL3){
 const m=hbRecoveryModel(p,cap),d=m.d,hr=p.abnormal?125:62,hrv=p.id==='milo'?76:72,resp=p.id==='milo'?22:18;
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],dd=['20','21','22','23','24','25','26'];
 const cx=i=>18+i*(232/6);
 const xAxis=(top,bottom)=>`<rect x="${(cx(6)-15).toFixed(1)}" y="${top}" width="30" height="${bottom-top}" rx="5" fill="#f2f5f7"/>`+wd.map((s,i)=>`<text x="${cx(i).toFixed(1)}" y="${bottom+14}" text-anchor="middle" font-size="8" fill="${i===6?'#33414f':'#9aa4b0'}">${s}</text><text x="${cx(i).toFixed(1)}" y="${bottom+24}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${dd[i]}</text>`).join('');
 const lineSvg=(vals,col,fmt)=>{
  const mn=Math.min(...vals),mx=Math.max(...vals),pad=Math.max((mx-mn)*.35,1),lo=mn-pad,hi=mx+pad;
  const y0=20,y1=74,ly=v=>y1-(v-lo)/(hi-lo||1)*(y1-y0);
  const pts=vals.map((v,k)=>`${cx(k).toFixed(1)},${ly(v).toFixed(1)}`).join(' ');
  const grid=[.25,.5,.75].map(r=>`<path d="M12 ${(y0+r*(y1-y0)).toFixed(1)}H256" stroke="#eef1f4" stroke-width="1"/>`).join('');
  const dots=vals.map((v,k)=>`<circle cx="${cx(k).toFixed(1)}" cy="${ly(v).toFixed(1)}" r="2.6" fill="#fff" stroke="${col}" stroke-width="1.5"/><text x="${cx(k).toFixed(1)}" y="${(ly(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${k===6?'700':'600'}" fill="${col}">${fmt(v)}</text>`).join('');
  return `<svg class="hb-rd-svg" viewBox="0 0 268 104" role="img">${xAxis(10,y1+4)}${grid}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
 };
 const barSvg=(vals,col,fmt)=>{
  const mx=Math.max(...vals)*1.18||1,y0=18,y1=76,by=v=>y1-v/mx*(y1-y0);
  const bars=vals.map((v,k)=>{const y=by(v);return `<rect x="${(cx(k)-8).toFixed(1)}" y="${y.toFixed(1)}" width="16" height="${(y1-y).toFixed(1)}" rx="3.5" fill="${k===6?col:col+'aa'}"/><text x="${cx(k).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${k===6?'700':'600'}" fill="${col}">${fmt(v)}</text>`;}).join('');
  return `<svg class="hb-rd-svg" viewBox="0 0 268 104" role="img">${xAxis(10,y1+4)}${bars}</svg>`;
 };
 const nightSvg=(col)=>{
  const left=28,right=256,top=14,bottom=88,span=228;
  const xOf=t=>left+t*span,yOf=v=>bottom-(v-50)/60*(bottom-top);
  const grid=[55,65,75,85,95].map(v=>`<path d="M${left} ${yOf(v).toFixed(1)}H${right}" stroke="#eef1f4" stroke-width="1"/><text x="${left-5}" y="${(yOf(v)+2.5).toFixed(1)}" text-anchor="end" font-size="7" fill="#a2abb6">${v}</text>`).join('');
  const base=hr>90?hr-8:Math.max(55,d.hrMin-6);
  const pts=Array.from({length:64},(_,i)=>{const t=i/63;let v=base+13*Math.exp(-t*7)+6*Math.exp(-(1-t)*9)+2.2*Math.sin(t*27)+1.1*Math.sin(t*61+.8);if(t>.06&&t<.16)v+=3*Math.sin((t-.06)/.1*Math.PI);return [xOf(t),yOf(Math.max(50,Math.min(105,v)))];});
  const line=pts.map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const xl=[['22:18',0],['01:00',.28],['04:00',.58],['07:00',1]].map(([s,t])=>`<text x="${xOf(t).toFixed(1)}" y="100" text-anchor="${t===0?'start':t===1?'end':'middle'}" font-size="7.5" fill="#8c97a3">${s}</text>`).join('');
  return `<svg class="hb-rd-svg" viewBox="0 0 268 106" role="img">${grid}<polyline points="${line}" fill="none" stroke="${col}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>${xl}</svg>`;
 };
 const metric=(ic,name,val,unit,col,svg,hid)=>`<div class="hb-rd-metric"><div class="hb-rd-metric-head"><span class="hb-rd-metric-ic" style="color:${col};background:${col}1a">${icon(ic)}</span><b>${esc(name)}</b>${hid?hbHelp(hid):''}</div>${svg}</div>`;
 const art={
  heart:`<svg class="hb-rd-hero-art" viewBox="0 0 120 116" role="img" aria-label="Heart illustration"><defs><radialGradient id="rdHrt" cx="36%" cy="28%" r="76%"><stop offset="0%" stop-color="#ffe0d9"/><stop offset="26%" stop-color="#ff9d94"/><stop offset="62%" stop-color="#e86363"/><stop offset="100%" stop-color="#b8373f"/></radialGradient><radialGradient id="rdHrtHi" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity=".8"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="104" rx="30" ry="5" fill="#c95353" opacity=".18"/><path d="M60 98 C60 98 16 70 16 41 C16 25 28 14 42 14 C51 14 57 19 60 26 C63 19 69 14 78 14 C92 14 104 25 104 41 C104 70 60 98 60 98 Z" fill="url(#rdHrt)" stroke="#f7c4bc" stroke-width="1.2"/><ellipse cx="42" cy="34" rx="14" ry="9" transform="rotate(-28 42 34)" fill="url(#rdHrtHi)"/><path d="M34 32 C38 23 48 20 56 24" stroke="#fff" stroke-opacity=".72" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
  breath:`<svg class="hb-rd-hero-art" viewBox="0 0 120 116" role="img" aria-label="Breathing illustration"><defs><radialGradient id="rdLng" cx="34%" cy="26%" r="78%"><stop offset="0%" stop-color="#e6f4ff"/><stop offset="30%" stop-color="#9ed0f2"/><stop offset="68%" stop-color="#4c9ad4"/><stop offset="100%" stop-color="#2b6ea8"/></radialGradient><radialGradient id="rdLngHi" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity=".8"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="104" rx="30" ry="5" fill="#3b82b8" opacity=".16"/><path d="M60 12 V48" stroke="#63aee0" stroke-width="9" stroke-linecap="round"/><path d="M60 40 C52 40 44 44 40 52 M60 40 C68 40 76 44 80 52" stroke="#63aee0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 48 C40 44 26 56 24 78 C22 95 31 104 43 102 C53 100 56 87 56 72 Z" fill="url(#rdLng)" stroke="#c6e6fb" stroke-width="1.1"/><path d="M64 48 C80 44 94 56 96 78 C98 95 89 104 77 102 C67 100 64 87 64 72 Z" fill="url(#rdLng)" stroke="#c6e6fb" stroke-width="1.1"/><ellipse cx="37" cy="66" rx="7" ry="13" transform="rotate(-18 37 66)" fill="url(#rdLngHi)"/><ellipse cx="83" cy="66" rx="7" ry="13" transform="rotate(18 83 66)" fill="url(#rdLngHi)"/></svg>`,
  sleep:`<svg class="hb-rd-hero-art" viewBox="0 0 120 116" role="img" aria-label="Sleep illustration"><defs><radialGradient id="rdMoon" cx="32%" cy="30%" r="74%"><stop offset="0%" stop-color="#fff0d6"/><stop offset="32%" stop-color="#ffd286"/><stop offset="70%" stop-color="#f5a34a"/><stop offset="100%" stop-color="#d9762b"/></radialGradient><mask id="rdMoonMask"><rect width="120" height="116" fill="#fff"/><circle cx="80" cy="40" r="32" fill="#000"/></mask></defs><ellipse cx="60" cy="104" rx="28" ry="5" fill="#e9771f" opacity=".15"/><circle cx="60" cy="58" r="41" fill="url(#rdMoon)" mask="url(#rdMoonMask)"/><circle cx="94" cy="36" r="3.4" fill="#f6b45e"/><circle cx="104" cy="56" r="2.2" fill="#f6b45e" opacity=".8"/><circle cx="88" cy="22" r="2" fill="#f6b45e" opacity=".7"/><path d="M40 34 C42 28 48 24 54 24" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  paw:`<svg class="hb-rd-hero-art" viewBox="0 0 120 116" role="img" aria-label="Activity illustration"><defs><radialGradient id="rdPaw" cx="34%" cy="28%" r="76%"><stop offset="0%" stop-color="#d6f5ec"/><stop offset="30%" stop-color="#7bd6c2"/><stop offset="70%" stop-color="#36aa94"/><stop offset="100%" stop-color="#1f7c6a"/></radialGradient><radialGradient id="rdPawHi" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity=".8"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="104" rx="30" ry="5" fill="#2e9b8e" opacity=".16"/><path d="M60 60 C77 60 88 74 86 89 C84 102 72 106 60 104 C48 106 36 102 34 89 C32 74 43 60 60 60 Z" fill="url(#rdPaw)" stroke="#b6ece0" stroke-width="1.1"/><ellipse cx="34" cy="58" rx="9" ry="12" transform="rotate(-22 34 58)" fill="url(#rdPaw)" stroke="#b6ece0" stroke-width="1"/><ellipse cx="51" cy="42" rx="9" ry="13" transform="rotate(-8 51 42)" fill="url(#rdPaw)" stroke="#b6ece0" stroke-width="1"/><ellipse cx="69" cy="42" rx="9" ry="13" transform="rotate(8 69 42)" fill="url(#rdPaw)" stroke="#b6ece0" stroke-width="1"/><ellipse cx="86" cy="58" rx="9" ry="12" transform="rotate(22 86 58)" fill="url(#rdPaw)" stroke="#b6ece0" stroke-width="1"/><ellipse cx="49" cy="76" rx="10" ry="6" transform="rotate(-28 49 76)" fill="url(#rdPawHi)"/></svg>`
 };
 const hero=(dim,artKey,val,unit,phrase,summary)=>`<section class="hb-rd-hero" id="hb-dim-${artKey}" style="--dc:${dim.col};--hbg:${dim.heroBg}"><div class="hb-rd-hero-top"><div class="hb-rd-hero-art-wrap">${art[artKey]}</div><div class="hb-rd-hero-metric">${esc(val)}<em>${esc(unit)}</em></div><div class="hb-rd-hero-phrase">${esc(phrase)}</div></div><div class="hb-rd-hero-ai"><span class="hb-rd-hero-ai-ic" style="color:${dim.col};background:${dim.heroBg}">${icon(dim.ic)}</span><div class="hb-rd-hero-ai-name"><b>${esc(dim.name)}</b></div><p>${esc(summary)}</p></div></section>`;
 const dims=[
  {name:'Heart Health',ic:'heart',col:'#c95353',heroBg:'#fdeae7',metrics:[
   metric('heart','Heart Rate',String(hr),'bpm','#c95353',lineSvg([hr+3,hr+1,hr-1,hr+2,hr,hr-2,hr],'#c95353',v=>String(v)),'resting-hr'),
   metric('chart','HRV',String(hrv),'ms','#8b6fc4',lineSvg([hrv-6,hrv-3,hrv-8,hrv+2,hrv,hrv+4,hrv],'#8b6fc4',v=>String(v)),'hrv'),
   metric('moon','Night Heart Rate Trend',String(Math.max(55,d.hrMin-6)),'bpm min','#c95353',nightSvg('#c95353'),'')
  ]},
  {name:'Breathing',ic:'health',col:'#3b82b8',heroBg:'#e8f3fb',metrics:[
   metric('health','Breathing Rate',String(resp),'br/min','#3b82b8',lineSvg([resp,resp+1,resp,resp+2,resp+1,resp,resp],'#3b82b8',v=>String(v)),''),
   metric('chart','Breathing Stability','92','%','#2e9b8e',lineSvg([88,90,87,92,91,90,92],'#2e9b8e',v=>v+'%'),'breathing-stability'),
   metric('heart','SpO₂',String(d.spo2),'%','#c95353',lineSvg([97,96,97,96,97,98,d.spo2],'#c95353',v=>v+'%'),'resting-spo2')
  ]},
  {name:'Sleep Quality',ic:'moon',col:'#e9771f',heroBg:'#fdf0e4',metrics:[
   metric('moon','Sleep Duration','8:42','h','#3b82b8',lineSvg([486,463,526,493,484,505,522],'#3b82b8',v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0')),'sleep-duration'),
   metric('chart','Continuity','93','%','#e9771f',lineSvg([88,90,92,89,91,93,93],'#e9771f',v=>v+'%'),'sleep-consistency'),
   metric('paw','Night Restlessness','3','%','#8b6fc4',lineSvg([8,6,7,5,6,4,3],'#8b6fc4',v=>v+'%'),'sleep-stress')
  ]},
  {name:'Recent Activity',ic:'paw',col:'#2e9b8e',heroBg:'#e6f5f1',metrics:[
   metric('paw','Recent Activity',d.steps.toLocaleString('en-US'),'steps','#2e9b8e',barSvg([6240,5480,7920,6860,8340,10320,d.steps],'#2e9b8e',v=>v>=1000?(v/1000).toFixed(1)+'k':String(v)),'steps-goal'),
   metric('zap','Activity Load','82','/100','#e9771f',lineSvg([58,54,72,64,78,92,82],'#e9771f',v=>String(v)),'activity-load')
  ]}
 ];
 const houseOnly=!!(m.c.house&&!m.c.harness);
 const dimScore={'Heart Health':p.abnormal?57:91,'Breathing':p.abnormal?78:92,'Sleep Quality':m.sleep,'Recent Activity':82};
 const heroData={
  'Heart Health':['heart',String(dimScore['Heart Health']),'/100',p.abnormal?'A pulse under strain.':'Composure found a rhythm.',p.abnormal?`Resting heart rate rose to ${hr} bpm while HRV held near ${hrv} ms — a restless duet worth watching. Daytime heart rate stayed elevated, suggesting the heart is working harder than its usual calm baseline.`:`Resting heart rate at ${hr} bpm and HRV at ${hrv} ms form a rather charming duet — efficient, unbothered. Daytime heart rate stayed low despite movement, suggesting a heart at ease.`],
  'Breathing':['breath',String(dimScore['Breathing']),'/100','A calm, even tide.',`Breathing rate settled at ${resp} breaths per minute with 92% stability and SpO₂ at ${d.spo2}%. Smooth, consistent airflow through the night points to easy, unlabored breathing and steady oxygen intake.`],
  'Sleep Quality':['sleep',String(dimScore['Sleep Quality']),'/100','Rest found its rhythm.',`Total sleep of 8 hours 42 minutes with 93% continuity and just 3% night restlessness. A steady, restorative night that stayed close to the personal baseline, leaving the body well recovered.`],
  'Recent Activity':['paw',String(dimScore['Recent Activity']),'/100','Steady steps, gentle load.',`${d.steps.toLocaleString('en-US')} steps today with an activity load of 82 out of 100. Movement stayed balanced — enough to support circulation and joint health without pushing into overexertion.`]
 };
 const groups=dims.filter(dim=>!(houseOnly&&dim.name==='Recent Activity')).map(dim=>{const h=heroData[dim.name];return `<section class="hb-rd-dim" style="--dc:${dim.col}">${hero(dim,h[0],h[1],h[2],h[3],h[4])}<div class="hb-rd-metrics">${dim.metrics.join('')}</div></section>`;}).join('');
 if(compactL3)return dims.filter(dim=>!(houseOnly&&dim.name==='Recent Activity')).map(dim=>`<div class="hb-day-l3-grp" style="--dc:${dim.col}"><b>${esc(dim.name)}</b><div class="hb-rd-metrics">${dim.metrics.join('')}</div></div>`).join('');
 return `<div class="hb-rd-groups">${groups}</div>`;
}
function hbMoodTrend(p,cap){
 const m=hbMoodModel(p,cap);
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],dd=['20','21','22','23','24','25','26'];
 const off=[-5,-2,-4,-1,-3,-2,0],cx=i=>18+i*(232/6);
 const axes=(top,bottom)=>`<rect x="${(cx(6)-15).toFixed(1)}" y="${top}" width="30" height="${bottom-top}" rx="5" fill="#f2f5f7"/>`+wd.map((s,i)=>`<text x="${cx(i).toFixed(1)}" y="${bottom+14}" text-anchor="middle" font-size="8" fill="${i===6?'#33414f':'#9aa4b0'}">${s}</text><text x="${cx(i).toFixed(1)}" y="${bottom+24}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${dd[i]}</text>`).join('');
 const card=x=>{
  if(!x.avail)return '';
  const ser=off.map((o,k)=>Math.max(30,Math.min(100,x.score+o+(k%2&&x.score%2?3:0))));
  const mn=Math.min(...ser)-4,mx=Math.max(...ser)+4,y0=20,y1=76,ly=v=>y1-(v-mn)/(mx-mn||1)*(y1-y0);
  const pts=ser.map((v,k)=>`${cx(k).toFixed(1)},${ly(v).toFixed(1)}`).join(' ');
  const grid=[.25,.5,.75].map(r=>`<path d="M12 ${(y0+r*(y1-y0)).toFixed(1)}H256" stroke="#eef1f4" stroke-width="1"/>`).join('');
  const dots=ser.map((v,k)=>`<circle cx="${cx(k).toFixed(1)}" cy="${ly(v).toFixed(1)}" r="2.6" fill="#fff" stroke="${x.col}" stroke-width="1.5"/><text x="${cx(k).toFixed(1)}" y="${(ly(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${k===6?'700':'600'}" fill="${x.col}">${v}</text>`).join('');
  return `<section class="hb-sd-chart card"><div class="hb-sd-chart-head"><span class="hb-sd-ic" style="color:${x.col};background:${x.col}1a">${icon(x.ic)}</span><b>${esc(x.name)}</b><span class="hb-sd-chart-r">${hbHelp(x.id)}<span class="hb-sd-chart-arrow">${icon('arrow')}</span></span></div><svg class="hb-sd-chart-svg" viewBox="0 0 268 104" role="img" aria-label="${esc(x.name)} weekly line chart">${axes(10,y1+4)}${grid}<polyline points="${pts}" fill="none" stroke="${x.col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg></section>`;
 };
 const moodVals=off.map((o,k)=>Math.max(40,Math.min(100,m.score+o+(k%2&&m.score%2?2:0))));
 const PURPLE='#8b6fc4',ORANGE='#e9771f',barTop=18,barBottom=94,py=v=>barBottom-(v-50)/50*(barBottom-barTop);
 const moodBars=moodVals.map((v,i)=>{const col=v<70?ORANGE:PURPLE,x=cx(i)-9,y=py(v),h=barBottom-y;return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="18" height="${h.toFixed(1)}" rx="4" fill="${col}"/><text x="${cx(i).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="${col}">${v}</text>`;}).join('');
 const moodChart=`<section class="hb-sd-chart card"><div class="hb-sd-chart-head"><span class="hb-sd-ic" style="color:${PURPLE};background:${PURPLE}1a">${icon('health')}</span><b>Mood</b><span class="hb-sd-chart-r">${hbHelp('mood-score')}<span class="hb-sd-chart-arrow">${icon('arrow')}</span></span></div><svg class="hb-sd-chart-svg" viewBox="0 0 268 124" role="img" aria-label="Weekly Mood bar chart">${axes(10,barBottom)}${moodBars}</svg></section>`;
 return `<div class="hb-sd-wt"><div class="hb-sd-wt-title">Weekly Trends</div>${moodChart}${m.parts.map(card).join('')}</div>`;
}
function hbStatusDetail(){
 if(needPet())return needPet();
 const p=pet(),cap=hbCap(p),{c,d,sleep,act,rec,mood,mm}=hbStatusVals(p,cap);
 if(!c.house&&!c.harness)return hbHeader('Today · Status Analysis')+`<div class="hb-page">${empty('No compatible device linked','Link a Smart Harness or Smart House to view status analysis.','devices','Add device')}</div>`;
 let key=param('type');
 if(!['sleep','recovery','activity','mood'].includes(key))key='recovery';
 /* 2026-12-30: 仅胸背保留 Sleep 页（置于最后，精简版仅显示红框内容）；仅狗屋不提供 Activity 页 */
 if(key==='activity'&&!c.harness)key='recovery';
 /* 仅胸背 Sleep 二级页：仅显示评分大环 + Duration Target / Sleep Consistency + Sleep Duration 卡 + HOURS VS. NEEDED 卡 */
 if(key==='sleep'&&!c.house){
  view.sdAiKey=key;
  return hbHeader('Today · Sleep')+`<div class="hb-page hb-sd">
   <section class="hb-sd-hero">
    <div class="hb-sd-ring sleep" style="--p:${sleep}"><span><b>${sleep}</b><em>/100</em></span></div>
    <div class="hb-sd-name">Sleep<span class="hb-pill ok">Excellent</span></div>
   </section>
   ${hbSleepMetrics(true)}
   ${hbSleepHoursCard(true)}
   ${hbSleepNeedCard()}
  </div>`;
 }
 const m=hbRecoveryModel(p,c),hr=p.abnormal?125:62,hrv=p.id==='milo'?76:72,resp=p.id==='milo'?22:18;
 const scoreRow=x=>`<div class="hb-sd-score-row${x.score<70?' low':''}"><div class="hb-sd-score-top"><span class="hb-sd-ic">${icon(x.ic)}</span><b class="hb-sd-sname">${esc(x.name)}</b><span class="hb-sd-bar"><i style="width:${x.score}%"></i></span><span class="hb-sd-sc"><b>${x.score}</b><em>/100</em></span></div><div class="hb-sd-score-side"><small><i class="${x.tone}">${esc(x.delta)}</i></small></div></div>`;
 /* 2026-12-30: 仅胸背 Mood 二级页前 3 项指数也展示分值（与 Vitality 一致） */
 const moodShow=x=>x.avail||(!c.house&&c.harness);
 const moodRow=x=>moodShow(x)?`<div class="hb-sd-score-row${x.score<70?' low':''}"><div class="hb-sd-score-top"><span class="hb-sd-ic" style="color:${x.col};background:${x.col}1a">${icon(x.ic)}</span><b class="hb-sd-sname">${esc(x.name)}</b><span class="hb-sd-bar"><i style="width:${x.score}%;background:${x.col}"></i></span><span class="hb-sd-sc"><b>${x.score}</b><em>/100</em></span></div><div class="hb-sd-score-side"><small><i class="${x.tone}">${esc(x.delta)}</i></small></div></div>`:`<div class="hb-sd-score-row low"><div class="hb-sd-score-top"><span class="hb-sd-ic" style="color:#b8c2cc;background:#f2f4f6">${icon(x.ic)}</span><b class="hb-sd-sname">${esc(x.name)}</b><span class="hb-sd-bar"><i style="width:0%"></i></span><span class="hb-sd-sc"><b>--</b><em>/100</em></span></div><div class="hb-sd-score-side"><small>Not assessed</small></div></div>`;
 const actScoreRow=(hid,ic,name,score,actual,target,delta,tone,col)=>`<div class="hb-sd-score-row${score<70?' low':''}"><div class="hb-sd-score-top"><span class="hb-sd-ic" style="color:${col};background:${col}1a">${icon(ic)}</span><b class="hb-sd-sname">${esc(name)}</b><span class="hb-sd-bar"><i style="width:${score}%;background:${col}"></i></span><span class="hb-sd-sc"><b>${score}</b><em>/100</em></span></div><div class="hb-sd-score-side act"><small class="cmp"><i class="${tone}">${esc(delta)}</i></small></div></div>`;
 const defs={
  sleep:{label:'Sleep',val:sleep,rows:[]},
  recovery:{label:'Readiness',val:rec,scoreRows:m.parts.map(scoreRow),badge:m.meta.badge},
  mood:{label:'Mood',val:mood,scoreRows:mm.parts.map(moodRow),badge:mm.badge,sub:c.house&&!c.harness?'Combined result from Stress Index, Mood Volatility, and High Stress Ratio.':'Combined result from Stress Index, Mood Volatility, High Stress Ratio, and Vitality.'},
  activity:{label:'Activity',sub:'Combined result based on goal attainment for steps, active time, calories, outdoor distance, and Resting SpO2, with Joint Health as an additional indicator.',val:act,scoreRows:[
   actScoreRow('steps-goal','paw','Steps Goal',92,d.steps.toLocaleString('en-US'),'/ goal 10,000 steps','↑ +8%','up','#3b82b8'),
   actScoreRow('active-time-goal','clock','Active Time Goal',100,String(d.active),'/ goal 60 min','↑ +12%','up','#2e9b8e'),
   actScoreRow('calories-goal','zap','Calories Goal',98,d.kcal.toLocaleString('en-US'),'/ goal 1,200 kcal','↑ +15%','up','#e9771f'),
   actScoreRow('distance-goal','pin','Distance Goal',80,'1.6','/ goal 2.0 km','→ Flat','flat','#8b6fc4'),
   actScoreRow('joint-health','paw','Joint Health',88,'88','/100','↑ +3','up','#c06c84'),
   actScoreRow('resting-spo2-goal','heart','Resting SpO2 Goal',100,d.spo2+'%','/ goal ≥95%','→ Flat','flat','#c95353')
  ]}
 };
 const def=defs[key];
 view.sdAiKey=key;
 const grade=key==='activity'?(def.val>=85?'On Target':'Needs Work'):(def.val>=86?'Excellent':def.val>=80?'Good':'Needs Attention');
 const gradeCls=def.val>=80?'ok':'warn';
 return hbHeader('Today · '+def.label)+`<div class="hb-page hb-sd">
  <section class="hb-sd-hero">
   <div class="hb-sd-ring ${key}" style="--p:${def.val}"><span><b>${def.val}</b><em>/100</em></span></div>
   <div class="hb-sd-name">${esc(def.label)}<span class="hb-pill ${gradeCls}">${grade}</span>${def.badge?`<span class="hb-sd-tier">${esc(def.badge)}</span>`:''}</div>
   ${def.sub?`<p class="hb-sd-sub">${esc(def.sub)}</p>`:''}
  </section>
  ${key==='sleep'?hbSleepMetrics():''}
  ${key==='sleep'?hbSleepHoursCard():''}
  ${key==='sleep'?hbSleepNeedCard():''}
  ${key==='sleep'?hbSleepConsistencyCard():''}
  ${key==='sleep'?hbSleepEfficiencyCard():''}
  ${key==='sleep'?hbSleepStressCard():''}
  ${(key==='activity'||key==='mood')?`<section class="hb-sd-rows scores">${def.scoreRows.join('')}</section>`:''}
  ${key==='recovery'?hbReadinessL2List(p,c):''}
  ${key==='recovery'?hbRecoveryTrend(p,c):''}
  ${key==='recovery'?hbReadinessGroups(p,c):''}
  ${key==='mood'?hbMoodTrend(p,c):''}
  ${key==='sleep'?hbSleepWeeklyTrends():''}
  ${key==='activity'?hbActivityWeeklyTrends():''}
  ${key==='recovery'?'':`<div class="hb-sd-foot">${icon('info')}<span>Compared with 30-day personal baseline · Sample data, not medical advice</span></div>`}
  ${hbSection('',hbNav('Today’s Health Report',c.house&&c.harness?'View the full report for today’s sleep, activity, and cardio':c.house?'View the full report for today’s sleep and cardio':'View the full report for today’s activity and SpO2','daily-sleep','file'),'hb-links')}
 </div>`;
}
function hbStatusAiReply(q,key,tier){
 const s=String(q||'');
 const isLite=tier==='harness';
 const rules={
  sleep:[
   [['how','score','calculat'],'Sleep is a weighted combination of total Sleep Duration, continuity, restlessness, and regularity; a change in any factor is reflected in the overall result.'],
   [['deep sleep','deep'],'Deep Sleep is within the typical range and mainly relates to repair and physical recovery; track the 7-day trend rather than a single night.'],
   [['waking','wake','interrupt'],'Night Wakings are mild; keep a consistent bedtime, reduce stimulating play and bright light before bed, and monitor for changes.']
  ],
  recovery:isLite?[
   [['how','recovery score','calculat'],'With harness only, Readiness weights Resting SpO2 45%, Activity Load 35%, and SpO2 Recovery 20% as an activity recovery reference; no house is connected, so heart rate, HRV, and sleep are not assessed.'],
   [['activity','exercise','workout'],'Today’s Activity Load is scaled against the 7-day personal activity baseline; excessive load lowers recovery, so schedule a 20 min walk in the morning and evening based on recovery.'],
   [['spo2','oxygen','recover'],'Resting SpO2 and post-exercise SpO2 recovery speed are the only physiological recovery signals in harness-only mode; track the 7-day trend, as single readings are affected by fur and fit.']
  ]:[
   [['how','recovery score','calculat'],'Readiness is calculated by mapping HRV, Resting HR, Sleep, Breathing Stability, and Load & SpO2 Recovery to 0–100 against the 28-day personal baseline, then weighting them 30% / 20% / 20% / 15% / 15%.'],
   [['activity','exercise','workout'],'Load & SpO2 is a deduction factor in Readiness: when today’s Activity Load exceeds the personal baseline, next-day recovery drops accordingly, so adjust exercise intensity.'],
   [['hrv'],'HRV is +6 ms vs. the 30-day baseline, indicating good autonomic recovery; only persistent Low readings need to be reviewed alongside heart rate and sleep.']
  ],
  mood:tier==='house'?[
   [['how','score','calculat'],'Mood is a weighted combination of Stress Index 25%, Mood Volatility 30%, and High Stress Ratio 20%; weights are recalculated from the available indices when a device is missing.'],
   [['stress','volatil'],'Stress Index uses resting heart rate and breathing; Mood Volatility combines Heart Rate, HRV, and overnight restlessness; High Stress Ratio is the share of the night in elevated stress.']
  ]:[
   [['how','score','calculat'],'Mood is a weighted combination of Stress Index 25%, Mood Volatility 30%, High Stress Ratio 20%, and Vitality 25%; weights are recalculated from the available indices when a device is missing.'],
   [['stress','volatil'],'Stress Index uses resting heart rate and breathing; Mood Volatility combines Heart Rate, HRV, and overnight restlessness; High Stress Ratio is the share of the night in elevated stress.'],
   [['vital','step','activ'],'Vitality is derived from today’s step count against the 10,000-step goal; keep a steady walk routine to support mood and energy.']
  ],
  activity:[
   [['how','score','calculat'],'Activity is a composite of steps attainment, active time, and calorie estimate, reflecting today’s Activity Load.'],
   [['activity','enough','exercise'],'Today: 9,240 steps and 96 min active; activity is On Target. Keep the 20 min morning and evening walks, and avoid long outings in the afternoon heat.'],
   [['calorie','kcal'],'Calorie estimates are derived from weight and activity intensity; use them as trend reference only, not as precise energy expenditure.']
  ]
 };
 for(const [ks,ans] of (rules[key]||rules.recovery))if(ks.some(k=>s.includes(k)))return ans;
 return 'Got your question. This is an offline demo; AI gives general suggestions based on today’s sleep, activity, and cardio data and is not medical advice.';
}
function hbStatusAi(p,cap,key){
 const {c,d,sleep,act,rec,tier,mood,mm}=hbStatusVals(p,cap);
 const hrv=p.id==='milo'?76:72,hr=p.abnormal?125:62;
 const cfg={
  sleep:{
   q:`${esc(p.name)}’s Sleep last night was ${sleep}. Want to understand Sleep Performance?`,
   hello:`${esc(p.name)}’s Sleep last night was ${sleep} — total sleep 8 h 42 min, Deep Sleep ${d.deep}%, Night Wakings ${d.cut}. Sleep Regularity is stable. What would you like to explore?`,
   chips:['How is Sleep calculated?','Is Deep Sleep normal?','What can I do about Night Wakings?']
  },
  recovery:tier==='harness'?{
   q:`${esc(p.name)}’s Readiness today is ${rec} (activity recovery reference). Want to understand recovery status?`,
   hello:`${esc(p.name)}’s Readiness today is ${rec} (reference value), weighted from Resting SpO2 ${d.spo2}% and Activity Load & SpO2 recovery speed; no house is connected, so heart rate, HRV, and sleep are not assessed. What would you like to explore?`,
   chips:['How is Readiness calculated?','How much activity is suitable today?','What does SpO2 recovery mean?']
  }:{
   q:`${esc(p.name)}’s Readiness today is ${rec}. Want to understand recovery status?`,
   hello:`${esc(p.name)}’s Readiness today is ${rec}, weighted from HRV ${hrv} ms, Resting HR ${hr} bpm, Sleep ${sleep}, Breathing Stability, and Load & SpO2 Recovery against the personal baseline. What would you like to explore?`,
   chips:['How is Readiness calculated?','How much activity is suitable today?','What does the HRV change mean?']
  },
  mood:{
   q:`${esc(p.name)}’s Mood today is ${mood}. Want to understand Mood?`,
   hello:c.house&&!c.harness?`${esc(p.name)}’s Mood today is ${mood}, combining Stress Index ${mm.parts[0].score}, Mood Volatility ${mm.parts[1].score}, and High Stress Ratio ${mm.parts[2].score}. What would you like to explore?`:`${esc(p.name)}’s Mood today is ${mood}, combining Stress Index ${mm.parts[0].score}, Mood Volatility ${mm.parts[1].score}, High Stress Ratio ${mm.parts[2].score}, and Vitality ${mm.parts[3].score} from ${d.steps.toLocaleString('en-US')} steps. What would you like to explore?`,
   chips:c.house&&!c.harness?['How is Mood calculated?','What drives Mood Volatility?']:['How is Mood calculated?','What drives Mood Volatility?','How does activity affect Mood?']
  },
  activity:{
   q:`${esc(p.name)}’s Activity today is ${act}. Want to understand Activity Load?`,
   hello:`${esc(p.name)}’s Activity today is ${act} — ${d.steps.toLocaleString('en-US')} steps, ${d.active} min active, est. ${d.kcal.toLocaleString('en-US')} kcal; activity is On Target. What would you like to explore?`,
   chips:['How is Activity calculated?','Is today’s activity enough?','Are calorie estimates accurate?']
  }
 }[key];
 if(!cfg)return '';
 return `<section class="hb-sd-ai" id="hbSdAi" data-key="${esc(key)}" data-tier="${esc(tier||'full')}">
  <button type="button" class="hb-sd-ai-bar" data-action="sd-ai-toggle" aria-expanded="false">
   <span class="hb-sd-ai-ava">${icon('ai')}</span>
   <span class="hb-sd-ai-q">${cfg.q}</span>
   <span class="hb-sd-ai-caret"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></span>
  </button>
  <div class="hb-sd-ai-body" hidden>
   <div class="hb-sd-ai-log"><div class="hb-sd-ai-msg ai">${cfg.hello}</div></div>
   <div class="hb-sd-ai-chips">
    ${cfg.chips.map(x=>`<button type="button" class="hb-sd-ai-chip" data-action="sd-ai-ask" data-q="${esc(x)}">${esc(x)}</button>`).join('')}
   </div>
   <form class="hb-sd-ai-form" data-action="sd-ai-send">
    <input type="text" placeholder="Ask AI a follow-up…" aria-label="Ask AI a question">
    <button type="submit">Send</button>
   </form>
  </div>
 </section>`;
}
function hbHealthInsight(p,cap){
 const {c,d,sleep,act,rec,mood}=hbStatusVals(p,cap);
 const prev=HB_PREV[p.id]||HB_PREV.lucky;
 const mins=s=>{const m=String(s||'').match(/(\d+)\s*h\s*(\d+)/);return m?+m[1]*60+(+m[2]):0;};
 const aloneD=mins(d.alone)-mins(prev.alone),sleepD=mins(d.sleep)-mins(prev.sleep);
 const diff=v=>`${v>=0?'+':'−'}${Math.abs(v)} min`;
 const sleepTx=String(d.sleep);
 const scores=[`Readiness ${rec}`,...(c.house?[`Sleep ${sleep}`]:[]),...(c.harness?[`Activity ${act}`]:[]),`Mood ${mood}`];
 const scoreTx=scores.length>1?scores.slice(0,-1).join(', ')+' and '+scores[scores.length-1]:scores[0];
 const detailTx=c.house&&c.harness
  ? `Time in house was 11.0 h (48% of the day), total sleep ${esc(sleepTx)}, ${d.steps.toLocaleString('en-US')} steps, and ${d.active} min active. Alone time is ${diff(aloneD)} vs. 2 days ago, sleep is ${diff(sleepD)} vs. 2 days ago, and there are no health alerts.`
  : c.house
   ? `Time in house was 11.0 h (48% of the day) and total sleep ${esc(sleepTx)}. Alone time is ${diff(aloneD)} vs. 2 days ago, sleep is ${diff(sleepD)} vs. 2 days ago, and there are no health alerts.`
   : `Today’s activity reached ${d.steps.toLocaleString('en-US')} steps and ${d.active} min active, with Resting SpO2 ${d.spo2}%. There are no health alerts.`;
 const sum=`${esc(p.name)} is doing well overall today: ${scoreTx} are all in the Good range. ${detailTx}`;
 const tip=(cls,tx)=>`<div class="hb-insight-tip ${cls}"><i></i><span>${esc(tx)}</span></div>`;
 const tips=[];
 if(c.harness)tips.push(tip('g',`Keep up the current activity level — schedule a 20 min outdoor walk in the morning and evening to maintain Activity at ${act}.`));
 if(c.house){
  tips.push(tip('o',`Alone time is ${diff(aloneD)} vs. 2 days ago; add interactive toys or split up companionship to avoid long periods alone.`));
  tips.push(tip('b',`Sleep is ${diff(sleepD)} vs. 2 days ago; keep a fixed lights-out time and reduce exciting play before bed.`));
 }else{
  tips.push(tip('b',`Resting SpO2 is ${d.spo2}%; keep a steady walk routine and monitor recovery after active play.`));
 }
 return `<section class="hb-insight">
  <p class="hb-insight-sum">${sum}</p>
  <div class="hb-insight-tips">
   ${tips.join('')}
  </div>
 </section>`;
}
function hbSenseStats(p){
 const d=HB_TODAY[p.id]||HB_TODAY.lucky,prev=HB_PREV[p.id]||HB_PREV.lucky;
 const hhmm=s=>{const m=mins(s);return m?Math.floor(m/60)+'h'+String(m%60).padStart(2,'0'):String(s||'');};
 const mins=s=>{const m=String(s||'').match(/(\d+)\s*h\s*(\d+)/);return m?+m[1]*60+(+m[2]):0;};
 const pct=v=>Math.min(100,Math.round(v/24*100));
 const delta=(now,before)=>{const v=mins(now)-mins(before);return `<span class="hb-sense-delta ${v>=0?'up':'down'}"><i>${v>=0?'↑':'↓'}</i> ${v>=0?'+':'−'}${Math.abs(v)} min vs. 2 days ago</span>`;};
 return `<section class="hb-sense">
  <div class="hb-sense-live">
   <div class="hb-sense-live-card s-in"><span class="hb-sense-ic">${icon('home')}</span><b>11.0<em>h</em></b><small>Time in House</small><span class="hb-sense-viz s-track"><i style="width:${pct(11)}%"></i></span><span class="hb-sense-cap">Share of day ${pct(11)}%</span></div>
   <div class="hb-sense-live-card s-away"><span class="hb-sense-ic">${icon('paw')}</span><b>${esc(hhmm(d.alone))}</b><small>Away / Alone Time</small>${delta(d.alone,prev.alone)}</div>
   <div class="hb-sense-live-card s-sleep"><span class="hb-sense-ic">${icon('moon')}</span><b>${esc(hhmm(d.sleep))}</b><small>Sleep Duration</small>${delta(d.sleep,prev.sleep)}</div>
  </div>
 </section>`;
}
const HB_FENCE_DAY={
 lucky:{opens:3,dur:'6h20',rate:96,summary:'Geofence use was stable yesterday; both boundary crossings were recalled promptly, and the stay-in rate is above the 7-day average.'},
 milo:{opens:2,dur:'4h50',rate:93,summary:'Opened 2 times yesterday with no boundary alerts; the stay-in rate is slightly below the 7-day average — consider shortening each time outside the fence.'},
 coco:{opens:1,dur:'3h10',rate:97,summary:'Opened only once yesterday; the stay-in rate is stable with no boundary alerts.'},
 bobo:{opens:0,dur:'--',rate:0,summary:'No GPS device linked; no geofence usage records yet.'},
 hamm:{opens:0,dur:'--',rate:0,summary:'No GPS device linked; no geofence usage records yet.'}
};
const HB_TRAIN_CN={
 ts1:{summary:'First voice prompt response 8/12, all recalls completed; boundary approaches concentrated in the first 10 min, then dropped significantly.',tip:'Keep 20 min sessions for the next 3 sessions and reward immediately after each recall.'},
 ts2:{summary:'Most recalls required a second prompt, and boundary approaches were more frequent in the second half; ended on time.',tip:'Shorten sessions to 15 min and add one extra reward step after each successful return.'},
 ts3:{summary:'Paused early after the owner left the training area; responds to vibration but is inconsistent with the first voice prompt.',tip:'Keep the owner present throughout and resume with short 12 min sessions.'}
};
function hbFenceCard(p){
 const list=gfFor(p.id),alerts=GF_ALERTS.filter(a=>list.some(g=>g.name===a.fence));
 const d=HB_FENCE_DAY[p.id]||HB_FENCE_DAY.lucky;
 const cell=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
 return `<section class="hb-card hb-sum-card">
  <div class="hb-card-head">${icon('geofence')} <b>Geofence Usage</b><small>Yesterday</small></div>
  <div class="hb-sum-stats four">${cell(d.opens+' times','Opens yesterday')}${cell(esc(d.dur),'Duration yesterday')}${cell(d.rate+'%','Stay-in rate')}${cell(alerts.length+' times','Alerts triggered')}</div>
  <div class="hb-sum-note"><span>${icon('ai')}</span><div><b>Summary</b><p>${esc(d.summary)}</p></div></div>
 </section>`;
}
function hbTrainCard(p){
 const ss=TRAINING_SESSIONS.filter(s=>s.pet===p.name),s=ss[0]||null,cn=s?(HB_TRAIN_CN[s.id]||null):null;
 const cell=(v,l)=>`<div><b>${v}</b><small>${l}</small></div>`;
 return `<section class="hb-card hb-sum-card">
  <div class="hb-card-head">${icon('paw')} <b>Training Summary</b><small>Latest session</small></div>
  <div class="hb-sum-stats two">${cell(s?esc(s.duration):'--','Training Duration')}${cell(s?s.score:'--','Training Result')}</div>
  <div class="hb-sum-note"><span>${icon('ai')}</span><div><b>Summary</b><p>${cn?esc(cn.summary):'A summary is generated automatically after a training session.'}</p></div></div>
  <div class="hb-sum-note"><span>${icon('check')}</span><div><b>Next Steps</b><p>${cn?esc(cn.tip):'Complete a training session first, and the system will suggest next steps.'}</p></div></div>
 </section>`;
}
/* ===== Smart House only · Sleep-first layout (2026-12-18) ===== */
function hbSleepDog(){
 return `<svg class="hb-hs-dog" viewBox="0 0 120 86" aria-hidden="true">
  <g fill="#fff6ea" stroke="#e3a55f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
   <path d="M43 66c-2-14 8-24 24-24 13 0 22 7 25 18 2 7 1 11-3 13H48c-3 0-5-3-5-7z"/>
   <path d="M90 58c7-9 14-8 15-2 1 4-3 7-7 6"/>
   <path d="M40 62c-9 0-16-5-16-13 0-9 8-16 18-16 9 0 16 6 17 14 0 8-8 15-19 15z"/>
   <path d="M25 44c-4 4-5 11-2 15 2 3 5 3 7 0"/>
   <path d="M53 45c4 3 6 9 4 13-1 3-4 4-6 1"/>
   <path d="M34 69c-3 3-3 6 0 7h16c3-1 3-4 0-7"/>
   <path d="M30 53q4 3 8 0" fill="none"/>
   <circle cx="22" cy="56" r="2.2" fill="#e3a55f" stroke="none"/>
  </g>
  <g fill="#e3a55f" font-family="Georgia,serif" font-weight="700"><text x="93" y="30" font-size="10">z</text><text x="104" y="18" font-size="12">Z</text><text x="113" y="6" font-size="14">Z</text></g>
 </svg>`;
}
const HB_HOUSE_NOTE='Coco slept well overall last night; Sleep is up 4 points vs. the 7-day average, and heart rate and breathing are within the personal normal range.';
function hbHouseHome(p){
 const ico=(k)=>icon(k==='bed'?'bed':k==='moon'?'moon':'health');
 const trio=[['bed','Sleep Duration','8 h 42 min'],['moon','Night Wakings','3 times'],['health','Night Restlessness','Low']]
  .map(x=>`<div><span class="hb-hs-ic">${ico(x[0])}</span><small>${x[1]}</small><b>${x[2]}</b></div>`).join('');
 const vit=[['heart','Heart Rate','62 bpm'],['breath','Breathing Rate','18 bpm'],['chart','HRV','72 ms']]
  .map(x=>`<div class="hb-hs-v"><span class="hb-hs-vic">${icon(x[0])}</span><small>${x[1]}</small><b>${x[2]}</b></div>`).join('');
 const links=[['Today’s Health Report','View Sleep, Sleep Performance, and vitals','daily-sleep','file'],
  ['This Week’s Health Report','View 7-day sleep trends and key metrics','weekly-report','calcheck']];
 return `<div class="hb-home">${hbPetCard(p)}
  <section class="hb-hs-hero"><div class="hb-hs-hero-txt"><div class="hb-hs-hero-title">Last Night’s Sleep <span class="hb-i">ⓘ</span></div><div class="hb-hs-hero-score">88<small>/100</small></div><span class="hb-pill ok">Excellent</span></div>${hbSleepDog()}</section>
  <div class="hb-hs-trio">${trio}</div>
  <section class="hb-card hb-hs-vitals"><div class="hb-card-head"><b>Vitals</b><small>(resting / sleep-period average)</small>${icon('arrow')}</div><div class="hb-hs-vgrid">${vit}</div></section>
  <button class="hb-card hb-hs-ai" data-go="daily-sleep"><b>${icon('ai')} AI Health Insights</b><p>${esc(HB_HOUSE_NOTE.replace('Coco',p.name))}</p>${icon('arrow')}</button>
  ${hbSection('',links.map(x=>hbNav(x[0],x[1],x[2],x[3])).join(''),'hb-links')}
 </div>`;
}
function hbHouseDaily(p){
 const ring=hbScoreRing(88);
 const perf=[['bed','Sleep Duration','8 h 42 min','+24 min above personal average',88],
  ['check','Sleep Continuity','Good','3 wakings / 7-day average 5',78],
  ['health','Night Restlessness','Low','Temperature deviation 7-day ↓ 26%',32],
  ['clock','Sleep Regularity','Good','Bedtime 23:17 · Out of bed 7:12',82]]
  .map(x=>`<div class="hb-hd-row"><span class="hb-mini-ic ${x[0]==='bed'?'moon':x[0]}">${icon(x[0])}</span><span class="hb-hd-name">${x[1]}</span><span class="hb-hd-bar"><i style="width:${x[4]}%"></i></span><span class="hb-hd-val"><b>${x[2]}</b><small>${x[3]}</small></span></div>`).join('');
 const vit=[['heart','Heart Rate','62 bpm','Reference range 54–66'],['breath','Breathing Rate','18 bpm','Reference range 16–20'],['chart','HRV','72 ms','Last 7 days +6']]
  .map(x=>`<div class="hb-hs-v"><span class="hb-hs-vic">${icon(x[0])}</span><small>${x[1]}</small><b>${x[2]}</b><em>${x[3]}</em></div>`).join('');
 const good=['Sleep Duration sufficient with improved continuity','Less Night Restlessness for more restful sleep','Heart rate and breathing stable within personal range'].map(t=>`<li>${icon('check')}${t}</li>`).join('');
 const tips=['Keep the resting environment comfortable','If activity changes recently, keep monitoring sleep'].map(t=>`<li>${icon('info')}${t}</li>`).join('');
 return hbHeader('Today’s Health Report')+`<div class="hb-page">${hbDateNav()}
  <div class="hb-card hb-hd-hero"><div class="hb-hd-hero-txt"><div class="hb-ai-chip">${icon('ai')} AI Sleep Report</div><h2>A Restful Night’s Sleep</h2><p class="hb-muted">vs. last 7 days: sleep quality is up 4 points, with more continuity and less restlessness overnight.</p></div>${hbSleepDog()}</div>
  <div class="hb-card hb-hd-score">${ring}<div class="hb-hd-score-txt"><div>Sleep <span class="hb-i">ⓘ</span></div><span class="hb-pill ok">Excellent</span><b>vs. last 7 days ↑ +4</b></div></div>
  <section class="hb-card"><div class="hb-card-head"><b>Sleep Performance</b></div>${perf}</section>
  <section class="hb-card"><div class="hb-card-head"><b>Vitals</b><span class="hb-i">ⓘ</span></div><div class="hb-hs-vgrid">${vit}</div></section>
  <div class="hb-card hb-ai-card hb-hd-ai"><div><b>${icon('ai')} AI Analysis & Advice</b><div class="hb-hd-sub">Performance: Good</div><ul class="hb-hd-list">${good}</ul><div class="hb-hd-sub">Today’s Advice</div><ul class="hb-hd-list">${tips}</ul></div></div>
 </div>`;
}
function hbHealthHome(){
 if(needPet())return needPet();
 const p=pet(),c=hbCap(p),combo=c.combo,meta=c.meta;
 /* 2026-12-30: 仅狗屋改用与狗屋+胸背统一的页面结构（状态总结环 + AI 洞察 + 报告入口），不再使用睡眠优先版式 */
 const links=[['Today’s Health Report',c.house&&c.harness?'View today’s sleep, activity, and cardio data':c.house?'View today’s sleep and cardio data':'View today’s activity and SpO2 data','daily-sleep','file'],
  ['This Week’s Health Report',c.house&&c.harness?'View 7-day averages, key metrics, and weekly insights':c.house?'View 7-day sleep and cardio trends':'View 7-day activity and SpO2 trends','weekly-report','calcheck']];
 const parts=[hbPetCard(p)];
 if(combo==='none')parts.push(empty('No compatible device linked',meta.form+'. Link a Smart Harness or Smart House to start collecting health data.','devices','Add device'));
 else{
  parts.push(hbStatusSummary(p,c));
  parts.push(hbHealthInsight(p,c));
 }
 if(combo!=='none')parts.push(hbSection('',links.map(x=>hbNav(x[0],x[1],x[2],x[3])).join(''),'hb-links'));
 return `<div class="hb-home">${parts.join('')}</div>`;
}
function hbHeader(title,share=true){return `<div class="hb-page-head"><span class="hb-back" data-action="back">${icon('back')}</span><b>${esc(title)}</b>${share?`<span class="hb-share" data-go="vets" role="button" aria-label="Share with vet">${icon('send')}</span>`:'<span class="hb-share" aria-hidden="true"></span>'}</div>`;}
function hbScoreCard(cap){
 const p=pet(),score=88,c=cap||hbCap(p);
 const d=HB_TODAY[p.id]||HB_TODAY.lucky;
 const actIdx=c.steps?Math.min(99,Math.round(d.steps/10000*100)):0;
 const idx=(name,val,unit,tag,tagCls,desc,pct,cls)=>`<div class="hb-idx"><div class="hb-idx-top"><b>${name}</b><span class="hb-pill ${tagCls}">${tag}</span><em>${val}<small>${unit}</small></em></div><i class="hb-idx-bar ${cls}"><em style="width:${Math.min(100,pct)}%"></em></i><small>${desc}</small></div>`;
 const list=[
  c.house?idx('Sleep',score,'/100','Excellent','ok',`vs. 7-day average ↑ 4 · Total sleep ${d.sleep} · Deep sleep ${d.deep}%`,score,'moon'):'',
  c.harness?idx('Activity',actIdx,'/100',actIdx>=85?'On Target':'Needs Work',actIdx>=85?'ok':'warn',`Steps ${actIdx}% · Active ${d.active} min · SpO2 ${c.spo2?d.spo2+'%':'Not assessed'}`,actIdx,'paw'):''
 ].filter(Boolean).join('');
 const title=c.house?(p.abnormal?'Elevated Heart Rate Today':'Stable Status Today'):'Steady Activity Today';
 const summary=c.house?(p.abnormal?'Sleep and activity are mostly stable, but heart rate is elevated; reduce strenuous activity and keep monitoring.':(c.harness?'Sleep is sufficient, activity is On Target, SpO2 and geofence are stable, training performance is normal, and overall status is Good.':'Sleep is sufficient, heart rate and breathing are stable, home status is steady, and overall status is Good.')):'Activity is On Target, SpO2 is stable, geofence and training performance are normal, and overall status is Good.';
 const ring=c.house?`<div class="hb-score-ring-col">${hbScoreRing(score)}<b class="hb-score-ring-label">Readiness</b></div>`:'';
 return `<div class="hb-card hb-report-hero"><div class="hb-ai-chip">${icon('ai')} AI Health Summary</div><h2>${title}</h2><p class="hb-muted">${summary}</p><div class="hb-score-row">${ring}<div class="hb-idx-list">${list}</div></div></div>`;
}
function hbDeepRow(name,val,status='ok',dir='',delta=''){
 const text=status==='bad'?'Abnormal':status==='na'?'Not assessed':'Normal';
 const trend=dir?`<span class="hb-deep-trend ${dir}"><i>${dir==='up'?'↑':dir==='down'?'↓':'→'}</i>${esc(delta)}</span>`:'';
 return `<div class="hb-deep-row${status==='bad'?' bad':''}"><b>${esc(name)}</b><em class="hb-status-pill ${status}">${text}</em>${trend}<strong>${esc(val)}</strong></div>`;
}
function hbDeepHarness(p,cap){
 const c=cap||hbCap(p),d=HB_TODAY[p.id]||HB_TODAY.lucky;
 const pct=Math.min(100,Math.round(d.steps/10000*100)),na=(ok,v)=>ok?esc(v):'Not assessed';
 const sleepHr=p.abnormal?125:62,sleepResp=p?.id==='milo'?22:18,sleepHrv=p?.id==='milo'?76:72;
 const aStat=c.steps?'ok':'na',hrStat=!c.heart?'na':(p.abnormal?'bad':'ok'),hrvStat=c.heart?'ok':'na',sStat=!c.spo2?'na':(d.spo2<92?'bad':'ok');
 const demoBad=p.id==='lucky'?['Est. Calories','Lowest Night HR']:[];
 const st=(base,name)=>demoBad.includes(name)?'bad':base;
 const act=[
  hbDeepRow('Steps Today',na(c.steps,d.steps.toLocaleString('en-US')+' steps · '+pct+'% of goal'),st(aStat,'Steps Today'),'up','8%'),
  hbDeepRow('Active Time',na(c.steps,d.active+' min · 31 min moderate-to-vigorous'),st(aStat,'Active Time'),'up','12%'),
  hbDeepRow('GPS Distance',na(c.steps,'1.6 km'),st(aStat,'GPS Distance'),'flat','Flat'),
  hbDeepRow('Est. Calories',na(c.steps,d.kcal.toLocaleString('en-US')+' kcal'),st(aStat,'Est. Calories'),'up','15%')
 ].join('');
 const carHouse=[
  hbDeepRow('Resting HR',na(c.heart,sleepHr+' bpm'),st(hrStat,'Resting HR'),'down','2'),
  hbDeepRow('Lowest Night HR',na(c.heart,d.hrMin+' bpm'),st(hrStat,'Lowest Night HR'),'down','8'),
  hbDeepRow('Breathing Rate',na(c.heart,sleepResp+' bpm'),st(hrStat,'Breathing Rate'),'flat','Flat'),
  hbDeepRow('HRV',na(c.heart,sleepHrv+' ms'),st(hrvStat,'HRV'),'up','6 ms')
 ].join('');
 const carSpo2=[
  hbDeepRow('Resting SpO2',na(c.spo2,d.spo2+'%'),st(sStat,'Resting SpO2'),'flat','Flat'),
  hbDeepRow('SpO2 Recovery Time',na(c.spo2,'6 min'),st(sStat,'SpO2 Recovery Time'),'down','1 pt')
 ].join('');
 const cards=[];
 if(c.harness)cards.push(`<section class="hb-card hb-deep"><div class="hb-card-head">${icon('paw')} <b>Vitality Card</b><small>Today</small></div>${act}</section>`);
 const carRows=(c.heart?carHouse:'')+(c.spo2?carSpo2:'');
 if(carRows)cards.push(`<section class="hb-card hb-deep"><div class="hb-card-head">${icon('heart')} <b>${c.heart?'Cardio Card':'SpO2 Card'}</b><small>${c.heart?'Sleep-period avg':'Today'}</small></div>${carRows}</section>`);
 return cards.join('');
}
function hbDeepFenceTrain(p){
 const list=gfFor(p.id),alerts=GF_ALERTS.filter(a=>list.some(g=>g.name===a.fence));
 const fd=HB_FENCE_DAY[p.id]||HB_FENCE_DAY.lucky;
 const ss=TRAINING_SESSIONS.filter(x=>x.pet===p.name),s=ss[0]||null,cn=s?(HB_TRAIN_CN[s.id]||null):null;
 const kpi=(v,l)=>`<span><b>${esc(v)}</b><small>${esc(l)}</small></span>`;
 const tags=[['L1 Voice','5 times'],['L2 Vibration','2 times'],['Shock','Not used'],['Avg Return','38 s']].map(t=>`<span class="hb-deep-tag"><b>${t[0]}</b>${t[1]}</span>`).join('');
 const stages=s?s.stages.map(([n,v,w])=>`<div class="hb-deep-stage"><span>${esc(n)}</span><i><em style="width:${w}%"></em></i><b>${v}</b></div>`).join(''):'';
 return `<section class="hb-card hb-deep">
  <div class="hb-card-head">${icon('geofence')} <b>Geofence Records</b><small>PRD 6.1 Safety Card</small></div>
  <div class="hb-dist-kpis">${kpi(fd.opens+' times','Opens yesterday')}${kpi(fd.dur,'Duration yesterday')}${kpi(fd.rate+'%','Stay-in rate')}</div>
  <div class="hb-dist-kpis">${kpi(alerts.length+' times','Alerts triggered')}${kpi('320 m','Farthest from home')}${kpi('3 h','Time outside')}</div>
  <p class="hb-deep-note">${esc(fd.summary)} Boundary events are confirmed by the debounce rule; the event itself is the alert (W10). The 320 m maximum distance and 3 h outside come from the GPS track. Alert execution: L1 voice 5 times, L2 vibration 2 times, no shock used.</p>
  <div class="hb-deep-tags">${tags}</div>
 </section>
 <section class="hb-card hb-deep">
  <div class="hb-card-head">${icon('paw')} <b>Training Records</b><small>PRD 5.5</small></div>
  <div class="hb-dist-kpis">${kpi(s?s.duration:'--','Training Duration')}${kpi(s?s.score:'--','Training Result')}${kpi('94%','Area Stay Rate')}</div>
  <p class="hb-deep-note">The area stay rate uses the PRD 6.2 outdoor definition (time in area ÷ total outdoor time) and differs from the overall stay-in rate on the home page; average return time is 38 s, below the 90 s abnormal threshold. ${s?`Latest “${esc(s.plan)}”: ${esc(s.date)}, boundary events ${esc(s.metrics[1])}, recalls ${esc(s.metrics[2])}, response rate ${esc(s.metrics[3])}.`:'No training records yet.'}</p>
  ${stages?`<div class="hb-deep-stages">${stages}</div>`:''}
  ${cn?`<p class="hb-deep-note"><b>Next Steps</b> · ${esc(cn.tip)}</p>`:''}
 </section>`;
}
function hbDeepInsight(p,cap){
 const c=cap||hbCap(p),d=HB_TODAY[p.id]||HB_TODAY.lucky,fd=HB_FENCE_DAY[p.id]||HB_FENCE_DAY.lucky;
 const score=hbScoreFor(c.combo),act=Math.min(99,Math.round(d.steps/10000*100));
 const alerts=GF_ALERTS.filter(a=>gfFor(p.id).some(g=>g.name===a.fence)).length;
 const cause=c.house&&c.harness
  ? `The home status summary’s Sleep 88 and Activity ${act} corroborate each other: total sleep ${d.sleep}, deep sleep ${d.deep}%, ${d.cut} wakings, ${act}% step attainment, and ${d.active} min active — neither Vitality nor Sleep is declining. Resting HR ${d.hr} bpm, breathing rate ${d.resp} bpm, and HRV ${d.hrv} ms are all at the personal baseline, with no multi-metric pattern of simultaneously elevated heart rate and breathing plus falling SpO2, so this is not escalated to a high-priority alert. The safety dimension deducts for ${alerts} boundary crossings and is unrelated to physiological metrics; the stay-in rate of ${fd.rate}% is in the normal range.`
  : c.house
   ? `The home status summary’s Sleep 88 corroborates the Cardio Card: total sleep ${d.sleep}, deep sleep ${d.deep}%, ${d.cut} wakings, Resting HR ${d.hr} bpm, breathing rate ${d.resp} bpm, and HRV ${d.hrv} ms are all at the personal baseline, with no multi-metric pattern of simultaneously elevated heart rate and breathing, so this is not escalated to a high-priority alert. The home dimension is based on time in house and alone time.`
   : `Activity ${act} corroborates the Vitality Card: ${d.steps.toLocaleString('en-US')} steps, ${d.active} min active, and est. ${d.kcal.toLocaleString('en-US')} kcal today; Resting SpO2 ${d.spo2}% is at the personal baseline, with no multi-metric pattern of a sharp activity drop plus falling SpO2. The safety dimension deducts for ${alerts} boundary crossings; the stay-in rate of ${fd.rate}% is in the normal range, and training responses are normal.`;
 const advice=c.house&&c.harness?[
  `Keep daily steps at ${d.steps.toLocaleString('en-US')}; raise next week’s goal to 10,000 steps (currently ${act}% attained)`,
  `Bring alone time down from ${d.alone} to under 7 h, focusing on the afternoon`,
  'Reduce boundary crossings from 2 to ≤1; consider moving the alert line outward by 20 m'
 ]:c.house?[
  `Bring alone time down from ${d.alone} to under 7 h, focusing on the afternoon`,
  `Maintain total sleep ${d.sleep} and Deep Sleep ${d.deep}%, and keep Night Wakings at ≤1`,
  'Keep Resting HR and breathing rate at the personal baseline; watch if both rise together for two consecutive days'
 ]:[
  `Keep daily steps at ${d.steps.toLocaleString('en-US')}; raise next week’s goal to 10,000 steps (currently ${act}% attained)`,
  'Reduce boundary crossings from 2 to ≤1; consider moving the alert line outward by 20 m',
  `Maintain Resting SpO2 ${d.spo2}% and ${d.active} min active time, and keep training response rate above 85%`
 ];
 const scope=c.house&&c.harness?'PRD 6.3 Six-dimension aggregation':c.house?'Home & Cardio aggregation':'Activity & Safety aggregation';
 return `<section class="hb-card hb-deep hb-deep-insight">
  <div class="hb-card-head">${icon('ai')} <b>In-Depth Analysis & Summary</b><small>${scope}</small></div>
  <div class="hb-deep-score"><b>${score}</b><span>/100</span><em>Overall rating · +5 vs. yesterday (7-day smoothed)</em></div>
  <div class="hb-deep-sub">Attribution</div>
  <p class="hb-deep-note">${cause}</p>
  <div class="hb-deep-sub">Actionable Advice (≤3 items, with targets)</div>
  <ul class="hb-deep-advice">${advice.map((t,i)=>`<li><i>${i+1}</i>${esc(t)}</li>`).join('')}</ul>
  <p class="hb-deep-disc">This is a trend insight, not a diagnosis. Data is illustrative and does not represent real measurements or medical judgment.</p>
 </section>`;
}
/* 2026-12-31: Sleep / Activity / Mood 增加 L3 折叠区，展开显示与 Today 详情页一致的底层专业指标与 7 日图表 */
function hbDayL3(p,c,key){
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],dd=['20','21','22','23','24','25','26'];
 const cx=i=>18+i*(232/6);
 const xAxis=(top,bottom)=>`<rect x="${(cx(6)-15).toFixed(1)}" y="${top}" width="30" height="${bottom-top}" rx="5" fill="#f2f5f7"/>`+wd.map((s,i)=>`<text x="${cx(i).toFixed(1)}" y="${bottom+14}" text-anchor="middle" font-size="8" fill="${i===6?'#33414f':'#9aa4b0'}">${s}</text><text x="${cx(i).toFixed(1)}" y="${bottom+24}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${dd[i]}</text>`).join('');
 const lineSvg=(vals,col,fmt)=>{
  const mn=Math.min(...vals),mx=Math.max(...vals),pad=Math.max((mx-mn)*.35,1),lo=mn-pad,hi=mx+pad;
  const y0=20,y1=74,ly=v=>y1-(v-lo)/(hi-lo||1)*(y1-y0);
  const pts=vals.map((v,k)=>`${cx(k).toFixed(1)},${ly(v).toFixed(1)}`).join(' ');
  const grid=[.25,.5,.75].map(r=>`<path d="M12 ${(y0+r*(y1-y0)).toFixed(1)}H256" stroke="#eef1f4" stroke-width="1"/>`).join('');
  const dots=vals.map((v,k)=>`<circle cx="${cx(k).toFixed(1)}" cy="${ly(v).toFixed(1)}" r="2.6" fill="#fff" stroke="${col}" stroke-width="1.5"/><text x="${cx(k).toFixed(1)}" y="${(ly(v)-7).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${k===6?'700':'600'}" fill="${col}">${fmt(v)}</text>`).join('');
  return `<svg class="hb-rd-svg" viewBox="0 0 268 104" role="img">${xAxis(10,y1+4)}${grid}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
 };
 const barSvg=(vals,col,fmt)=>{
  const mx=Math.max(...vals)*1.18||1,y0=18,y1=76,by=v=>y1-v/mx*(y1-y0);
  const bars=vals.map((v,k)=>{const y=by(v);return `<rect x="${(cx(k)-8).toFixed(1)}" y="${y.toFixed(1)}" width="16" height="${(y1-y).toFixed(1)}" rx="3.5" fill="${k===6?col:col+'aa'}"/><text x="${cx(k).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="${k===6?'700':'600'}" fill="${col}">${fmt(v)}</text>`;}).join('');
  return `<svg class="hb-rd-svg" viewBox="0 0 268 104" role="img">${xAxis(10,y1+4)}${bars}</svg>`;
 };
 const metric=(ic,name,col,svg)=>`<div class="hb-rd-metric"><div class="hb-rd-metric-head"><span class="hb-rd-metric-ic" style="color:${col};background:${col}1a">${icon(ic)}</span><b>${esc(name)}</b></div>${svg}</div>`;
 const grp=(name,col,ms)=>`<div class="hb-day-l3-grp" style="--dc:${col}"><b>${esc(name)}</b><div class="hb-rd-metrics">${ms.join('')}</div></div>`;
 const hm=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
 const h12=v=>hm((v+1200)%1440);
 const kf=v=>v>=1000?(v/1000).toFixed(1)+'k':String(v);
 const pc=v=>v+'%';
 if(key==='sleep'){
  const base=[
   metric('moon','Sleep Duration','#3b82b8',lineSvg([486,463,526,493,484,505,522],'#3b82b8',hm)),
   metric('moon','Deep Sleep','#3b82b8',lineSvg([35,36,38,36,37,39,38],'#3b82b8',pc)),
   metric('moon','Light Sleep','#5aa5cf',lineSvg([42,41,39,41,40,39,40],'#5aa5cf',pc))
  ];
  if(c.house)base.push(metric('chart','REM','#8b6fc4',lineSvg([20,21,22,21,22,23,22],'#8b6fc4',pc)));
  base.push(metric('zap','Awake','#e9771f',lineSvg([3,2,1,2,1,1,3],'#e9771f',pc)));
  base.push(metric('clock','Sleep Needed','#2e9b8e',lineSvg([459,418,480,458,459,460,459],'#2e9b8e',hm)));
  let h=grp('Sleep Duration','#3b82b8',base);
  if(c.house){
   h+=grp('Sleep Rhythm','#e9771f',[
    metric('chart','Sleep Consistency','#e9771f',lineSvg([88,90,92,89,91,93,93],'#e9771f',pc)),
    metric('moon','Bedtime','#8b6fc4',lineSvg([228,235,248,242,254,250,260],'#8b6fc4',h12)),
    metric('clock','Wake Time','#e9771f',lineSvg([470,475,490,485,500,520,524],'#e9771f',hm))
   ])+grp('Sleep Efficiency & Stress','#2e9b8e',[
    metric('clock','Sleep Efficiency','#2e9b8e',lineSvg([94,95,96,95,96,97,97],'#2e9b8e',pc)),
    metric('health','Sleep Stress','#c95353',lineSvg([3,2,1,1,0,0,0],'#c95353',pc))
   ]);
  }
  return h;
 }
 if(key==='activity')return grp('Activity Output','#3b82b8',[
   metric('paw','Steps','#3b82b8',barSvg([6240,5480,7920,6860,8340,10320,9240],'#3b82b8',kf)),
   metric('clock','Active Minutes','#2e9b8e',lineSvg([82,68,90,76,88,101,96],'#2e9b8e',v=>String(v))),
   metric('zap','Calories','#e9771f',lineSvg([980,860,1110,940,1090,1230,1180],'#e9771f',kf))
  ])+grp('Mobility & Joint','#8b6fc4',[
   metric('pin','Outdoor Distance','#8b6fc4',lineSvg([1.3,1.1,1.5,1.2,1.4,1.8,1.6],'#8b6fc4',v=>v.toFixed(1))),
   metric('paw','Joint Health','#c06c84',lineSvg([82,80,84,81,86,87,88],'#c06c84',v=>String(v)))
  ])+grp('Oxygen','#c95353',[
   metric('heart','Resting SpO2','#c95353',lineSvg([97,96,97,96,97,98,97],'#c95353',pc))
  ]);
 if(key==='mood'){
  let h='';
  if(c.house)h+=grp('Stress Signals','#c95353',[
   metric('heart','Resting Heart Rate','#c95353',lineSvg([64,63,65,62,63,64,62],'#c95353',v=>String(v))),
   metric('health','Breathing Rate','#3b82b8',lineSvg([19,18,19,18,18,19,18],'#3b82b8',v=>String(v)))
  ])+grp('Emotional Stability','#8b6fc4',[
   metric('chart','Heart Rate Variability','#8b6fc4',lineSvg([66,69,64,74,72,76,72],'#8b6fc4',v=>String(v))),
   metric('paw','Night Restlessness','#e9771f',lineSvg([8,6,7,5,6,4,3],'#e9771f',pc))
  ]);
  if(c.harness)h+=grp('Vitality Source','#2e9b8e',[
   metric('paw','Daily Steps','#2e9b8e',barSvg([6240,5480,7920,6860,8340,10320,9240],'#2e9b8e',kf))
  ]);
  return h;
 }
 return '';
}
function hbDailySleep(){
 if(needPet())return needPet();
 const p=pet(),c=hbCap(p),{d,sleep,act,rec,mood}=hbStatusVals(p,c);
 const m=hbRecoveryModel(p,c),mm=hbMoodModel(p,c);
 const fd=HB_FENCE_DAY[p.id]||HB_FENCE_DAY.lucky;
 const alerts=GF_ALERTS.filter(a=>gfFor(p.id).some(g=>g.name===a.fence));
 const trs=TRAINING_SESSIONS.filter(x=>x.pet===p.name),tr=trs[0]||null;
 /* 2026-12-30: 全天日报告按健康首页四大模块（Readiness / Sleep / Activity / Mood）及参数展示，随设备能力过滤 */
 const pill=(v,actMod)=>`<i class="hb-pill ${v>=80?'ok':'warn'}">${actMod?(v>=85?'On Target':v>=70?'Good':'Needs Work'):(v>=86?'Excellent':v>=80?'Good':'Needs Attention')}</i>`;
 /* 2026-12-31: 四大模块统一 Readiness 行格式（中性图标 + 绿色进度条 + 分值 /100） */
 const row=(ic,name,val,score,delta,tone)=>`<div class="hb-day-row${score<70?' low':''}">
  <div class="hb-day-row-t"><span class="hb-day-ic">${icon(ic)}</span><b>${esc(name)}</b>${val?`<small>${esc(val)}</small>`:''}${delta?`<i class="${tone||'flat'}">${esc(delta)}</i>`:''}<em>${score}<span>/100</span></em></div>
  <div class="hb-day-bar"><i style="width:${score}%"></i></div>
 </div>`;
 const mod=(k,label,val,body,tag,l3)=>`<section class="hb-day-mod" data-mod="${k}">
  <button type="button" class="hb-day-mod-h" data-go="status-detail?type=${k}"><span class="hb-day-mod-ic ${k}">${icon(k==='recovery'?'health':k==='sleep'?'moon':k==='activity'?'paw':'chart')}</span><b>${esc(label)}</b>${tag?`<em class="hb-day-mod-tag">${esc(tag)}</em>`:''}<span class="hb-day-mod-r">${pill(val,k==='activity')}<b>${val}<small>/100</small></b></span></button>
  <div class="hb-day-mod-b">${body}${l3?`<button type="button" class="hb-day-l3-toggle" data-action="day-l3" data-id="${k}" aria-expanded="${view.dayL3&&view.dayL3[k]?'true':'false'}" aria-label="Toggle L3 metrics">${icon('chevron')}</button><div class="hb-day-l3"${view.dayL3&&view.dayL3[k]?'':' hidden'}>${l3}</div>`:''}</div>
 </section>`;
 /* 2026-12-31: 仅保留睡觉时间与运动时间，并简要概括 Readiness 与 Mood */
 const coverItems=[
  ...(c.house?[['moon','Total Sleep',d.sleep]]:[]),
  ...(c.harness?[['clock','Active Time',d.active+' min']]:[])
 ];
 const coverSum=p.abnormal&&c.house
  ?'Resting heart rate is elevated; keep monitoring readiness and mood.'
  :(rec<80||mood<80)
   ?'Readiness or mood needs attention today — check the modules below.'
   :'Readiness is excellent and mood is good — recovery and mood stayed stable with no alerts.';
 const cover=`<section class="hb-card hb-day-cover"><div class="hb-card-head"><b>Full-Day Coverage</b></div><div class="hb-day-cover-g ${coverItems.length===1?'one':'two'}">${coverItems.map(([ic,l,v])=>`<div class="hb-day-cell"><span>${icon(ic)}${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}</div><div class="hb-day-cover-sum">${esc(coverSum)}</div></section>`;
 /* 2026-12-31: Readiness 二级指标与 Today · Readiness 的 Health Dimensions 对齐 */
 const hr=p.abnormal?125:62,resp=p.id==='milo'?22:18;
 const rdDims=[
  ['heart','Heart Health',hr+' bpm',p.abnormal?57:91,'↓ −2','good'],
  ['health','Breathing',resp+' br/min',p.abnormal?78:92,'→ Flat','flat'],
  ['moon','Sleep Quality','8:42 h',m.sleep,'↑ +4','good'],
  ['paw','Recent Activity',d.steps.toLocaleString('en-US')+' steps',82,'↑ +8%','good']
 ].filter(x=>!(c.house&&!c.harness&&x[1]==='Recent Activity'));
 const readiness=mod('recovery','Readiness',rec,rdDims.map(x=>row(...x)).join(''),m.meta.badge,hbReadinessGroups(p,c,true));
 /* 2026-12-31: Sleep / Activity / Mood 指标与 Today 详情页对齐 */
 const sleepRows=c.house?[
  ['moon','Duration Target','100%',100,'','flat'],
  ['moon','Sleep Consistency','93%',93,'','flat'],
  ['chart','Sleep Efficiency','97%',97,'','flat'],
  ['health','High Sleep Stress','0%',100,'','flat']
 ]:[
  ['moon','Duration Target','100%',100,'','flat'],
  ['moon','Sleep Consistency','93%',93,'','flat'],
  ['clock','Hours vs. Needed','8:42 / 7:39',100,'','flat']
 ];
 const sleepBody=sleepRows.map(x=>row(...x)).join('');
 const sleepMod=mod('sleep','Sleep',sleep,sleepBody,c.house?'':'Estimated',hbDayL3(p,c,'sleep'));
 const actBody=c.harness?[
  ['paw','Steps Goal',d.steps.toLocaleString('en-US')+' / 10,000',92,'↑ +8%','good'],
  ['clock','Active Time Goal',d.active+' / 60 min',100,'↑ +12%','good'],
  ['zap','Calories Goal',d.kcal.toLocaleString('en-US')+' / 1,200 kcal',98,'↑ +15%','good'],
  ['pin','Distance Goal','1.6 / 2.0 km',80,'→ Flat','flat'],
  ['paw','Joint Health','88 /100',88,'↑ +3','good'],
  ['heart','Resting SpO2 Goal',d.spo2+'% / ≥95%',100,'→ Flat','flat']
 ].map(x=>row(...x)).join(''):'';
 const moodParts=mm.parts.filter(x=>x.avail||(c.harness&&!c.house));
 const moodBody=moodParts.map(x=>row(x.ic,x.name,'',x.score,x.delta,x.tone)).join('');
 const map={recovery:readiness,sleep:sleepMod,activity:c.harness?mod('activity','Activity',act,actBody,'',hbDayL3(p,c,'activity')):null,mood:mod('mood','Mood',mood,moodBody,mm.badge,hbDayL3(p,c,'mood'))};
 const order=c.house&&c.harness?['recovery','sleep','activity','mood']:c.house?['recovery','sleep','mood']:['recovery','activity','mood','sleep'];
 const tip=(cls,tx)=>`<div class="hb-insight-tip ${cls}"><i></i><span>${esc(tx)}</span></div>`;
 const tips=[];
 if(c.harness)tips.push(tip('g',`Keep daily steps at ${d.steps.toLocaleString('en-US')}; maintain Active Time at ${d.active} min and Resting SpO2 at ${d.spo2}%.`));
 if(c.house)tips.push(tip('o',`Bring alone time down from ${d.alone} to under 7 h, focusing on the afternoon.`));
 tips.push(tip('b',c.house?`Maintain total sleep ${d.sleep} and Deep Sleep ${d.deep}%, and keep Night Wakings at ≤1.`:`Keep training response rate above 85% and reduce boundary crossings to ≤1.`));
 if(c.house&&p.abnormal)tips.unshift(tip('o',`Resting heart rate is elevated at ${d.hr} bpm; reduce strenuous activity and keep monitoring.`));
 const ai=`<section class="hb-insight"><div class="hb-insight-tips">${tips.join('')}</div></section>`;
 return hbHeader('Today’s Health Report')+`<div class="hb-page">${hbDateNav()}${hbStatusSummary(p,c)}${cover}${ai}${order.map(k=>map[k]).join('')}</div>`;
}
function hbWeekRow(o){
 const dir=o.dir||'flat';
 const tone=o.bad?'bad':(o.good?'good':'flat');
 const delta=o.delta?`<small>vs. last week <i class="${tone}">${dir==='up'?'↑ ':(dir==='down'?'↓ ':'')}${esc(o.delta)}</i></small>`:'<small>vs. last week <i class="flat">—</i></small>';
 return `<div class="hb-wrow${o.bad?' bad':''}"><span class="hb-mini-ic ${o.tone}">${icon(o.ic)}</span><span class="hb-wrow-name">${esc(o.name)}</span><span class="hb-wrow-val"><b>${esc(o.val)}${o.unit?`<em>${esc(o.unit)}</em>`:''}</b>${delta}</span>${icon('arrow')}</div>`;
}
function hbWeeklyHarness(p,cap){
 const c=cap||hbCap(p),d=HB_TODAY[p.id]||HB_TODAY.lucky,na=(ok,v)=>ok?esc(v):'Not assessed';
 const on=c.steps,heart=c.heart,spo2=c.spo2,bad=p.abnormal;
 const act=[
  hbWeekRow({ic:'paw',tone:'paw',name:'Daily Avg Steps',val:na(on,d.steps.toLocaleString('en-US')+' steps'),dir:'up',delta:on?'+8%':'',good:on}),
  hbWeekRow({ic:'clock',tone:'moon',name:'Daily Avg Active',val:na(on,d.active+' min'),dir:'up',delta:on?'+12%':'',good:on}),
  hbWeekRow({ic:'pin',tone:'info',name:'GPS Distance',val:na(on,'1.6 km/day'),dir:'flat',delta:on?'Flat':'',good:false}),
  hbWeekRow({ic:'zap',tone:'zap',name:'Daily Avg Calories',val:na(on,d.kcal.toLocaleString('en-US')+' kcal'),dir:'up',delta:on?'+15%':'',good:on})
 ].join('');
 const carHouse=[
  hbWeekRow({ic:'heart',tone:'heart',name:'Resting HR',val:na(heart,(bad?'125':'62')+' bpm'),dir:'down',delta:heart?'-1 bpm':'',good:heart&&!bad,bad:heart&&bad}),
  hbWeekRow({ic:'heart',tone:'heart',name:'Lowest Night HR',val:na(heart,d.hrMin+' bpm'),dir:'down',delta:heart?'-8':'',good:heart&&!bad,bad:heart&&bad}),
  hbWeekRow({ic:'health',tone:'breath',name:'Breathing Rate',val:na(heart,'18 bpm'),dir:'flat',delta:heart?'Flat':'',good:false}),
  hbWeekRow({ic:'health',tone:'breath',name:'HRV',val:na(heart,'70 ms'),dir:'up',delta:heart?'+5 ms':'',good:heart})
 ].join('');
 const carSpo2=[
  hbWeekRow({ic:'health',tone:'info',name:'Resting SpO2',val:na(spo2,d.spo2+'%'),dir:'flat',delta:spo2?'Flat':'',good:false}),
  hbWeekRow({ic:'clock',tone:'bed',name:'SpO2 Recovery Time',val:na(spo2,'6 min'),dir:'down',delta:spo2?'-1 pt':'',good:spo2})
 ].join('');
 const cards=[];
 if(c.harness)cards.push(`<section class="hb-card hb-week-rows"><div class="hb-card-head">${icon('paw')} <b>Vitality Card</b><small>Weekly daily avg</small></div>${act}</section>`);
 const carRows=(heart?carHouse:'')+(spo2?carSpo2:'');
 if(carRows)cards.push(`<section class="hb-card hb-week-rows"><div class="hb-card-head">${icon('heart')} <b>${heart?'Cardio Card':'SpO2 Card'}</b><small>Weekly average</small></div>${carRows}</section>`);
 return cards.join('');
}
function hbWeekActCard(actIdx,on){
 if(!on)return `<div class="hb-card hb-week-chart"><div class="hb-card-head"><b>Activity Trends</b><small>Not assessed</small></div><p class="hb-deep-note">No harness connected; Activity Not assessed.</p></div>`;
 const labels=HB_DAYS,w=320,h=118,x0=12,x1=w-10,y0=12,y1=h-20,lo=60,hi=100;
 const vals=[-4,-2,0,3,-2,2,0].map(o=>Math.max(0,Math.min(99,actIdx+o)));
 const slot=(x1-x0)/vals.length,bw=18;
 const bars=vals.map((n,i)=>{const bh=Math.max(4,(n-lo)/(hi-lo)*(y1-y0)),x=x0+i*slot+(slot-bw)/2,y=y1-bh;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="4" fill="${i===vals.length-1?'#3f86ad':'#93c2d7'}"/>`;}).join('');
 const lx=x0+(vals.length-1)*slot+slot/2,ly=y1-Math.max(4,(vals[vals.length-1]-lo)/(hi-lo)*(y1-y0));
 const bubble=`<rect x="${(lx-13).toFixed(1)}" y="${(ly-20).toFixed(1)}" width="26" height="14" rx="7" fill="#3f86ad"/><text x="${lx.toFixed(1)}" y="${(ly-10).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${vals[vals.length-1]}</text>`;
 const xs=labels.map((l,i)=>`<text x="${(x0+i*slot+slot/2).toFixed(1)}" y="${h-5}" text-anchor="middle" font-size="7.5" fill="#9aa4b0">${l}</text>`).join('');
 const avg=Math.round(vals.reduce((a,b)=>a+b,0)/vals.length);
 return `<div class="hb-card hb-week-chart"><div class="hb-card-head"><b>Activity Trends</b><small>Last 7 days · Avg ${avg}</small></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Last 7-day Activity bar chart">${bars}${bubble}${xs}</svg></div>`;
}
function hbKeyRow(o){
 const tone=o.bad?'bad':(o.good?'good':'flat');
 const dTxt=!o.delta?'—':(o.dir==='flat'?'Flat':(o.dir==='up'?'↑ ':'↓ ')+o.delta);
 return `<div class="hb-krow${o.bad?' bad':''}"><span class="hb-mini-ic ${o.tone}">${icon(o.ic)}</span><span class="hb-krow-main"><small>${esc(o.name)}</small><b>${esc(o.val)}</b></span><span class="hb-krow-side"><small>vs. last week</small><em class="${tone}">${esc(dTxt)}</em></span></div>`;
}
function hbWeeklyReport(){
 if(needPet())return needPet();
 const p=pet(),c=hbCap(p),{d,sleep,act,rec,mood}=hbStatusVals(p,c);
 const m=hbRecoveryModel(p,c),mm=hbMoodModel(p,c);
 const fd=HB_FENCE_DAY[p.id]||HB_FENCE_DAY.lucky;
 const alerts=GF_ALERTS.filter(a=>gfFor(p.id).some(g=>g.name===a.fence));
 const trs=TRAINING_SESSIONS.filter(x=>x.pet===p.name),tr=trs[0]||null;
 /* 2026-12-30: 周报按健康首页四大模块展示当周 7 天（Jan 14–20）趋势，随设备能力过滤 */
 const WD=['Tue','Wed','Thu','Fri','Sat','Sun','Mon'],DT=['14','15','16','17','18','19','20'];
 const OFF=[-6,-3,-5,-9,-4,-2,0];
 const ser=(v,i=0)=>OFF.map((o,k)=>Math.max(40,Math.min(100,v+o+(k<6&&i?((k+i)%3-1)*2:0))));
 const avg=s=>Math.round(s.reduce((a,b)=>a+b,0)/s.length);
 const COLORS={'HRV':'#8b6fc4','Resting HR':'#c95353','Sleep':'#e9771f','Breathing Stability':'#3b82b8','Load & SpO2':'#2e9b8e',
  'Resting SpO2':'#3b82b8','Activity Load':'#e9771f','SpO2 Recovery':'#8b6fc4',
  'Steps Goal':'#3b82b8','Active Time Goal':'#2e9b8e','Calories Goal':'#e9771f','Distance Goal':'#8b6fc4','Joint Health':'#c06c84','Resting SpO2 Goal':'#c95353',
  'Sleep Duration':'#e9771f','Sleep Continuity':'#4e96ba','Night Restlessness':'#2e9b8e','Deep Sleep':'#8b6fc4'};
 const colOf=n=>COLORS[n]||'#4e96ba';
 const pill=(v,actMod)=>`<i class="hb-pill ${v>=80?'ok':'warn'}">${actMod?(v>=85?'On Target':v>=70?'Good':'Needs Work'):(v>=86?'Excellent':v>=80?'Good':'Needs Attention')}</i>`;
 const spark=(s,col)=>`<svg class="hb-wk-spark" viewBox="0 0 78 20" aria-hidden="true"><polyline points="${s.map((v,k)=>`${(3+k*12).toFixed(1)},${(17-(Math.max(40,Math.min(100,v))-40)/60*14).toFixed(1)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="75" cy="${(17-(Math.max(40,Math.min(100,s[6]))-40)/60*14).toFixed(1)}" r="2.3" fill="${col}"/></svg>`;
 const bars=(s,col,label)=>{
  const cx=i=>18+i*(232/6),barTop=18,barBottom=88,py=v=>barBottom-(Math.max(40,Math.min(100,v))-40)/60*(barBottom-barTop);
  const bg=`<rect x="${(cx(6)-15).toFixed(1)}" y="10" width="30" height="${barBottom-10}" rx="5" fill="#f2f5f7"/>`;
  const bs=s.map((v,i)=>{const x=cx(i)-9,y=py(v),cl=v<70?'#e9771f':col;
   return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="18" height="${Math.max(4,barBottom-y).toFixed(1)}" rx="4" fill="${cl}"/><text x="${cx(i).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${cl}">${v}</text>`;}).join('');
  const ax=WD.map((w,i)=>`<text x="${cx(i).toFixed(1)}" y="${barBottom+14}" text-anchor="middle" font-size="8" fill="${i===6?'#33414f':'#9aa4b0'}">${w}</text><text x="${cx(i).toFixed(1)}" y="${barBottom+24}" text-anchor="middle" font-size="8" font-weight="${i===6?'700':'400'}" fill="${i===6?'#33414f':'#9aa4b0'}">${DT[i]}</text>`).join('');
  return `<svg class="hb-wk-svg" viewBox="0 0 268 116" role="img" aria-label="${esc(label)} 7-day trend, Jan 14 to Jan 20">${bg}${bs}${ax}</svg>`;
 };
 const mod=(k,label,val,body,tag)=>`<section class="hb-day-mod hb-wk-mod" data-mod="${k}">
  <button type="button" class="hb-day-mod-h" data-go="status-detail?type=${k}"><span class="hb-day-mod-ic ${k}">${icon(k==='recovery'?'health':k==='sleep'?'moon':k==='activity'?'paw':'chart')}</span><b>${esc(label)}</b>${tag?`<em class="hb-day-mod-tag">${esc(tag)}</em>`:''}<span class="hb-day-mod-r">${pill(val,k==='activity')}<b>${val}<small>/100</small></b></span></button>
  <div class="hb-day-mod-b">${body}</div>
 </section>`;
 const prow=(ic,name,val,s,delta,tone,col)=>`<div class="hb-wk-row"><div class="hb-wk-row-t"><span class="hb-day-ic"${col?` style="color:${col};background:${col}1a"`:''}>${icon(ic)}</span><b>${esc(name)}</b>${val?`<small>${esc(val)}</small>`:''}<i class="${tone||'flat'}">${esc(delta)}</i></div>${spark(s,col||'#4e96ba')}</div>`;
 const line=(ic,name,val)=>`<div class="hb-day-line"><span class="hb-day-ic">${icon(ic)}</span><span>${esc(name)}</span><small>${esc(val)}</small></div>`;
 const coverItems=[
  ...(c.house?[['home','Avg Time in House','11.0 h'],['moon','Avg Total Sleep',d.sleep],['clock','Avg Alone Time',d.alone]]:[]),
  ...(c.harness?[['paw','Avg Daily Steps',d.steps.toLocaleString('en-US')],['clock','Avg Active Time',d.active+' min'],['heart','Avg Resting SpO2',d.spo2+'%']]:[])
 ];
 const cover=`<section class="hb-card hb-day-cover"><div class="hb-card-head"><b>7-Day Coverage</b><small>Jan 14 – Jan 20</small></div><div class="hb-day-cover-g">${coverItems.map(([ic,l,v])=>`<div class="hb-day-cell"><span>${icon(ic)}${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}</div></section>`;
 /* 1. Readiness */
 const recS=ser(rec),recAvg=avg(recS);
 const readiness=mod('recovery','Readiness',recAvg,bars(recS,'#4c9a6b','Readiness')+
  m.parts.map((x,i)=>prow(x.ic,x.name,x.unit?x.val+' '+x.unit:`${avg(ser(x.score,i))}/100`,ser(x.score,i),x.delta,x.tone,colOf(x.name))).join(''),m.meta.badge);
 /* 2. Sleep */
 const sleepS=c.house?HB_SLEEP_VALUES.slice():ser(sleep),sleepAvg=avg(sleepS);
 const sleepBody=c.house
  ?hbWeekTrendCard()
   +prow('moon','Sleep Duration','8 h 36 min',ser(86,0),'↑ +18 min','good','#e9771f')
   +prow('clock','Sleep Continuity','3.6 wakings',ser(78,1),'↓ −1.4','good','#4e96ba')
   +prow('zap','Night Restlessness','Low',ser(86,2),'↓ −26%','good','#2e9b8e')
   +prow('moon','Deep Sleep',d.deep+'%',ser(82,3),'↑ +2%','good','#8b6fc4')
   +line('clock','Main Rest Period','22:18 – 07:00')
   +line('moon','Daytime Naps',hbRest(p)+' h 28 min (2 naps)')
  :bars(sleepS,'#e9771f','Sleep')+hbSleepMetrics(true)+hbSleepNeedCard();
 const sleepMod=mod('sleep','Sleep',sleepAvg,sleepBody,c.house?'':'Estimated');
 /* 3. Activity */
 const actS=ser(act),actAvg=avg(actS);
 const actBody=c.harness?bars(actS,'#4e96ba','Activity')+[
  ['paw','Steps Goal',d.steps.toLocaleString('en-US')+' / 10,000',Math.min(100,Math.round(d.steps/10000*100)),'↑ +8%','good','#3b82b8'],
  ['clock','Active Time Goal',d.active+' / 60 min',Math.min(100,Math.round(d.active/60*100)),'↑ +12%','good','#2e9b8e'],
  ['zap','Calories Goal',d.kcal.toLocaleString('en-US')+' / 1,200 kcal',Math.min(100,Math.round(d.kcal/1200*100)),'↑ +15%','good','#e9771f'],
  ['pin','Distance Goal','1.6 / 2.0 km',80,'→ Flat','flat','#8b6fc4'],
  ['paw','Joint Health','88 /100',88,'↑ +3','good','#c06c84'],
  ['heart','Resting SpO2 Goal',d.spo2+'% / ≥95%',d.spo2>=95?100:75,'→ Flat','flat','#c95353']
 ].map(([ic,name,val,sc,delta,tone,col],i)=>prow(ic,name,val,ser(sc,i),delta,tone,col)).join('')
  +`<div class="hb-day-sub">Daytime Safety & Training</div>`
  +line('geofence','Geofence',fd.rate+'% stay-in · '+fd.opens+' opens · '+alerts.length+' crossings')
  +line('calcheck','Training Records',tr?tr.score+' pts · '+tr.duration+' · Response '+tr.metrics[3]:'No training records yet')
  :'';
 /* 4. Mood */
 const moodS=ser(mood),moodAvg=avg(moodS);
 const moodParts=mm.parts.filter(x=>x.avail||(c.harness&&!c.house));
 const moodBody=bars(moodS,'#8b6fc4','Mood')+moodParts.map((x,i)=>prow(x.ic,x.name,
  x.id==='stress-index'?d.stress+'/100':x.id==='high-stress-ratio'?mm.hsr+'%':x.id==='vitality'?d.steps.toLocaleString('en-US')+' steps':`${avg(ser(x.score,i))}/100`,
  ser(x.score,i),x.delta,x.tone,x.col)).join('');
 const map={recovery:readiness,sleep:sleepMod,activity:c.harness?mod('activity','Activity',actAvg,actBody):null,mood:mod('mood','Mood',moodAvg,moodBody,mm.badge)};
 const order=c.house&&c.harness?['recovery','sleep','activity','mood']:c.house?['recovery','sleep','mood']:['recovery','activity','mood','sleep'];
 const tip=(cls,tx)=>`<div class="hb-insight-tip ${cls}"><i></i><span>${esc(tx)}</span></div>`;
 const tips=[];
 if(c.harness)tips.push(tip('g',`Keep daily steps at ${d.steps.toLocaleString('en-US')} and Active Time at ${d.active} min; maintain Resting SpO2 at ${d.spo2}%.`));
 if(c.house)tips.push(tip('o',`Bring alone time down from ${d.alone} to under 7 h, focusing on the afternoon.`));
 tips.push(tip('b',c.house?`Maintain avg sleep 8 h 36 min and Deep Sleep ${d.deep}%; keep a consistent bedtime.`:`Keep training response rate above 85% and reduce boundary crossings to ≤1.`));
 const scores=['Readiness '+recAvg,...(c.house?['Sleep '+sleepAvg]:[]),...(c.harness?['Activity '+actAvg]:[]),'Mood '+moodAvg];
 const scTx=scores.length>1?scores.slice(0,-1).join(', ')+' and '+scores[scores.length-1]:scores[0];
 const low=scores.some(s=>Number(s.split(' ')[1])<80);
 const sumTx=p.abnormal&&c.house
  ?`Weekly report for ${esc(p.name)} (Jan 14 – Jan 20): ${esc(scTx)} show mixed results, and resting heart rate stayed elevated at ${d.hr} bpm; reduce strenuous activity and keep monitoring.`
  :low
   ?`Weekly report for ${esc(p.name)} (Jan 14 – Jan 20): ${esc(scTx)} vary across the 7 days; check the module trends below.`
   :`Weekly report for ${esc(p.name)} (Jan 14 – Jan 20): ${esc(scTx)} are all in the Good range across the 7 days, with stable trends and no health alerts.`;
 const ai=`<section class="hb-insight"><p class="hb-insight-sum">${sumTx}</p><div class="hb-insight-tips">${tips.join('')}</div></section>`;
 const nav=hbNav('View Trend Analysis',c.house?'Sleep Trends · Vital Trends · Detailed Data':'SpO2 Trends · Detailed Data','trend-analysis','chart');
 return hbHeader('Weekly Health Report')+`<div class="hb-page"><div class="hb-week-range">Jan 14 – Jan 20 ${icon('arrow')}</div>${cover}${order.map(k=>map[k]).join('')}${ai}${nav}</div>`;
}
function hbReportHistory(){
 if(needPet())return needPet();
 const tab=view.hbReportTab||'daily';
 const seg=`<div class="hb-rh-tabs"><button type="button" class="${tab==='daily'?'active':''}" data-action="hb-report-tab" data-value="daily">Daily Reports</button><button type="button" class="${tab==='weekly'?'active':''}" data-action="hb-report-tab" data-value="weekly">Weekly Reports</button></div>`;
 const lvl=n=>n>=86?['Excellent','top']:n>=80?['Good','mid']:['Low','low'];
 const daily=[['Jan 20','Mon',HB_SLEEP_VALUES[6],'daily-sleep'],['Jan 19','Sun',HB_SLEEP_VALUES[5],'daily-sleep'],['Jan 18','Sat',HB_SLEEP_VALUES[4],'daily-sleep'],['Jan 17','Fri',HB_SLEEP_VALUES[3],'daily-sleep'],['Jan 16','Thu',HB_SLEEP_VALUES[2],'daily-sleep'],['Jan 15','Wed',HB_SLEEP_VALUES[1],'daily-sleep'],['Jan 14','Tue',HB_SLEEP_VALUES[0],'daily-sleep']];
 const weekly=[['Jan 14 – Jan 20','This week',86,'weekly-report'],['Jan 7 – Jan 13','Last week',83,'weekly-report'],['Dec 31 – Jan 6','Earlier',81,'weekly-report'],['Dec 24 – Dec 30','Earlier',84,'weekly-report']];
 const list=tab==='daily'?daily:weekly;
 const rows=list.map(r=>{const l=lvl(r[2]);return `<button type="button" class="hb-rh-row" data-go="${r[3]}"><span class="hb-rh-date"><b>${r[0]}</b><small>${r[1]}</small></span><span class="hb-rh-score"><b>${r[2]}</b><em>/100</em></span><em class="hb-rh-pill ${l[1]}">${l[0]}</em>${icon('arrow')}</button>`;}).join('');
 return hbHeader('Report History',false)+`<div class="hb-page">${seg}<div class="hb-rh-label">${tab==='daily'?'Last 7 days':'Last 4 weeks'}</div><div class="hb-card hb-rh-list">${rows}</div><div class="hb-rh-label">Earlier</div><button type="button" class="hb-card hb-rh-all" data-action="hb-report-all">${icon('calcheck')}<span class="grow">View all past reports</span>${icon('arrow')}</button></div>`;
}
function hbLineChart(values,labels,yMin,yMax,title){
 const w=300,h=140,x0=30,x1=w-8,y0=10,y1=h-24;
 const px=i=>(x0+i*(x1-x0)/(values.length-1)).toFixed(1);
 const py=v=>(y1-(v-yMin)/(yMax-yMin)*(y1-y0)).toFixed(1);
 const pts=values.map((v,i)=>`${px(i)},${py(v)}`).join(' ');
 const ticks=[0,1,2,3,4].map(i=>{const y=y0+i*(y1-y0)/4,v=yMax-i*(yMax-yMin)/4;return `<path d="M${x0} ${y.toFixed(1)}H${x1}" stroke="#eef1f4"/><text x="${x0-6}" y="${(y+3).toFixed(1)}" text-anchor="end" font-size="8" fill="#98a1ac">${Number.isInteger(v)?v:v.toFixed(1)}</text>`;}).join('');
 const xlabels=labels.map((l,i)=>`<text x="${px(i)}" y="${h-5}" text-anchor="middle" font-size="7" fill="#98a1ac">${l}</text>`).join('');
 return `<div class="hb-card hb-chart-card"><div class="hb-card-head"><b>${esc(title)}</b></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">${ticks}<polygon points="${x0},${y1} ${pts} ${x1},${y1}" fill="#fff1e3"/><polyline points="${pts}" fill="none" stroke="#e69035" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${values.map((v,i)=>`<circle cx="${px(i)}" cy="${py(v)}" r="2.4" fill="#fff" stroke="#e69035" stroke-width="1.5"/>`).join('')}${xlabels}</svg></div>`;
}
function hbTrend(){
 if(needPet())return needPet();
 const c=hbCap(pet());
 const vitals=[63,62,61,60,61,62,62],breath=[18,18,17,18,18,19,18],hrv=[70,72,71,68,72,74,72],spo2=[97,97,96,97,98,97,97];
 const sleepMin=[528,522,516,486,504,528,528];
 const segs=segments([['trend','Trend Analysis'],['detail','Detailed Data'],['history','Past Weekly Reports']],view.hbTrendTab||'trend','hb-trend-tab');
 const sleepTable=`<div class="hb-card hb-table"><div class="hb-card-head">${icon('moon')} <b>Sleep Data</b><small>Last 7 days</small></div><div class="hb-tr"><span>Date</span><span>Sleep Duration</span><span>Sleep</span><span>Rating</span></div>${HB_DAYS.map((d,i)=>`<div class="hb-tr"><span>${d}</span><span>${Math.floor(sleepMin[i]/60)} h ${String(sleepMin[i]%60).padStart(2,'0')} min</span><span>${HB_SLEEP_VALUES[i]}</span><span>${HB_SLEEP_VALUES[i]>=86?'Excellent':HB_SLEEP_VALUES[i]>=80?'Good':'Low'}</span></div>`).join('')}</div>`;
 const otherTable=c.house&&c.spo2
  ?`<div class="hb-card hb-table"><div class="hb-card-head">${icon('heart')} <b>Health Metrics</b><small>Sleep-period avg</small></div><div class="hb-tr hb-tr-5"><span>Date</span><span>Heart Rate</span><span>Breathing</span><span>HRV</span><span>SpO2</span></div>${HB_DAYS.map((d,i)=>`<div class="hb-tr hb-tr-5"><span>${d}</span><span>${vitals[i]}</span><span>${breath[i]}</span><span>${hrv[i]}</span><span>${spo2[i]}%</span></div>`).join('')}</div>`
  :c.house
   ?`<div class="hb-card hb-table"><div class="hb-card-head">${icon('heart')} <b>Health Metrics</b><small>Sleep-period avg</small></div><div class="hb-tr"><span>Date</span><span>Heart Rate</span><span>Breathing</span><span>HRV</span></div>${HB_DAYS.map((d,i)=>`<div class="hb-tr"><span>${d}</span><span>${vitals[i]}</span><span>${breath[i]}</span><span>${hrv[i]}</span></div>`).join('')}</div>`
   :c.spo2
    ?`<div class="hb-card hb-table"><div class="hb-card-head">${icon('heart')} <b>Health Metrics</b><small>Last 7 days</small></div><div class="hb-tr" style="grid-template-columns:repeat(2,1fr)"><span>Date</span><span>SpO2</span></div>${HB_DAYS.map((d,i)=>`<div class="hb-tr" style="grid-template-columns:repeat(2,1fr)"><span>${d}</span><span>${spo2[i]}%</span></div>`).join('')}</div>`
    :'';
 const detail=(c.house?sleepTable:'')+otherTable;
 const history=`<div class="hb-card"><b>Past Weekly Reports</b>${['1/7 – 1/13','12/31 – 1/6','12/24 – 12/30'].map(x=>`<div class="hb-list-row">${x}${icon('arrow')}</div>`).join('')}</div>`;
 const vitalOpts=[c.house?['hr','Resting HR']:null,c.house?['br','Breathing Rate']:null,c.house?['hrv','HRV']:null,c.spo2?['spo2','SpO2']:null].filter(Boolean);
 let vtab=view.hbVitalTab||'hr';
 if(!vitalOpts.some(o=>o[0]===vtab))vtab=vitalOpts.length?vitalOpts[0][0]:'hr';
 const vvals=vtab==='br'?breath:vtab==='hrv'?hrv:vtab==='spo2'?spo2:vitals;
 const vmin=vtab==='br'?15:vtab==='hrv'?60:vtab==='spo2'?90:50;
 const vmax=vtab==='br'?22:vtab==='hrv'?80:vtab==='spo2'?100:70;
 const stab=view.hbSleepTab||'score';
 const sleepTrend=c.house?`<div class="hb-trend-tabs"><span>${stab==='sleep'?'Sleep Duration Trends':'Sleep Trends'}</span><b>Weekly average: ${stab==='sleep'?'8 h 36 min':'86'}</b></div><div class="hb-trend-pills">${segments([['score','Sleep'],['sleep','Sleep Duration']],stab,'hb-sleep-tab')}</div>${stab==='sleep'?hbLineChart(sleepMin,HB_DAYS,470,550,''):hbLineChart(HB_SLEEP_VALUES,HB_DAYS,60,100,'')}`:'';
 const vitalTrend=vitalOpts.length?`<div class="hb-trend-tabs"><span>${c.house?'Vital Trends (sleep-period avg)':'SpO2 Trends (Last 7 days)'}</span></div><div class="hb-trend-pills">${segments(vitalOpts,vtab,'hb-vital-tab')}</div>${hbLineChart(vvals,HB_DAYS,vmin,vmax,'')}`:'';
 const advice=c.house
  ?`<p>${icon('check')} Keep a regular routine and moderate activity.</p><p>${icon('check')} Sleep dipped slightly after midweek activity increased; consider scheduling more rest after high-intensity activity.</p>`
  :`<p>${icon('check')} Keep a regular daytime activity and training rhythm.</p><p>${icon('check')} SpO2 fluctuated slightly after midweek activity increased; consider a gentler activity rhythm.</p>`;
 const body=(view.hbTrendTab||'trend')==='detail'?detail:(view.hbTrendTab==='history'?history:`${sleepTrend}${vitalTrend}<div class="hb-card hb-advice"><b>${icon('info')} Advice</b>${advice}</div><div class="hb-export">${action('download-report','Export PDF','secondary')}${navButton('vets','Share with vet','secondary')}</div>`);
 return hbHeader('Weekly Health Report')+`<div class="hb-page">${segs}${body}</div>`;
}
function health(){
 if(needPet())return needPet();
 return hbHealthHome();
}
function ai(){
 if(needPet())return needPet();
 const p=pet(),msgs=state.conversations[p.id]||[],at=view.aiAttach;
 const bubble=m=>`<div class="bubble ${m.role==='user'?'user':''}">${m.photo?`<img class="bubble-img" src="${esc(m.photo)}" alt="Attached photo">`:''}${m.attach?`<span class="bubble-chip">${icon(m.attachKind==='file'?'file':'dna')}${esc(m.attach)}</span>`:''}${m.text?esc(m.text):''}</div>`;
 const chip=at?`<div class="ai-chip-row"><span class="ai-chip">${at.kind==='photo'?`<img src="${esc(at.url)}" alt="">`:icon(at.kind==='file'?'file':'dna')}<span class="ai-chip-tx">${esc(at.label)}</span><button type="button" class="ai-chip-x" data-action="ai-detach" aria-label="Remove attachment">${icon('close')}</button></span></div>`:'';
 const reps=(state.geneticTests||[]).filter(g=>g.pet===p.id&&g.status==='ready').sort((a,b)=>String(b.reportAt||'').localeCompare(String(a.reportAt||'')));
 const rep=reps[0];
 const menu=view.aiMenu?`<div class="ai-attach-menu" role="menu" aria-label="Add to your question">${action('ai-pick-file',`${icon('file')}<span class="ai-attach-tx">Upload file<small>PDF, DOC, DOCX, TXT and more</small></span>`,'ai-attach-item')}${action('ai-pick-photo',`${icon('image')}<span class="ai-attach-tx">Upload photo<small>Choose from your album</small></span>`,'ai-attach-item')}${action('ai-pick-camera',`${icon('camera')}<span class="ai-attach-tx">Take a photo<small>Use the phone camera</small></span>`,'ai-attach-item')}${rep?action('ai-attach-report',`${icon('dna')}<span class="ai-attach-tx">DNA report<small>Kit ${esc(rep.kitId)}</small></span>`,'ai-attach-item',`data-id="${rep.id}"`):`<button type="button" class="ai-attach-item" disabled aria-disabled="true">${icon('dna')}<span class="ai-attach-tx">DNA report<small>No report ready yet</small></span></button>`}</div>`:'';
 return `<div class="cp-bar"><div class="chat-pet chat-pet-ai">${img(p.photo,'avatar',p.name)}<button type="button" class="cp-name" data-action="ai-pet" aria-haspopup="menu" aria-expanded="${view.aiPetMenu?'true':'false'}">${esc(p.name)}<svg class="cp-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><button type="button" class="cp-clear" data-action="clear-ai">Clear</button>${view.aiPetMenu?`<div class="cp-menu" role="menu" aria-label="Switch pet">${petOptions().map(([v,t])=>`<button type="button" class="cp-item${v===p.id?' on':''}" data-action="ai-pet-pick" data-id="${esc(v)}"><span>${esc(t)}</span>${v===p.id?icon('check'):''}</button>`).join('')}</div>`:''}</div></div><div class="chat-messages"><div class="bubble">Hi, I’m the AI butler for ${esc(p.name)}. ${param('prompt')==='sleep'?'Sleep was a little longer than recent days — let’s look at the trend together.':'Ask me about today’s activity, sleep or health.'}</div>${msgs.map(bubble).join('')}</div><div class="suggestions">${['How is today going?','Why the longer sleep?','Any care suggestions?'].map(t=>action('ai-suggest',esc(t),'',`data-text="${esc(t)}"`)).join('')}</div><div class="row between">${navButton('health','View health data')}${navButton('report','Full report')}${navButton('vets','Online vets')}</div>${form('ai',`${chip}${menu}<div class="chat-compose"><button type="button" class="chat-plus" data-action="ai-attach" aria-label="Add a file, photo or DNA report" aria-haspopup="menu" aria-expanded="${view.aiMenu?'true':'false'}">${icon('plus')}</button><input name="message" maxlength="500" placeholder="Ask about ${esc(p.name)}…" aria-label="AI message"><button type="submit" class="chat-send" aria-label="Send AI message">${icon('send')}</button></div><input type="file" accept="image/*" data-change="ai-photo" hidden><input type="file" accept=".pdf,.doc,.docx,.txt,.md,.csv,.rtf" data-change="ai-file" hidden><input type="file" accept="image/*" capture="environment" data-change="ai-camera" hidden>`,'').replace('<button class="primary" type="submit"></button>','')}`;
}
function postPhotos(p){const v=uploadedPhotos[p.id]||p.photos;return Array.isArray(v)?v:[];}
function postCard(p,detail=false){const a=author(p.author),photos=postPhotos(p),idx=detail?view.postImage%(photos.length||1):0;return `<article class="feed-post"><div class="post-head">${navButton(query('author',{id:a.id}),img(a.avatar,'avatar',a.name),'')}<button class="grow" data-go="${query('author',{id:a.id})}"><strong>${esc(a.name)}</strong><small>${esc(a.location)} · ${esc(p.time||'')}</small></button>${p.author!=='me'?action('follow',state.following.includes(a.id)?'Following':'Follow','text-btn',`data-id="${a.id}"`):''}</div><button class="post-photo" ${detail?'data-action="post-next"':`data-go="post?id=${esc(p.id)}"`} aria-label="${detail?'Next photo':'Open post'}">${img(photos[idx],'post-photo','Pet post photo')}</button>${detail&&photos.length>1?`<div class="row between muted" style="padding:8px 16px">${action('post-prev','← Previous','text-btn')}<span>${idx+1} / ${photos.length}</span>${action('post-next','Next →','text-btn')}</div>`:''}<div class="post-actions">${action('like',icon('paw'),'icon-btn '+(p.liked?'liked':''),`data-id="${p.id}" aria-label="${p.liked?'Unlike':'Like'}" aria-pressed="${p.liked}"`)}${action('bookmark',icon('star'),'icon-btn '+(p.saved?'saved':''),`data-id="${p.id}" aria-label="${p.saved?'Remove from favorites':'Add to favorites'}" aria-pressed="${p.saved}"`)}${action('share',icon('send'),'icon-btn',`data-id="${p.id}" aria-label="Share post"`)}${detail?'':'<span class="grow"></span>'+navButton('post?id='+p.id,icon('comment'),'icon-btn')}</div><div class="post-copy"><b>${((Number(p.likes)||0)+(p.liked?1:0)).toLocaleString()} likes</b><p><strong>${esc(a.name)}</strong> ${esc(p.body||'')}</p>${(p.tags||[]).map(t=>navButton('topic?tag='+encodeURIComponent(t),'#'+esc(t))).join(' ')}${!detail?`<p>${navButton('post?id='+p.id,'View all '+(p.comments||[]).length+' comments')}</p>`:''}</div></article>`;}
function discover(){const all=(state.posts||[]).filter(p=>p&&typeof p==='object');const decorated=all.map((p,i)=>({p,i,topic:discoverTopicOf(p,i)}));let list=decorated.filter(x=>view.feed!=='following'||(state.following||[]).includes(x.p.author));if(view.discoverTopic)list=list.filter(x=>x.topic===view.discoverTopic);const left=[],right=[];list.forEach((x,k)=>{(k%2?right:left).push(discoverCard(x.p,x.i,x.topic,k));});const grid=list.length?`<div class="ds-grid"><div class="ds-col">${left.join('')}</div><div class="ds-col">${right.join('')}</div></div>`:empty('No posts yet','Try another topic or share your first post.','publish','Create a post');return `${discoverSearchBar()}${discoverChipRow()}${grid}<div class="ds-no-result" hidden>No matching posts. Try another search.</div>${navButton('mall','Pet shop','secondary')}`;}
function cmtAvatar(n){const a=authors.find(x=>x.name===n),src=n===state.profile.name?(state.profile.avatar||'profile_avatar.jpg'):(a?a.avatar:null);return `<span class="cmt-ava">${src?img(src,'',''):esc(String(n||'?').slice(0,1).toUpperCase())}</span>`;}
function post(){const p=state.posts.find(p=>p.id===param('id'));if(!p)return empty('Post not found','It may have been deleted.','discover','Back to Discover');const rp=view.replyTo&&view.replyTo.post===p.id?view.replyTo:null,cs=p.comments||[];const roots=cs.map((c,i)=>({c,i})).filter(x=>x.c.parent==null);const list=roots.map(({c,i})=>{const kids=cs.map((k,j)=>({k,j})).filter(x=>x.k.parent===i);return `<div class="cmt-item${rp&&rp.index===i?' on':''}" data-action="cmt-reply" data-index="${i}" data-name="${esc(c.name)}" role="button" tabindex="0"><strong class="small-title">${esc(c.name)}</strong><p class="muted">${esc(c.text)}</p>${kids.length?`<div class="cmt-replies">${kids.map(({k,j})=>`<button type="button" class="cmt-reply${rp&&rp.index===j?' on':''}" data-action="cmt-reply" data-index="${j}" data-name="${esc(k.name)}" aria-label="Reply to ${esc(k.name)}">${cmtAvatar(k.name)}<span class="cmt-reply-body"><span class="cmt-reply-head"><b>${esc(k.replyTo||k.name)}</b>:</span> ${esc(k.text)}</span></button>`).join('')}</div>`:''}</div>`;}).join('');return `${postCard(p,true)}<h4>Comments · ${cs.length}</h4>${list}<form class="cmt-form" data-form="comment"><div class="cmt-box${rp?' replying':''}">${icon(rp?'comment':'edit')}<input class="cmt-input" name="comment" type="text" maxlength="500" placeholder="${rp?`Reply to ${esc(rp.name)}`:'Write a comment'}" aria-label="${rp?`Reply to ${esc(rp.name)}`:'Write a comment'}" required>${rp?`<button type="button" class="cmt-clear" data-action="cmt-cancel" aria-label="Cancel reply">${icon('close')}</button>`:''}<button class="cmt-send" type="submit" hidden>Post</button></div><p class="form-error" role="alert"></p></form>`;}
/* ===== Share post · generated card (2026-11-19) ===== */
const SHARE_STYLES=[['photo','Photo'],['paper','Paper'],['night','Night']];
const SHARE_STICKERS=[['','None'],['paw','Paw'],['heart','Heart'],['star','Star'],['dog','Dog'],['moon','Moon']];
const shFace=s=>s==='dog'?`<svg class="sh-face" viewBox="${FACES.dog.vb}" aria-hidden="true"><path d="${FACES.dog.d}"/></svg>`:icon(s);
function shareCard(p){
  const photos=postPhotos(p),style=view.shareStyle||'photo',st=view.shareSticker||'';
  const me=state.profile||{name:'Kevin',location:'San Francisco, CA'};
  return `<div class="sh-card sh-style-${style}">${img(photos[0]||'ins_p1.jpg','sh-photo','Post photo')}<span class="sh-veil"></span><span class="sh-brand">${img('home_logo.png','','MoonBack')}</span>${st?`<span class="sh-sticker">${shFace(st)}</span>`:''}<div class="sh-body"><p class="sh-quote">${esc(p.body||'')}</p><div class="sh-meta">${img(me.avatar||'profile_avatar.jpg','','')}<span><b>${esc(me.name)}</b><small>${esc(me.location||'')}</small></span></div></div></div>`;
}
function sharePage(){
  const p=state.posts.find(x=>x&&x.id===param('id'))||state.posts[0];
  if(!p)return empty('Nothing to share yet','Create a post first.','publish','Create a post');
  const style=view.shareStyle||'photo',st=view.shareSticker||'';
  return `<div class="sh-wrap"><div class="sh-stage">${shareCard(p)}</div><div class="sh-opt"><h4>Card style</h4><div class="sh-chips">${SHARE_STYLES.map(([v,l])=>`<button type="button" class="sh-chip${style===v?' on':''}" data-action="share-style" data-value="${v}" aria-pressed="${style===v}">${l}</button>`).join('')}</div></div><div class="sh-opt"><h4>Sticker</h4><div class="sh-stickers">${SHARE_STICKERS.map(([v,l])=>`<button type="button" class="sh-sticker-btn${st===v?' on':''}" data-action="share-sticker" data-value="${v}" aria-label="${l}" aria-pressed="${st===v}">${v?shFace(v):'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M5.6 5.6l12.8 12.8"/></svg>'}</button>`).join('')}</div></div><div class="sh-share"><div class="sh-share-row">${[['facebook','Facebook'],['instagram','Instagram'],['x','X'],['linkedin','LinkedIn'],['reddit','Reddit']].map(([k,l])=>`<button type="button" class="sh-app sh-${k}" data-action="share-social" data-value="${l}" aria-label="Share to ${l}">${brand(k)}<span>${l}</span></button>`).join('')}<button type="button" class="sh-app sh-save" data-action="share-save" aria-label="Save image">${brand('save','sh-dl')}<span>Save</span></button></div></div></div>`;
}
function authorPage(){const a=author(param('id'));if(a.id==='me')return profile();const posts=state.posts.filter(p=>p.author===a.id);const left=[],right=[];posts.forEach((p,i)=>{(i%2?right:left).push(discoverCard(p,i,discoverTopicOf(p,i),i));});const feed=posts.length?`<div class="up-feed"><div class="ds-grid">${right.length?`<div class="ds-col">${left.join('')}</div><div class="ds-col">${right.join('')}</div>`:`<div class="ds-col">${left.join('')}</div>`}</div></div>`:empty('No posts yet','This user has not shared anything.');return `<div class="up-card"><div class="up-head">${img(a.avatar,'up-avatar',a.name)}<span class="up-id"><b>${esc(a.name)}</b><span class="up-loc">${icon('pin')}${esc(a.location)}</span></span>${icon('arrow')}</div><h4 class="up-about">About me</h4><p class="up-bio">${esc(a.bio)}</p><div class="up-stats"><div><small>Posts</small><b>${posts.length}</b></div><div><small>Followers</small><b>${a.followers||0}</b></div></div></div>${feed}`;}
function postGrid(posts){return posts.length?`<div class="post-grid">${posts.map(p=>navButton('post?id='+p.id,img(postPhotos(p)[0]||'','','Open post'),'')).join('')}</div>`:empty('Nothing here yet','Share a post or like something you love.','discover','Explore community');}
function profile(){const p=state.profile||{},gts=state.geneticTests||[],gNew=gts.filter(t=>t&&t.unseen!==false).length,posts=(state.posts||[]).filter(x=>x&&(view.profileTab==='liked'?x.liked:x.author==='me'));return `<div class="ph-row"><button class="ph-ava" data-action="avatar-view" aria-label="View profile photo">${img(p.avatar||'profile_avatar.jpg','avatar lg',p.name)}</button><div class="grow"><div class="ph-name"><strong>${esc(p.name)}</strong><button class="ph-edit" data-go="personal" aria-label="Edit profile" title="Edit profile">${icon('edit')}</button></div><span class="muted ph-loc">${icon('pin')}${esc(p.location)}</span></div></div><button class="mb-entry" data-go="membership">${icon('crown')}<span class="grow">Upgrade / Renew Membership</span>${icon('arrow')}</button><button class="mb-entry" data-go="family">${icon('profile')}<span class="grow">My Family</span>${icon('arrow')}</button><h4>About me</h4><p class="muted">${esc(p.bio)}</p><div class="stat-row">${navButton('friends?kind=posts',`<small>Posts</small><b>${(state.posts||[]).filter(p=>p&&p.author==='me').length}</b>`,'')}${navButton('friends?kind=followers',`<small>Followers</small><b>46</b>`,'')}</div><button class="device-card pets-card" data-go="pets"><span class="grow"><b>My pets (${(state.pets||[]).length})</b></span>${(state.pets||[]).slice(0,3).map(p=>img(p.photo,'avatar',p.name)).join('')}${icon('arrow')}</button><button class="device-card" data-go="genetic?all=1"><span class="grow"><b>Genetic Test (${gts.length})${gNew?`<span class="gt-new">${gNew} new</span>`:''}</b></span>${icon('dna')}${icon('arrow')}</button><button class="device-card" data-go="training"><span class="grow"><b>Training records</b></span>${icon('chart')}${icon('arrow')}</button>${segments([['posts','Moments'],['liked','Liked']],view.profileTab,'profile-tab')}${postGrid(posts)}${navButton('publish','Share a moment','secondary')}${state.member?'':''}`;}
function pets(){return `${state.pets.map(p=>`<button class="device-card" data-go="pet-detail?id=${esc(p.id)}">${img(p.photo,'',p.name)}<span class="info"><b>${esc(p.name)}</b>${p.abnormal?'<span class="badge warn">High HR</span>':''}<small>${esc(p.type)} · ${esc(p.breed)}<br>${esc(p.weight)} kg</small></span>${icon('arrow')}</button>`).join('')||empty('No pets yet','Add a pet to start tracking.')}${navButton('pet-edit',icon('plus')+' Add Pet','primary')}`;}
const PET_ANGLES=[['front','Front'],['left','Left side'],['right','Right side'],['back','Back'],['top','Top'],['bottom','Bottom'],['leftDiag','Left diagonal'],['rightDiag','Right diagonal']];
const petPhotoSlots={};
/* ===== Add Pet wizard (2026-11-17) : 3 tabs = device / profile / photos ===== */
const BREED_PICKS=[
 ['Golden Retriever','home_pet_lucky.jpg','Large'],['Labrador Retriever','home_pet_milo.jpg','Large'],
 ['Dachshund','home_pet_coco.jpg','Small'],['Mixed Breed','lucky_b0.jpg','Medium']
];
const PET_WIZ_STEPS=[['1','Connect device'],['2','Pet profile'],['3','Photos']];
const HEALTH_ITEMS=[['healthHeart','Heart disease'],['healthEpilepsy','Epilepsy'],['healthNeuro','Neurological disorder'],['healthCardio','Severe cardiovascular problem'],['healthSurgery','Recent major surgery'],['healthAcute','Acute injury or illness'],['healthPregnancy','Pregnancy']];
function shockAdvice(){const d=wiz().draft;const flagged=HEALTH_ITEMS.some(([k])=>d[k]===true||d[k]==='yes')||String(d.healthOther||'').trim();return flagged?{risk:true,title:'Shock module · AI does not recommend',text:'A reported condition may raise the risk of static shock. Keep the module off and check with your vet before enabling it.'}:{risk:false,title:'Shock module · AI sees no risk flag',text:'No condition was reported. Enabling still requires the disclaimer in step ①.'};}
function wiz(){if(!view.petWiz)view.petWiz={step:1,editId:'',mode:'scan',deviceId:'',reassign:false,draft:{},newId:'',done:false,error:'',sizeFilter:'',shockModule:false};return view.petWiz;}
function newWiz(id){view.petWiz={step:1,editId:id||'',mode:'scan',deviceId:'',reassign:false,draft:{},newId:'',done:false,error:'',sizeFilter:'',shockModule:false};}
function syncPetDraft(){const w=wiz(),root=$('#app-content');if(!root)return;['name','type','breed','age','sex','weight','height','emotional','owner','contact','nextVax','healthOther'].forEach(k=>{const el=root.querySelector(`[name="${k}"]`);if(el)w.draft[k]=el.value;});}
function wizError(msg){const w=wiz();w.error=msg||'';const el=$('#pet-wiz-error');if(el){el.textContent=w.error;el.hidden=!w.error;}}
function petStepTabs(){const w=wiz();return `<div class="pw-steps">${PET_WIZ_STEPS.map(([n,t],i)=>`<button type="button" class="pw-step${w.step===i+1?' on':''}${w.step>i+1?' done':''}" data-action="pet-step" data-value="${i+1}" aria-current="${w.step===i+1}"><span class="pw-num">${w.step>i+1?'✓':n}</span><span>${t}</span></button>`).join('')}</div>`;}
function petWizDevice(){
 const w=wiz();
 const devOpts=state.devices.map(d=>`<option value="${esc(d.id)}" ${w.deviceId===d.id?'selected':''}>${esc(d.name)} · ${esc(d.serial||'')} · ${esc(d.pet?petName(d.pet):'Unassigned')}</option>`).join('');
 const selectedDev=state.devices.find(d=>d.id===w.deviceId);
 const devType=selectedDev?selectedDev.type:(w.scanType||'harness');
 const devImgHtml=(w.deviceId||w.scanType)?`<div class="bind-device-img">${img(devImg(devType),'',esc((types[devType]||types.harness)[0]))}</div>`:'';
 const scan=`<button type="button" class="pw-mode${w.mode==='scan'?' on':''}" data-action="pet-wiz-mode" data-value="scan"><span class="pw-mode-ic">${icon('camera')}</span><span class="pw-mode-tx"><b>Scan a device or genetic test box</b><small>Scan the QR code on the device or box</small></span><span class="pw-radio"></span></button>`
  +(w.mode==='scan'?`<div class="pw-scan-box">${devImgHtml}<div class="pw-scan-id">${w.deviceId?esc(w.deviceId):'No device or box scanned yet'}</div>${action('pet-wiz-scan','Scan QR code','secondary')}</div>`:'');
 const existing=`<button type="button" class="pw-mode${w.mode==='existing'?' on':''}" data-action="pet-wiz-mode" data-value="existing"><span class="pw-mode-ic">${icon('device')}</span><span class="pw-mode-tx"><b>Use an existing device</b><small>Pick one already added to your account</small></span><span class="pw-radio"></span></button>`
  +(w.mode==='existing'?`<label class="field pw-select"><select data-change="pet-wiz-device"><option value="">Choose a device…</option>${devOpts}</select></label>${w.deviceId?`<p class="pw-note">${icon('check')} ${w.reassign?'Owner will be changed to this pet on save.':'Device will be linked to this pet on save.'}</p>`:''}`:'');
 const skip=`<button type="button" class="pw-mode${w.mode==='skip'?' on':''}" data-action="pet-wiz-mode" data-value="skip"><span class="pw-mode-ic">${icon('clock')}</span><span class="pw-mode-tx"><b>I'll link a device later</b><small>You can add a device from the pet profile</small></span><span class="pw-radio"></span></button>`;
 const shockType=selectedDev?selectedDev.type:(w.scanType||'');
 const shock=w.deviceId&&shockType==='harness'?`<button type="button" class="pw-shock${w.shockModule?' on':''}" role="switch" aria-checked="${w.shockModule}" aria-label="Enable shock module" data-action="pet-wiz-shock"><span class="pw-shock-ic">${icon('zap')}</span><span class="pw-shock-tx"><b>Enable shock module</b><small>Optional · off by default</small></span><span class="pw-switch"><span></span></span></button>${w.shockModule?`<p class="pw-note">${icon('check')} Shock module will be enabled on this harness.</p>`:''}`:'';
 return `<div class="pw-pane"><p class="pw-intro">Link a Smart Harness now, or skip and do it later.</p>${scan}${existing}${shock}${skip}</div>`;
}
function petWizShock(){
 const w=wiz();
 if(w.shockModule){w.shockModule=false;render(true);toast('Shock module turned off');return;}
 modal('Shock module · Disclaimer','','I agree · Enable',()=>{const cw=wiz();cw.shockModule=true;render(true);toast('Shock module enabled');},`<div class="pw-disclaimer">
  <p><b>Static shock is a last-resort warning.</b> Use it only inside a defined fence, after sound and vibration cues have failed.</p>
  <p>Start at the lowest effective level. Stay with your pet, and stop immediately if it shows fear, pain or distress.</p>
  <p>I accept responsibility for enabling this module and for following local rules and veterinary guidance. MoonBack cannot guarantee against injury or misuse.</p>
 </div>`);
}
function petWizInfo(){
 const w=wiz(),d=w.draft,p=state.pets.find(x=>x.id===w.editId)||{};
 const val=k=>esc(d[k]!=null&&d[k]!==''?d[k]:(p[k]!=null?p[k]:''));
 const inp=(n,ph,type='text',extra='')=>`<input name="${n}" type="${type}" value="${val(n)}" placeholder="${esc(ph)}" ${extra}>`;
 const cell=(label,body)=>`<div class="pe-cell"><span class="pe-label">${label}</span><div class="pe-input">${body}</div></div>`;
 const unit=u=>`<span class="pe-unit">${u}</span>`;
 const sizeBtn=`<div class="pw-size-filter"><span class="pe-label">Filter by size</span>${['Small','Medium','Large'].map(sz=>`<button type="button" class="pw-size-btn${w.sizeFilter===sz?' on':''}" data-action="pet-wiz-size" data-value="${esc(sz)}">${esc(sz)}</button>`).join('')}</div>`;
 const breed=`<div class="pw-breed"><span class="pe-label">Dog breed · pick a photo</span><div class="pw-breed-row">${BREED_PICKS.filter(([, ,sz])=>!w.sizeFilter||sz===w.sizeFilter).map(([n,src])=>`<button type="button" class="pw-breed-card${d.breed===n?' on':''}" data-action="pet-wiz-breed" data-value="${esc(n)}">${img(src,'',n)}<span>${esc(n)}</span></button>`).join('')}</div></div>`;
 const grid=`<div class="pe-grid">
  ${cell('Pet name',inp('name','Enter pet name','text','maxlength="30"'))}
  ${cell('Type',`<select name="type"><option value="Dog" selected>Dog</option></select>`)}
  ${cell('Breed',inp('breed','Enter breed','text','maxlength="50"'))}
  ${cell('Age',inp('age','Enter age','number','min="0" max="30" step="1"')+unit('yrs'))}
  ${cell('Sex',`<select name="sex"><option value="Male" ${(d.sex||p.sex||'Male')!=='Female'?'selected':''}>Male</option><option value="Female" ${(d.sex||p.sex)==='Female'?'selected':''}>Female</option></select>`)}
  ${cell('Weight',inp('weight','Enter weight','number','min="0.1" max="150" step="0.1"')+unit('kg'))}
  ${cell('Height',inp('height','Enter height','number','min="1" max="200" step="0.1"')+unit('cm'))}
  ${cell('Emotional history',inp('emotional','e.g. Neutered','text','maxlength="60"'))}
  ${cell('Owner',inp('owner','Enter owner name','text','maxlength="40"'))}
  ${cell('Contact',inp('contact','Mobile number','tel','maxlength="20"'))}
  ${cell('Next vaccination',inp('nextVax','','date'))}
 </div>`;
 const healthRows=HEALTH_ITEMS.map(([k,l])=>{const yes=d[k]===true||d[k]==='yes',no=d[k]===false||d[k]==='no';return `<div class="pw-health-row"><span>${l}</span><span class="pw-yn"><button type="button" data-action="pet-health" data-key="${k}" data-value="yes" aria-pressed="${yes}">Yes</button><button type="button" data-action="pet-health" data-key="${k}" data-value="no" aria-pressed="${no}">No</button></span></div>`;}).join('');
 const adv=shockAdvice();
 const health=`<div class="pw-health"><h3>Health conditions</h3><p class="pw-health-desc">To keep your pet safe, we collect past health and disease information to assess whether your pet can safely use our device.</p><div class="pw-health-list">${healthRows}<label class="pw-health-other"><span>Other condition</span><input name="healthOther" type="text" maxlength="120" placeholder="Describe any other condition" value="${val('healthOther')}"></label></div><div class="pw-ai${adv.risk?' risk':''}"><span class="pw-ai-ic">${icon(adv.risk?'alert':'check')}</span><span class="grow"><b>Allow shock module · AI advice</b><b class="pw-ai-title">${adv.title}</b><small>${adv.text}</small></span></div></div>`;
 return `<div class="pw-pane">${sizeBtn}${breed}${grid}${health}</div>`;
}
function petWizPhotos(){
 const cam=`<svg class="pe-cam-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`;
 return `<div class="pw-pane"><div class="pe-photos"><h3>Pet photos</h3><p>Upload at least 8 photos from different angles</p>
  <div class="pe-photo-grid">${PET_ANGLES.map((a,i)=>`<div class="pe-slot-wrap"><label class="pe-slot"><input type="file" accept="image/*" data-change="pet-photo" data-index="${i}" hidden>${petPhotoSlots[i]?`<img class="pe-slot-img" src="${petPhotoSlots[i]}" alt="${a[1]}">`:cam}</label><span class="pe-slot-label">${a[1]}</span></div>`).join('')}</div>
 </div></div>`;
}
function petWizDone(){
 const w=wiz(),p=state.pets.find(x=>x.id===w.newId||x.id===w.editId);
 return `<div class="pw-done"><div class="pw-done-ic">${icon('check')}</div><h2 class="serif">All set!</h2><p class="muted">${esc(p?p.name:'Your pet')} is ready to explore MoonBack with you.</p>${action('pet-wiz-home','Go to Home','primary')}</div>`;
}
function petEdit(){
 const w=wiz();
 if(w.done)return petWizDone();
 const body=w.step===1?petWizDevice():w.step===2?petWizInfo():petWizPhotos();
 const back=w.step>1?action('pet-wiz-back','Back','secondary'):'';
 const next=action('pet-wiz-next',w.step===3?'Save & Finish':(w.step===1?'Next: Pet profile':'Next: Photos'),'primary');
 return `${petStepTabs()}${body}<p class="form-error" id="pet-wiz-error" role="alert" ${w.error?'':'hidden'}>${esc(w.error||'')}</p><div class="pw-actions">${back}${next}</div>`;
}
/* ===== Bind device: first-time setup for a new user (scan → pet profile → photos → home) ===== */
const BIND_STEPS=[['1','Scan product'],['2','Pet profile'],['3','Photos']];
function bindWiz(){if(!view.bindWiz)view.bindWiz={step:1,scanId:'',sn:'',bound:false,deviceId:'',petId:'',draft:{},error:'',done:false};return view.bindWiz;}
function newBind(){Object.keys(petPhotoSlots).forEach(k=>{try{URL.revokeObjectURL(petPhotoSlots[k]);}catch(e){}delete petPhotoSlots[k];});view.bindWiz={step:1,scanId:'',sn:'',bound:false,deviceId:'',petId:'',draft:{},error:'',done:false};}
function syncBindDraft(){const w=bindWiz(),root=$('#app-content');if(!root)return;['name','type','breed','sex','weight','age','height','emotional','owner','contact','nextVax'].forEach(k=>{const el=root.querySelector(`[name="${k}"]`);if(el)w.draft[k]=el.value;});}
function bindError(msg){const w=bindWiz();w.error=msg||'';const el=$('#pet-wiz-error');if(el){el.textContent=w.error;el.hidden=!w.error;}}
function bindStepTabs(){const w=bindWiz();return `<div class="pw-steps">${BIND_STEPS.map(([n,t],i)=>`<button type="button" class="pw-step${w.step===i+1?' on':''}${w.step>i+1?' done':''}" data-action="bind-step" data-value="${i+1}" aria-current="${w.step===i+1}"><span class="pw-num">${w.step>i+1?'✓':n}</span><span>${t}</span></button>`).join('')}</div>`;}
function bindPaneScan(){
 const w=bindWiz();
 const type=w.bindType||'harness',tName=(types[type]||types.harness)[0];
 const result=w.scanId?`<div class="bind-result">${img(devImg(type),'','')}<div class="bind-result-meta"><b>${esc(tName)}</b><small>SN · ${esc(w.scanId)}</small></div><button type="button" class="pw-chg" data-action="bind-rescan">Change</button></div>`:'';
 return `<div class="pw-pane"><p class="pw-intro">Scan the QR code on the product box, or enter the SN code printed on the label, to bind the product to your MoonBack account. Smart Harness, Smart House and Genetic Test kits are all supported.</p>
  <div class="pw-scan-box"><button type="button" class="pw-scan-btn" data-action="bind-scan">${icon('camera')} Scan QR code</button><div class="pw-sn-row"><input id="bind-sn" type="text" inputmode="numeric" autocomplete="off" placeholder="Enter SN code" value="${esc(w.sn||'')}"><button type="button" class="pw-sn-ok" data-action="bind-sn-confirm">Confirm</button></div></div>
  ${result}
  <p class="muted" style="margin:0 0 14px"><button type="button" class="link" data-go="mall" style="color:#c95353;font-size:12px;padding:0;border:0;background:none;text-decoration:none;text-align:left">Don\'t have a MoonBack product? Shop now &gt;</button></p></div>`;
}
function bindPaneBind(){
 const w=bindWiz();
 const devImgHtml=`<div class="bind-device-img">${img(devImg(w.bindType||'harness'),'',esc((types[w.bindType||'harness']||types.harness)[0]))}</div>`;
 return `<div class="pw-pane"><p class="pw-intro">Bind the scanned product to your MoonBack account. It will show up in My Devices once confirmed.</p>
  <div class="pw-scan-box">${devImgHtml}<div class="pw-scan-id">${w.scanId?esc(w.scanId):'—'}</div><p class="muted" style="margin:6px 0 0">Product: ${esc((types[w.bindType||'harness']||types.harness)[0])} · Model 001</p></div>
  <div class="pw-actions" style="justify-content:flex-start">${action('bind-bind','Bind to account','primary')}</div></div>`;
}
function bindPanePet(){
 const w=bindWiz(),d=w.draft,isCat=(d.type||'Dog')==='Cat';
 const val=k=>esc(d[k]!=null&&d[k]!==''?d[k]:'');
 const inp=(n,ph,type,extra='')=>`<input name="${n}" type="${type}" value="${val(n)}" placeholder="${esc(ph)}" ${extra}>`;
 const cell=(label,body,req)=>`<div class="pe-cell"><span class="pe-label">${label}${req?'<i class="req">*</i>':''}</span><div class="pe-input">${body}</div></div>`;
 const unit=u=>`<span class="pe-unit">${u}</span>`;
 const typeRow=`<div class="pw-type-row"><span class="pe-label">Type<i class="req">*</i></span><select name="type" data-change="bind-type" aria-label="Pet type"><option value="Dog" ${!isCat?'selected':''}>Dog</option><option value="Cat" ${isCat?'selected':''}>Cat</option></select></div>`;
 const sizeBtn=isCat?'':`<div class="pw-size-filter"><span class="pe-label">Filter by size</span>${['Small','Medium','Large'].map(sz=>`<button type="button" class="pw-size-btn${w.sizeFilter===sz?' on':''}" data-action="bind-size" data-value="${esc(sz)}">${esc(sz)}</button>`).join('')}</div>`;
 const breed=isCat
  ?`<div class="pw-breed"><span class="pe-label">Cat breed<i class="req">*</i></span><p class="muted" style="font-size:11px;margin:6px 0 0">Cat breed photos are not available yet — type the breed below.</p></div>`
  :`<div class="pw-breed"><span class="pe-label">Dog breed · pick a photo<i class="req">*</i></span><div class="pw-breed-row">${BREED_PICKS.filter(([, ,sz])=>!w.sizeFilter||sz===w.sizeFilter).map(([n,src])=>`<button type="button" class="pw-breed-card${d.breed===n?' on':''}" data-action="bind-breed" data-value="${esc(n)}">${img(src,'',n)}<span>${esc(n)}</span></button>`).join('')}</div></div>`;
 const grid=`<div class="pe-grid">
  ${cell('Pet name',inp('name','Enter pet name','text','maxlength="30"'),1)}
  ${cell('Breed',inp('breed','Enter breed','text','maxlength="50"'),1)}
  ${cell('Age',inp('age','Enter age','number','min="0" max="30" step="1"')+unit('yrs'),1)}
  ${cell('Sex',`<select name="sex"><option value="Male" ${(d.sex||'Male')!=='Female'?'selected':''}>Male</option><option value="Female" ${(d.sex||'')==='Female'?'selected':''}>Female</option></select>`,1)}
  ${cell('Weight',inp('weight','Enter weight','number','min="0.1" max="150" step="0.1"')+unit('kg'),1)}
  ${cell('Height',inp('height','Enter height','number','min="1" max="200" step="0.1"')+unit('cm'),1)}
  ${cell('Emotional history',inp('emotional','e.g. Neutered','text','maxlength="60"'))}
  ${cell('Owner',inp('owner','Enter owner name','text','maxlength="40"'))}
  ${cell('Contact',inp('contact','Mobile number','tel','maxlength="20"'))}
  ${cell('Next vaccination',inp('nextVax','','date'))}
 </div>`;
 return `<div class="pw-pane">${typeRow}${sizeBtn}${breed}${grid}</div>`;
}
function bindPanePhotos(){
 const plus=`<svg class="pe-plus-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
 const slots=Object.keys(petPhotoSlots).map(Number).sort((x,y)=>x-y);
 const n=slots.length;
 const thumbs=slots.map(i=>`<div class="pe-thumb"><img src="${petPhotoSlots[i]}" alt="Pet photo ${i+1}"><button type="button" class="pe-thumb-x" data-action="bind-photo-remove" data-value="${i}" aria-label="Remove photo">×</button></div>`).join('');
 const add=n<12?`<label class="pe-upload"><input type="file" accept="image/*" multiple data-change="bind-photos-add" hidden>${plus}<span>Add photo</span></label>`:'';
 return `<div class="pw-pane"><div class="pe-photos"><h3>Pet photos</h3><p>Optional — up to 12 photos. Any angle is fine; they help build your pet's profile.</p>
  <div class="pe-photo-grid pe-up-grid">${thumbs}${add}</div>
  <p class="muted" style="margin:8px 0 0">${n}/12 uploaded</p></div></div>`;
}
function bindPaneDone(){
 const w=bindWiz(),p=state.pets.find(x=>x.id===w.petId);
 return `<div class="pw-done"><div class="pw-done-ic">${icon('check')}</div><h2 class="serif">Congratulations!</h2><p class="muted">Your product is bound successfully${p?' — '+esc(p.name)+' has been added to your pets':''}.</p><p class="muted" style="margin:10px 0 0">Redirecting to Home in <b id="bind-done-cd">5</b>s…</p>${action('bind-home','Go to Home','primary')}</div>`;
}
function startBindDoneCountdown(){
 clearInterval(bindDoneTimer);
 view.bindDone=5;
 bindDoneTimer=setInterval(()=>{
  view.bindDone=(view.bindDone||1)-1;
  const el=document.getElementById('bind-done-cd');
  if(el)el.textContent=String(Math.max(view.bindDone,1));
  if(view.bindDone<=0){clearInterval(bindDoneTimer);bindDoneTimer=null;view.bindWiz=null;go('home');toast('Setup complete — welcome to MoonBack!');}
 },1000);
}
function setupChoice(){
 const card=(ic,title,desc,route,alt)=>`<button class="setup-card" data-go="${route}">
  <span class="setup-ic${alt?' alt':''}">${icon(ic)}</span>
  <span class="setup-info"><b>${esc(title)}</b><small>${esc(desc)}</small></span>
  <span class="setup-arrow">${icon('arrow')}</span>
 </button>`;
 return `<div class="setup-wrap">
  <div class="setup-hero"><span class="setup-tag">WELCOME TO MOONBACK</span><h2>How would you like to start?</h2><p>Connect your own device, or join a family that already shares pets and devices.</p></div>
  ${card('device','Bind a device','Scan the QR code or enter the SN to set up a Smart Harness or Smart House.','device-bind')}
  ${card('home','Join a family','Enter an invite code or scan a QR code to join a family.','family-join',true)}
  <p class="setup-note">You can join or create a family later in My Family.</p>
 </div>`;
}
function deviceBind(){
 const w=bindWiz();
 if(w.done)return bindPaneDone();
 const body=w.step===1?bindPaneScan():w.step===2?bindPanePet():bindPanePhotos();
 const back=w.step>1?action('bind-back','Back','secondary'):'';
 const next=w.step<3?action('bind-next',w.step===1?'Next: Pet profile':'Next: Photos','primary'):action('bind-next','Finish setup','primary');
 return `${bindStepTabs()}${body}<p class="form-error" id="pet-wiz-error" role="alert" ${w.error?'':'hidden'}>${esc(w.error||'')}</p><div class="pw-actions">${back}${next}</div>`;
}
function petDetail(){const p=state.pets.find(p=>p.id===param('id'))||pet();if(!p)return needPet();return `<div class="center">${img(p.photo,'avatar lg',p.name)}<h2 class="serif">${esc(p.name)}</h2><p class="muted">${esc(p.type)} · ${esc(p.breed)} · ${esc(p.sex)}</p></div>${p.abnormal?anomalyBanner(p):''}<div class="card"><div class="list-row"><span class="grow">Date of birth</span>${esc(p.birth)}</div><div class="list-row"><span class="grow">Weight</span>${p.weight} kg</div></div>${navButton('pet-edit?id='+p.id,'Edit pet profile','secondary')}${row('Health analysis','health','health')}${row('Events','events','clock')}${row('Genetic Test','genetic','dna')}${row('Feeding plan','feeding','food')}${heading('Linked devices','device-add','Add device')}${state.devices.filter(d=>d.pet===p.id||(!d.pet&&d.type==='camera')).map(deviceCard).join('')||'<p class="muted">No devices linked yet.</p>'}${action('delete-pet',icon('trash')+' Delete pet','danger',`data-id="${p.id}"`)}`;}
function devices(){const ds=state.devices.filter(d=>view.deviceFilter==='all'||d.type===view.deviceFilter);return `${segments([['all','All Devices'],['harness','Harness'],['house','House']],view.deviceFilter,'device-filter')}${ds.map(deviceCard).join('')||empty('No devices yet','Add a device to try the pairing flow.')}${navButton('device-add',icon('plus')+' Add device','primary')}`;}
function deviceAdd(){return `${form('device',selectField('Device type','type',Object.entries(types).map(([k,v])=>[k,v[0]]),'harness')+field('Device name','name','','text','required maxlength="40" placeholder="e.g. Smart Harness"')+field('Device serial','serial','MB-'+String(Date.now()).slice(-6),'text','required maxlength="50"')+selectField('Linked pet','pet',petOptions(true),pet()?.id||''),'Finish pairing')}`;}
function deviceDetail(){const d=state.devices.find(d=>d.id===param('id'));if(!d)return empty('Device not found','It may have been unpaired.','devices','Back to devices');return `<div class="center">${img(devImg(d.type),'avatar lg',d.name)}<h3 class="serif">${esc(d.name)}</h3><span class="badge ${d.online?'':'offline'}">${d.online?'● Online':'● Offline'}</span></div><div class="card"><div class="list-row"><span class="grow">Device serial</span><small>${esc(d.serial)}</small></div><div class="list-row"><span class="grow">Battery</span>${d.battery}%</div>${d.type==='harness'?`<div class="list-row"><span class="grow">Shock module</span>${d.shockEnabled?'Enabled':'Not enabled'}</div>`:''}<label class="list-row"><span class="grow">Online status</span><input class="toggle" type="checkbox" data-change="device-online" data-id="${d.id}" ${d.online?'checked':''} aria-label="Device online status"></label></div>${selectField('Linked pet','pet',petOptions(true),d.pet,`data-change="device-pet" data-id="${d.id}"`)}${d.type==='harness'?row('Geofence','fence','fence')+row('Location history','trajectory','pin'):''}${row('View health data','health','health')}${row('Firmware update','firmware?id='+d.id,'refresh')}${action('unbind-device','Unpair','danger',`data-id="${d.id}"`)}`;}
function monitor(){const cams=state.devices.filter(d=>d.type==='camera'),d=cams.find(d=>d.id===param('camera',view.camera))||cams[0];if(!d)return empty('No devices available','This release has no live camera support.','devices','Back to devices');view.camera=d.id;return `<div class="row between" style="margin-bottom:12px"><b class="small-title">Live footage</b><select aria-label="Select device" data-change="camera" style="max-width:150px;border:0;background:none;color:var(--blue);font-size:11px">${cams.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="live ${d.online?'':'offline'} ${view.overlay?'overlay':''}">${img('remote_live_room.jpg','','Live footage')}<span class="live-label">● Live</span><span class="live-bottom">${esc(d.name)} · 640P · ${d.battery}%</span></div><div class="live-controls">${action('listen',icon('volume')+'Listen',''+(view.listen?'active':''),`aria-pressed="${view.listen}"`)}${action('talk',icon('mic')+'Talk',view.talk?'active':'',`aria-pressed="${view.talk}"`)}${action('sound',icon('play')+'Play Sound','')}</div>${petStrip(false)}${heading('AI Wellness Snapshot')}<div class="metric-grid">${[['Toileting','Normal'],['Body Condition','Normal'],['Mood','Relaxed'],['Coat','Healthy']].map(([k,v])=>`<div class="metric"><span class="label">${k}</span><b style="font-size:17px">${d.online&&pet()?v:'--'}</b><span class="muted">${esc(pet()?.name||'No pet selected')}</span></div>`).join('')}</div>${row('Pet Language Converter','translation','mic')}<label class="list-row"><span class="grow">Show detection box</span><input class="toggle" type="checkbox" data-change="overlay" ${view.overlay?'checked':''} aria-label="Show detection box"></label><div class="card"><h4>Detection events</h4><p class="muted">${d.online?'09:41 · Milo detected · Living Room<br>09:38 · Resting · Lucky':'Device offline · no detection events'}</p></div>${navButton('devices','Return to Select Camera','secondary')}${navButton('device-detail?id='+d.id,'Camera device details','secondary')}`;}
function transArt(kind){const f=FACES[kind==='Cat'?'cat':'dog'];return `<svg class="trans-art" viewBox="0 0 180 104" aria-hidden="true"><rect x="0" y="4" width="180" height="96" rx="20" fill="#FBF3EC"/><svg x="30" y="37" width="44" height="44" viewBox="${f.vb}"><path d="${f.d}" fill="#E7A97F"/></svg><g stroke="#E08A4C" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"><path d="M82 52a9 9 0 0 1 0 16"/><path d="M90 47a15 15 0 0 1 0 26"/><path d="M98 42a21 21 0 0 1 0 36"/></g><g><rect x="122" y="36" width="17" height="27" rx="8.5" fill="#D9762F"/><path d="M116 53a14.5 14.5 0 0 0 29 0" stroke="#D9762F" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M130 68v9M121 77h18" stroke="#D9762F" stroke-width="2.8" stroke-linecap="round"/></g></svg>`;}
function showTransPerm(){view.translationPerm=true;modal('Microphone Access','MoonBack listens only while you record, to capture your pet’s sound for this playful interpretation. This demo never uploads or stores any audio.','Allow Microphone',transBegin);const pel=document.querySelector('#modal-layer .modal');if(pel)pel.classList.add('warm');}
function transStopLive(){clearInterval(transLiveTimer);transLiveTimer=null;}
function transBegin(){
 clearInterval(operationTimer);transStopLive();
 view.recording=true;view.translationStage='recording';view.translationResult='';view.transText='';render(true);
 const parts=view.translationDirection==='pet-human'?['Woof! ','I want to go ','outside with you.']:['Hey buddy, ','did you have ','a good walk ','today?'];
 let i=0;
 transLiveTimer=setInterval(()=>{
  if(current.page!=='translation'||!view.recording){transStopLive();return;}
  if(i>=parts.length){transStopLive();return;}
  view.transText=(view.transText||'')+parts[i++];
  const el=$('#app-content [name="transText"]');if(el){el.value=view.transText;el.scrollTop=el.scrollHeight;}
 },650);
}
function transSaveSound(i){
 const t=state.translations[i];if(!t||t.soundId)return;
 modal('Set sound title','',null,null,`<label class="field">Sound title<input id="trans-sound-name" maxlength="40" value="${esc(t.direction||'')}" placeholder="e.g. Walk reminder"></label><p class="muted">After saving, you can use it as a voice alert for geofences.</p>`,'Cancel',action('trans-sound-save','Save','primary',`data-i="${i}"`));
}
function translation(){
 const st=view.translationStage||'idle';
 const busy=st==='analyzing'||st==='generating';
 const tdir=t=>((view.transDir&&view.transDir[t])||'human-pet');
 const cur=view.translationType==='Cat'?'Cat':'Dog';
 const humanPet=tdir(cur)==='human-pet';
 const petKind=cur.toLowerCase();
 const dirKey=humanPet?`human-${petKind}`:`${petKind}-human`;
 const pair=humanPet?transPair('user',petKind):transPair(petKind,'user');
 const petFace={Dog:'dog',Cat:'cat'};
 const humanSide=()=>`<span class="tm-side human" role="img" aria-label="Human"><span class="tm-ico">${face('user')}</span></span>`;
 const petSide=()=>`<button class="tm-side pet${cur==='Cat'?' cat':''}" data-action="translation-type" aria-label="Switch between Dog and Cat"><span class="tm-ico">${face(petFace[cur])}</span><span class="tm-alt" aria-hidden="true">${face(cur==='Dog'?'cat':'dog')}</span></button>`;
 const modeBar=`<div class="trans-mode${view.swapPulse?' morph':''}" aria-label="Translation mode">${humanPet?humanSide():petSide()}<button class="tm-swap${humanPet?'':' flip'}" data-action="trans-flip" aria-label="Flip translation direction"><svg class="tm-arrow top" viewBox="0 0 24 10" aria-hidden="true"><path d="M2 5h18m-5-4 5 4-5 4"/></svg><svg class="tm-arrow bottom" viewBox="0 0 24 10" aria-hidden="true"><path d="M22 5H4m5-4L4 5l5 4"/></svg></button>${humanPet?petSide():humanSide()}</div>`;
 const typeBar=humanPet?`<div class="trans-typed"><textarea name="transText" maxlength="180" placeholder="You can also type directly…" aria-label="Type a message">${esc(view.transText||'')}</textarea><button class="trans-type-send" data-action="trans-type-send" aria-label="Translate typed text">${icon('send')}Translate</button></div>`:'';
 const hint=st==='recording'?'Recording... tap to stop':st==='analyzing'?'Analyzing audio...':st==='generating'?'Generating interpretation...':st==='nosound'?'No sound detected, please try again':st==='error'?'Translation failed, check microphone permission':'Tap to Start Recording';
 const bars=[38,62,86,54,96,70,44,82,58].map((h,k)=>`<i style="--d:${(k*0.1).toFixed(2)}s;--h:${h}%"></i>`).join('');
 return `<div class="trans">
  <span class="trans-wash" aria-hidden="true"></span>
  <span class="trans-orn trans-orn-a" aria-hidden="true">${icon('paw')}</span>
  <span class="trans-orn trans-orn-b" aria-hidden="true">${icon('paw')}</span>
  <div class="trans-group">${modeBar}${typeBar}</div>
  <div class="trans-stage">
   <button class="trans-mic${st==='recording'?' rec':''}${busy?' busy':''}" data-action="record" aria-label="${st==='recording'?'Stop recording':'Start recording'}"><span class="trans-halo"></span>${icon('mic')}<span class="trans-mic-paw">${icon('paw')}</span></button>
   <div class="trans-wave${st==='recording'?' on':''}" aria-hidden="true">${bars}</div>
   <p class="trans-hint${st==='nosound'||st==='error'?' err':''}">${hint}</p>
  </div>
  ${st==='done'&&view.translationResult?`<div class="trans-result dir-${dirKey}"><div class="trans-result-top">${pair}<button class="trans-play" data-action="translation-play" aria-label="Play audio">${icon('play')}</button></div><p class="trans-result-text">${esc(view.translationResult)}</p></div>`:''}
  <div class="trans-hist-head"><h3>Translation history</h3>${state.translations.length?`<button class="trans-clear" data-action="translation-clear">Clear</button>`:''}</div>
  ${state.translations.length?state.translations.map((t,k)=>`<div class="trans-item dir-${transKey(t)}"><div class="trans-item-top">${transTagFor(t)}<div class="trans-item-meta"><small>${esc(t.time)}</small><button class="danger" data-action="translation-delete" data-value="${k}" aria-label="Delete translation">${icon('trash')}</button></div></div><p class="trans-item-text">${esc(t.text)}</p><div class="trans-item-actions"><button data-action="translation-play">${icon('play')}Play</button>${t.soundId?`<span class="link saved" aria-disabled="true">${icon('check')}Saved</span>`:`<button class="link" data-action="trans-save-sound" data-value="${k}">Save</button>`}</div></div>`).join(''):`<div class="trans-empty">${transArt(cur)}<h4>No translation history yet</h4><p>${humanPet?'Type a message or record your voice to create your first translation':'Record your pet’s bark or meow to create your first translation'}</p><button class="trans-cta" data-action="record">Start Recording</button></div>`}
 </div>`;
}
/* ===== Electronic Fence｜PRD v1.0：多围栏 / 外接方形 / 4 槽位 / 同步对账 ===== */
const GF_SCALE=10;       // 绘图区 1% = 10 m，整幅 = 1 km × 1 km
const GF_MAX=4;          // 设备端最多保存 4 个围栏
const GF_MIN_AREA=2000;  // 建议最小面积 2,000 m²
const GF_MAX_AREA=50e6;  // 设备侧上限 50 km²
const GF_RECT_MAX=4;     // 一个围栏最多由 4 个矩形组成
const FE_PLACES=[
 {id:'park',name:'MoonBack Park',river:70,rot:20,tint:'#e7efdf'},
 {id:'home',name:'Home · 12 Maple St',river:26,rot:-14,tint:'#e8efe2'},
 {id:'dogpark',name:'Riverside Dog Park',river:62,rot:34,tint:'#e4eee4'},
 {id:'vet',name:'Central Vet Clinic',river:38,rot:-28,tint:'#eaf0e3'},
 {id:'grandma',name:'Grandma’s yard',river:80,rot:8,tint:'#e6eee0'},
 {id:'cabin',name:'Cabin Lane',river:48,rot:42,tint:'#e5ede2'}
];
function fePlace(id){return FE_PLACES.find(x=>x.id===id)||FE_PLACES[0];}
function fePlaceApply(){
 const w=$('#fe-world'),pl=fePlace(view.fePlace),label=$('#fe-place-name');
 if(w){w.dataset.place=pl.name;w.style.setProperty('--river-left',pl.river+'%');w.style.setProperty('--river-rot',pl.rot+'deg');w.style.setProperty('--map-tint',pl.tint);}
 if(label)label.value=pl.name;
}
function feSearchSet(open){
 view.feSearchOpen=!!open;
 const box=$('.fe-search'),btn=box&&box.querySelector('.fe-search-toggle');
 if(box)box.classList.toggle('open',view.feSearchOpen);
 if(btn){btn.innerHTML=icon(view.feSearchOpen?'close':'search');btn.setAttribute('aria-label',view.feSearchOpen?'Close search':'Search location');}
 if(!view.feSearchOpen){const lst=$('#fe-place-list');if(lst)lst.hidden=true;}
}
function feSearchClose(){if(view.feSearchOpen)feSearchSet(false);}
function gfVoiceTarget(d,key){
 if(!d)return null;
 if(/^lvl\d+$/.test(key)){
  const lv=d.levels&&d.levels[Number(key.slice(3))];
  if(!lv)return null;
  return (lv.params&&lv.params.voice)||lv;
 }
 return (d.warn&&d.warn[key])||null;
}
function gfVoiceRow(act,key){
 const v=act.voice||{kind:'',name:''};
 return `<div class="fe-voice${v.name?' has':''}">
  <span class="fe-voice-label">${icon('volume')}<span>Play voice</span></span>
  <span class="fe-voice-ops"><button class="fe-voice-btn" data-action="fe-voice-pick" data-act="${key}" aria-label="Choose audio file">${icon('file')}File</button><button class="fe-voice-btn" data-action="fe-voice-record" data-act="${key}" aria-label="Record voice">${icon('mic')}${v.kind==='record'?'Stop':'Record'}</button><button class="fe-voice-btn" data-action="fe-voice-saved" data-act="${key}" aria-label="Choose a saved sound">${icon('bookmark')}Saved</button></span>
  <input type="file" accept="audio/*" class="fe-voice-file" data-voice-file="${key}" hidden>
  ${v.name?`<span class="fe-voice-pill">${icon('play')}<span class="grow">${esc(v.name)}</span><button data-action="fe-voice-play" data-act="${key}" aria-label="Play ${esc(v.name)}">Play</button><button data-action="fe-voice-clear" data-act="${key}" aria-label="Remove voice">×</button></span>`:'<small class="fe-voice-hint">Audio file or a short recording</small>'}
 </div>`;
}
function gfPresetBar(){
 const list=(state.warningPresets||[]).map(x=>`<span class="fe-preset"><button data-action="fe-preset-apply" data-id="${esc(x.id)}">${esc(x.name)}</button><button class="fe-preset-x" data-action="fe-preset-delete" data-id="${esc(x.id)}" aria-label="Delete plan ${esc(x.name)}">×</button></span>`).join('');
 return `<div class="fe-presets"><div class="fe-preset-head"><b>Saved plans</b><button class="gf-link" data-action="fe-preset-save">Save current</button></div><div class="fe-preset-list">${list||'<small>No saved plans yet</small>'}</div></div>`;
}
function gfAll(){return Array.isArray(state.geofences)?state.geofences:[];}
function gfFor(petId){return gfAll().filter(g=>g.pet===petId);}
function gfById(id){return gfAll().find(g=>g.id===id)||null;}
function gfDraft(){return view.fenceDraft||null;}
function gfStamp(){const d=new Date();return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
function gfSquare(d){const r=(Number(d.radius)||150)/GF_SCALE,c=d.center||{x:50,y:50};return [{x:c.x-r,y:c.y-r},{x:c.x+r,y:c.y-r},{x:c.x+r,y:c.y+r},{x:c.x-r,y:c.y+r}];}
function gfPoints(g){if(g.shape==='quad'&&Array.isArray(g.points)&&g.points.length===4)return g.points.map(q=>({x:Number(q.x)||0,y:Number(q.y)||0}));return gfSquare(g);}
function gfArea(pts){let a=0;for(let i=0;i<pts.length;i++){const q=pts[(i+1)%pts.length];a+=pts[i].x*q.y-q.x*pts[i].y;}return Math.abs(a/2)*GF_SCALE*GF_SCALE;}
function gfAreaText(m){return m>=1e6?(m/1e6).toFixed(2)+' km²':Math.round(m).toLocaleString('en-US')+' m²';}
function gfRects(g){
 const raw=(g&&Array.isArray(g.rects)&&g.rects.length)?g.rects:[gfPoints(g||{})];
 return raw.filter(r=>Array.isArray(r)&&r.length===4).slice(0,GF_RECT_MAX).map(r=>gfNormRect(r.map(q=>({x:Number(q.x)||0,y:Number(q.y)||0}))));
}
function gfRectBounds(r){const xs=r.map(q=>q.x),ys=r.map(q=>q.y);return {x1:Math.min(...xs),y1:Math.min(...ys),x2:Math.max(...xs),y2:Math.max(...ys)};}
function gfRectPts(b){return [{x:b.x1,y:b.y1},{x:b.x2,y:b.y1},{x:b.x2,y:b.y2},{x:b.x1,y:b.y2}];}
function gfNormRect(pts){return gfRectPts(gfRectBounds(pts));}
function gfBoundsOfRects(rs){return rs.reduce((b,r)=>{const q=gfRectBounds(r);return {x1:Math.min(b.x1,q.x1),y1:Math.min(b.y1,q.y1),x2:Math.max(b.x2,q.x2),y2:Math.max(b.y2,q.y2)};},{x1:Infinity,y1:Infinity,x2:-Infinity,y2:-Infinity});}
function gfRectsToPoints(rs){return gfRectPts(gfBoundsOfRects(rs));}
function gfOverlap(a,b){const p=gfRectBounds(a),q=gfRectBounds(b);return Math.min(p.x2,q.x2)>Math.max(p.x1,q.x1)&&Math.min(p.y2,q.y2)>Math.max(p.y1,q.y1);}
function gfUnionArea(rs){
 const xs=[],ys=[];rs.forEach(r=>{const b=gfRectBounds(r);xs.push(b.x1,b.x2);ys.push(b.y1,b.y2);});
 const ux=[...new Set(xs)].sort((a,b)=>a-b),uy=[...new Set(ys)].sort((a,b)=>a-b);let a=0;
 for(let i=0;i<ux.length-1;i++)for(let j=0;j<uy.length-1;j++){
  const x=(ux[i]+ux[i+1])/2,y=(uy[j]+uy[j+1])/2;
  if(rs.some(r=>{const b=gfRectBounds(r);return x>=b.x1&&x<b.x2&&y>=b.y1&&y<b.y2;}))a+=(ux[i+1]-ux[i])*(uy[j+1]-uy[j])*GF_SCALE*GF_SCALE;
 }
 return a;
}
function gfConnectivity(rs){
 if(rs.length<2)return {ok:true,iso:[]};
 const par=rs.map((_,i)=>i),find=i=>par[i]===i?i:(par[i]=find(par[i]));
 for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++)if(gfOverlap(rs[i],rs[j]))par[find(j)]=find(i);
 const roots=new Set(rs.map((_,i)=>find(i)));
 if(roots.size===1)return {ok:true,iso:[]};
 const iso=rs.map((r,i)=>rs.some((q,j)=>i!==j&&gfOverlap(r,q))?-1:i).filter(i=>i>=0);
 return {ok:false,iso,groups:roots.size};
}
function gfCheckRects(rs){
 if(!rs.length||rs.length>GF_RECT_MAX)return {ok:false,msg:`A fence needs 1 to ${GF_RECT_MAX} rectangles.`};
 for(let i=0;i<rs.length;i++){
  const r=rs[i];if(!Array.isArray(r)||r.length!==4)return {ok:false,msg:`Rectangle ${i+1} needs four corners.`};
  if(gfCrossed(r))return {ok:false,msg:`Rectangle ${i+1} has crossing sides.`};
  if(gfArea(r)>GF_MAX_AREA)return {ok:false,msg:'Larger than 50 km². Split it into smaller fences.'};
 }
 const area=gfUnionArea(rs),cn=gfConnectivity(rs);
 if(!cn.ok)return {ok:false,msg:cn.iso.length?`Rectangle ${cn.iso.map(i=>i+1).join(', ')} has no overlap. Move it so every rectangle touches another.`:`Rectangles form ${cn.groups} separate groups. Move them into one connected zone.`};
 return {ok:true,warn:area<GF_MIN_AREA?'Smaller than 2,000 m² — GPS drift may cause false alarms.':'',area};
}
function gfInRects(rs,pos){return rs.some(r=>{const b=gfRectBounds(r);return pos.x>=b.x1&&pos.x<=b.x2&&pos.y>=b.y1&&pos.y<=b.y2;});}
function gfSyncDraft(d){
 if(!d||!Array.isArray(d.rects))return;
 d.rects=d.rects.map(gfNormRect);
 d.points=gfRectsToPoints(d.rects);
 const b=gfBoundsOfRects(d.rects);d.center={x:(b.x1+b.x2)/2,y:(b.y1+b.y2)/2};
}
function gfCrossed(pts){
 const o=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
 const hit=(a,b,c,d)=>{const d1=o(a,b,c),d2=o(a,b,d),d3=o(c,d,a),d4=o(c,d,b);return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0));};
 return hit(pts[0],pts[1],pts[2],pts[3])||hit(pts[1],pts[2],pts[3],pts[0]);
}
function gfCheck(pts){
 if(!pts||pts.length!==4)return {ok:false,msg:'A fence needs exactly four corners.'};
 if(gfCrossed(pts))return {ok:false,msg:'Two sides cross. Drag the corners so the four sides do not intersect.'};
 const m=gfArea(pts);
 if(m>GF_MAX_AREA)return {ok:false,msg:'Larger than 50 km². Split it into smaller fences.'};
 if(m<GF_MIN_AREA)return {ok:true,warn:'Smaller than 2,000 m² — GPS drift may cause false alarms.'};
 return {ok:true,warn:''};
}
function gfState(g){
 if(g.sync==='syncing')return ['syncing','Syncing…'];
 if(g.sync==='failed')return ['failed','Sync failed'];
 if(!g.enabled)return ['draft','Inactive'];
 return ['active','Active'];
}
function gfSyncLater(id,delay=1400){
 setTimeout(()=>{const g=gfById(id);if(!g)return;g.sync=g.enabled?'active':'draft';g.updatedAt=gfStamp();save();if(current.page==='fence'||current.page==='fences')render(true);},delay);
}
function gfOpen(id){
 const g=id?gfById(id):null;
 // 编辑页按最多 4 个矩形编辑；旧圆形/四点围栏载入时换算成单个矩形
 const firstFencePet=()=>{const cur=pet();if(cur&&hasFenceDev(cur.id))return cur.id;const ok=(state.pets||[]).find(x=>hasFenceDev(x.id));return ok?ok.id:(cur?cur.id:(state.pets[0]||{}).id);};
 view.fePet=g?g.pet:firstFencePet();
  const rawWarn=(g&&g.warn)||{on:true};
 const rects=gfRects(g||{}),p1=q=>Object.assign({x:Number(q.x.toFixed(1)),y:Number(q.y.toFixed(1))});
 view.feRectSel=0;
 view.fenceDraft=g?{id:g.id,name:g.name,shape:'quad',center:Object.assign({x:50,y:52},g.center||{}),rects:rects.map(r=>r.map(p1)),points:gfRectsToPoints(rects).map(p1),radius:Number(g.radius)||150,enabled:!!g.enabled,warn:gfWarn(rawWarn),levels:gfLevels(g.levels,rawWarn)}
   :{id:'',name:'',shape:'quad',center:{x:50,y:52},radius:150,rects:[gfNormRect([{x:30,y:32},{x:70,y:32},{x:70,y:72},{x:30,y:72}])],points:[{x:30,y:32},{x:70,y:32},{x:70,y:72},{x:30,y:72}],enabled:true,warn:gfWarn(rawWarn),levels:gfLevels(null,rawWarn)};
}
function tpOpen(id){
 const pl=id?(state.trainingPlans||[]).find(x=>x.id===id):null;
 const firstFencePet=()=>{const cur=pet();if(cur&&hasFenceDev(cur.id))return cur.id;const ok=(state.pets||[]).find(x=>hasFenceDev(x.id));return ok?ok.id:(cur?cur.id:(state.pets[0]||{}).id);};
 view.fePet=pl?pl.pet:firstFencePet();
 const rawWarn=(pl&&pl.warn)||{on:true};
 const rects=pl&&Array.isArray(pl.rects)&&pl.rects.length?pl.rects:[gfNormRect([{x:30,y:32},{x:70,y:32},{x:70,y:72},{x:30,y:72}])];
 const p1=q=>Object.assign({x:Number(q.x.toFixed(1)),y:Number(q.y.toFixed(1))});
 view.feRectSel=0;
 view.fenceDraft={id:'',tpId:pl?pl.id:'',name:pl?(pl.areaName||pl.name||''):'',shape:'quad',center:pl&&pl.center?Object.assign({},pl.center):{x:50,y:52},rects:rects.map(r=>r.map(p1)),points:gfRectsToPoints(rects).map(p1),radius:150,enabled:true,warn:gfWarn(rawWarn),levels:gfLevels(pl?pl.levels:null,rawWarn)};
 view.tpRepeat=pl?(pl.repeat||'weekly'):'weekly';
 view.tpCustomDates=pl&&Array.isArray(pl.customDates)?pl.customDates.slice():[];
}
function tpCustomDatesHtml(){
 const ds=view.tpCustomDates||[];
 return ds.length?ds.map(d=>`<button type="button" class="tp-cdate-chip" data-action="tp-date-del" data-value="${esc(d)}">${esc(feDateShort(d))}${icon('close')}</button>`).join(''):'<span class="tp-cdate-empty">No dates picked</span>';
}
function tpCustomRender(f){
 if(!f)return;
 const sd=(f.querySelector('[name="start"]')||{}).value||'',ed=(f.querySelector('[name="end"]')||{}).value||'';
 const inp=f.querySelector('[name="tpDate"]');if(inp){inp.min=sd;inp.max=ed;}
 const box=f.querySelector('.tp-cdate-list');if(box)box.innerHTML=tpCustomDatesHtml();
}
function tpCustomBlock(start,end){
 return `<div class="field tp-cdates"><span>Training dates</span>
  <div class="tp-cdate-add"><input type="date" name="tpDate" min="${esc(start)}" max="${esc(end)}" aria-label="Add a training date"><button type="button" class="tp-cdate-btn" data-action="tp-date-add">Add</button></div>
  <div class="tp-cdate-list">${tpCustomDatesHtml()}</div></div>`;
}
function gfCard(g,hide,inUseId){
 const inUse=!!inUseId&&g.id===inUseId;
 const sub=`${Array.isArray(g.rects)?(g.rects.length>1?g.rects.length+' rectangles':'Rectangle'):(g.shape==='quad'?'Hand-drawn':'Circle')} · ${gfAreaText(Array.isArray(g.rects)?gfUnionArea(gfRects(g)):gfArea(gfPoints(g)))}`;
 return `<div class="gf-item" data-search="${esc(String(g.name||'').toLowerCase())}"${hide?' hidden':''}>
 <div class="gf-card${inUse?' inuse':''}">
  <button class="gf-main" data-go="fence-edit?id=${esc(g.id)}"${inUse?' aria-current="true"':''}>
    <span class="gf-body"><span class="gf-name"><span class="gf-nm">${esc(g.name)}</span>${inUse?'<span class="gf-inuse"><i></i>In use</span>':''}</span><span class="gf-sub">${sub}</span></span>
  </button>
  <label class="gf-sw" title="${g.enabled?'Turn alerts off':'Turn alerts on'}"><input class="toggle" type="checkbox" data-change="gf-toggle" data-id="${esc(g.id)}"${g.enabled?' checked':''} aria-label="Turn alerts ${g.enabled?'off':'on'} for ${esc(g.name)}"></label>
 </div>
</div>`;
}
function gfUsageReport(g,after){
 const p=pet();
 const body=`<p class="gf-rep-lead">Alerts are off. ${esc(p?p.name:'Your pet')} is no longer monitored in this fence, but it stays saved in Manage fences.</p>
 <div class="gf-rep">
  <div class="gf-rep-head">${icon('chart')}<span><b>Usage report</b><small>${esc(g.name)} · last 7 days</small></span></div>
  <div class="gf-rep-grid">
   <div><small>Active time</small><b>6 h 12 m</b></div>
   <div><small>Out-of-zone alerts</small><b>4</b></div>
   <div><small>Alerts sent</small><b>7</b></div>
   <div><small>Last alert</small><b>Today · 14:32</b></div>
  </div>
  <p class="gf-rep-note">${icon('info')}<span>You can turn alerts back on at any time.</span></p>
 </div>
 <button class="primary gf-rep-reon" data-action="gf-report-reon" data-id="${esc(g.id)}">Turn alerts back on</button>`;
 modal('Fence turned off','',null,null,body,'Done','',after);
}
const FZ_ALERTS=[
 {pet:'lucky',lv:1,reason:'Left the zone · 94 m outside',action:'Push sent',at:'Today · 08:14',clip:''},
 {pet:'lucky',lv:2,reason:'Moving away · 61 m outside',action:'Push + Vibrate',at:'Yesterday · 18:02',clip:''},
 {pet:'lucky',lv:3,reason:'Far away · 120 m outside',action:'Vibrate + Voice',at:'Nov 28 · 07:53',clip:''},
 {pet:'milo',lv:1,reason:'Near boundary · 4 m outside',action:'Push sent',at:'Today · 09:28',clip:''}
];
const GF_ALERTS=[{fence:'Home zone',time:'Today · 14:32',where:'Elm Street',hdop:1.8},{fence:'Grandma’s yard',time:'Yesterday · 08:05',where:'Oak Avenue',hdop:3.4}];
function gfAlertList(){
 return `<div class="gf-sec"><h4>Recent fence alerts</h4>${GF_ALERTS.map(a=>`<div class="gf-alert"><span class="gf-alert-dot"></span><span class="grow"><b>${esc(a.fence)}</b><small>Out of zone · ${esc(a.time)}<br>${esc(a.where)} · hdop ${a.hdop}${a.hdop>3?' · <em class="gf-hdop">low accuracy</em>':''}</small></span><button class="gf-link" data-go="trajectory">View</button></div>`).join('')}</div>`;
}
const GF_LIST_MAX=4;
function fences(){
 if(needPet())return needPet();
 const p=pet(),d=state.devices.find(x=>x.type==='harness'&&x.pet===p.id);
 const strip=`<div class="fz-pets">${petStrip(false,false)}</div>`;
 if(!d)return strip+empty('Location device required','Add a Smart Harness to this pet, then set a fence.','device-add','Add device');
 const list=gfFor(p.id);
 // 正在使用：同一时刻最多 1 个，取第一个已启用且已同步到设备的围栏
 const inUseG=list.find(g=>g.enabled&&g.sync==='active')||null,inUseId=inUseG?inUseG.id:'';
 const enabledList=list.filter(g=>g.enabled),enabled=enabledList.length,failed=list.filter(g=>g.sync==='failed').length;
 const showAll=!!view.fenceAll,extra=Math.max(0,list.length-GF_LIST_MAX),folded=extra>0&&!showAll;
 const search=showAll&&extra>0?`<label class="gf-search">${icon('search')}<input type="search" data-input="gf-search" placeholder="Search fences" aria-label="Search fences"></label>`:'';
 const more=extra>0?`<button class="gf-more" data-action="fence-more" data-value="${showAll?'less':'more'}">${showAll?'Show less':`Show ${extra} more ${extra>1?'fences':'fence'}`}</button>`:'';
 return `${strip}
 <div class="gf-head">
  <div class="gf-head-top"><span class="grow"><b>${esc(p.name)}</b><small>${esc(d.name)} · ${d.online?'Online':'Offline'}</small></span></div>
  <div class="gf-stats">
   ${inUseG?`<button class="gf-stat hot" data-go="fence" aria-label="Open the fence in use"><b>1</b><small>${icon('device')}In use</small></button>`
     :`<div class="gf-stat"><b>0</b><small>${icon('device')}In use</small></div>`}
   <div class="gf-stat"><b>${enabled}</b><small>Active</small></div>
   <div class="gf-stat"><b>${list.length}</b><small>Total</small></div>
  </div>
 </div>
 ${failed?`<div class="gf-banner">${icon('alert')}<span>${failed} fence${failed>1?'s':''} failed to sync. Open the fence to retry.</span></div>`:''}
 ${search}
 ${list.length?list.map((g,i)=>gfCard(g,folded&&i>=GF_LIST_MAX,inUseId)).join(''):empty('No fences yet','Create a fence to be alerted when your dog leaves the safe zone.')}
 <p class="gf-no-result" hidden>No fences match your search.</p>
 ${more}
 ${gfAlertList()}
 ${row('History','history','clock')}
 ${navButton('fence','Back to live view','secondary gf-add')}`;
}
/* ===== 设备主页：地图 + 围栏开关 + 控制台 ===== */
const FZ_DUR=[5,10,15,30];
let fzTimer=null,fzTalkAt=0;
function fzName(){const g=fzMainFence();return g?g.name:'';}
function fzMainFence(){const l=gfFor(pet().id);return l.find(g=>g.enabled)||l[0]||null;}
function fzPos(g,petId){
 const c=(g&&g.center)||{x:50,y:52};
 const i=Math.max(0,state.pets.findIndex(x=>x.id===(petId||(pet()&&pet().id))));
 const off=[{x:4,y:3},{x:30,y:-18},{x:-13,y:11}][i%3];
 return {x:Math.max(6,Math.min(94,c.x+off.x)),y:Math.max(6,Math.min(94,c.y+off.y))};
}
function fzInZone(g,pos){
 if(!g||!pos)return false;
 if(Array.isArray(g.rects)&&g.rects.length)return gfInRects(gfRects(g),pos);
 if(g.shape==='quad'){
  const pts=gfPoints(g);let inside=false;
  for(let i=0,j=pts.length-1;i<pts.length;j=i++){
   const xi=pts[i].x,yi=pts[i].y,xj=pts[j].x,yj=pts[j].y;
   if(((yi>pos.y)!==(yj>pos.y))&&(pos.x<(xj-xi)*(pos.y-yi)/(yj-yi)+xi))inside=!inside;
  }
  return inside;
 }
 const c=g.center||{x:50,y:50},r=(Number(g.radius)||150)/GF_SCALE;
 return Math.hypot(pos.x-c.x,pos.y-c.y)<=r;
}
function fzDist(g,pos){
 if(!g||!pos)return 0;
 const c=g.center||{x:50,y:50};
 return Math.round(Math.hypot(pos.x-c.x,pos.y-c.y)*GF_SCALE);
}
function fzAct(p){return String((p&&p.status)||'Resting now').replace(/\s*now$/i,'');}
const FZ_MODES=[['walk','Walking','paw',8,0.13],['run','Running','zap',6,0.34],['rest','Resting','moon',7,0]];
let fzWalk={pet:'',t:0,mode:0,left:8,timer:null,el:null,tagEl:null,xy:null,track:null,acc:null,seed:0,base:null,lim:9,g:null,anchor:null};
function fzSeedOf(str){let h=2166136261;const s=String(str||'lucky');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h)%99991+1;}
function fzRand(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>((s=s*16807%2147483647)-1)/2147483646;}
function fzAnchor(g,base,mode){
 const c=(g&&g.center)||{x:50,y:50};
 const r=g?((g.shape==='quad')?Math.max(...gfPoints(g).map(q=>Math.hypot(q.x-c.x,q.y-c.y))):(Number(g.radius)||150)/GF_SCALE):12;
 const vx=base.x-c.x,vy=base.y-c.y,vd=Math.hypot(vx,vy)||1;
 if(g&&FZ_MODES[mode||0][0]==='run'){
  const k=r*1.45;
  return {x:Math.max(10,Math.min(90,c.x+vx/vd*k)),y:Math.max(12,Math.min(88,c.y+vy/vd*k)),lim:4.6};
 }
 const d=Math.hypot(base.x-c.x,base.y-c.y);
 return {x:base.x,y:base.y,lim:Math.max(5,Math.min(12,r*0.85-d))};
}
function fzPath(start,center,seed,lim){
 lim=lim||9;
 const rnd=fzRand(seed),pts=[{x:+start.x.toFixed(2),y:+start.y.toFixed(2)}];
 let ang=rnd()*Math.PI*2,cur=pts[0];
 for(let i=0;i<24;i++){
  ang+=(rnd()-0.5)*1.05;
  const len=3.4+rnd()*3.4;
  let nx=cur.x+Math.cos(ang)*len,ny=cur.y+Math.sin(ang)*len;
  const dx=nx-center.x,dy=ny-center.y,d=Math.hypot(dx,dy);
  if(d>lim){const pull=Math.min(0.62,(d-lim)/d*1.5);nx-=(nx-center.x)*pull;ny-=(ny-center.y)*pull;ang=Math.atan2(center.y-ny,center.x-nx)+(rnd()-0.5)*0.9;}
  nx=Math.max(6,Math.min(94,nx));ny=Math.max(7,Math.min(93,ny));
  cur={x:+nx.toFixed(2),y:+ny.toFixed(2)};pts.push(cur);
 }
 return pts;
}
function fzAcc(pts){const a=[0];for(let i=1;i<pts.length;i++)a.push(a[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));return a;}
function fzAtT(pts,acc,t){
 if(!pts||!pts.length)return {x:50,y:50};
 const total=acc[acc.length-1]||1,target=Math.max(0,Math.min(1,t))*total;
 let i=1;while(i<acc.length-1&&acc[i]<target)i++;
 const k=(target-acc[i-1])/((acc[i]-acc[i-1])||1);
 return {x:pts[i-1].x+(pts[i].x-pts[i-1].x)*k,y:pts[i-1].y+(pts[i].y-pts[i-1].y)*k};
}
function fzActTag(mode,left){
 const m=FZ_MODES[mode]||FZ_MODES[0];
 return `<span class="fz-act-tag ${m[0]}${left?' left':''}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[m[2]]||paths.paw}"></path></svg><span>${m[1]}</span></span>`;
}
function fzWalkStop(){if(fzWalk.timer){clearInterval(fzWalk.timer);fzWalk.timer=null;}fzWalk.el=null;fzWalk.tagEl=null;}
function fzWalkStart(){
 if(current.page!=='fence'){fzWalkStop();return;}
 const p=pet(),g=fzMainFence(),el=$('.fz-pin');
 if(!p||!g||!el){fzWalkStop();return;}
 const base=fzPos(g,p.id);
 if(fzWalk.pet!==p.id||!fzWalk.track){fzWalk.pet=p.id;fzWalk.t=0.5;fzWalk.mode=0;fzWalk.left=FZ_MODES[0][3];fzWalk.seed=fzSeedOf(p.id);fzWalk.g=g;fzWalk.base=base;const an=fzAnchor(g,base,fzWalk.mode);fzWalk.anchor=an;fzWalk.lim=an.lim;fzWalk.track=fzPath(base,an,fzWalk.seed,an.lim);fzWalk.acc=fzAcc(fzWalk.track);}
 fzWalk.base=base;fzWalk.el=el;fzWalk.tagEl=$('.fz-act-tag');
 const cur=fzAtT(fzWalk.track,fzWalk.acc,fzWalk.t);fzWalk.xy=cur;
 el.style.left=cur.x+'%';el.style.top=cur.y+'%';
 if(!fzWalk.timer)fzWalk.timer=setInterval(fzWalkTick,70);
}
function fzNewPath(){
 fzWalk.seed++;
 const an=fzAnchor(fzWalk.g,fzWalk.base,fzWalk.mode);
 fzWalk.anchor=an;fzWalk.lim=an.lim;
 fzWalk.track=fzPath(fzWalk.xy||fzWalk.base,an,fzWalk.seed,an.lim);
 fzWalk.acc=fzAcc(fzWalk.track);
 fzWalk.t=0;
}
function fzWalkTick(){
 const el=fzWalk.el;
 if(!el||!document.body.contains(el)){fzWalkStop();return;}
 const m=FZ_MODES[fzWalk.mode];
 fzWalk.t+=m[4]*0.07;
 if(fzWalk.t>=1){fzWalk.t=0;fzNewPath();}
 let cur=fzAtT(fzWalk.track,fzWalk.acc,fzWalk.t);
 // 当前生效围栏可能在行走过程中被切换（例如在列表里开了另一个），每帧重取避免状态残留
 if(!fzWalk.pet||fzWalk.pet===pet().id)fzWalk.g=fzMainFence();
 const gCheck=fzWalk.g;
 // 离开模式演示：把宠物位置固定到主围栏外约 80m（模拟主人带宠外出）
 if(view.fenceAwayDemo&&gCheck){const c=gCheck.center||{x:50,y:50},r=(Number(gCheck.radius)||150)/GF_SCALE;cur={x:Math.min(92,c.x+r+8),y:Math.max(8,c.y)};}
 fzWalk.xy=cur;
 el.style.left=cur.x+'%';el.style.top=cur.y+'%';
 const g=fzWalk.g;
 if(g){
  gfTrackTrend(g,cur);
  fzAwayTick(g,cur);
  const away=$('#fz-away-txt');if(away)away.textContent=fzAwayRemain(g);
  const outside=g.enabled&&!fzInZone(g,cur),ef=gfEffLevel(g,cur);
  el.classList.toggle('out',outside);
  const mt=$('#fz-meta-txt');
  if(mt)mt.innerHTML=`${ef.edge?ef.edge+' m outside · ':''}${g.enabled?(outside?'<b class="fz-out">Outside zone</b>':'Inside zone'):'Fence off'}${ef.level?` · L${ef.level}`:''}`;
  const lv=$('.fz-lv');
  if(lv){lv.className='fz-lv lv'+ef.level;lv.textContent=ef.level?`L${ef.level} · ${ef.actions.map(a=>GF_ACT_LABEL[a]).join(' + ')}${ef.adj>0?' ↑':ef.adj<0?' ↓':''}`:'L0 · Inside';}
 }
 fzWalk.left-=0.07;
 if(fzWalk.left<=0){fzWalk.mode=(fzWalk.mode+1)%FZ_MODES.length;fzWalk.left=FZ_MODES[fzWalk.mode][3];fzApplyMode();fzNewPath();}
}
function fzApplyMode(){
 const tag=fzWalk.tagEl;if(!tag)return;
 const m=FZ_MODES[fzWalk.mode],left=fzWalk.xy&&fzWalk.xy.x>70;
 tag.className='fz-act-tag '+m[0]+(left?' left':'');
 tag.innerHTML=`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[m[2]]||paths.paw}"></path></svg><span>${m[1]}</span>`;
}
function fzStateOf(id){
 const dev=state.devices.find(d=>d.type==='harness'&&d.pet===id);
 const g=gfFor(id)[0]||null,pos=g?fzPos(g,id):null;
 if(!dev)return ['none','No device'];
 if(!g)return ['none','No fence'];
 if(!g.enabled)return ['off','Fence off'];
 return fzInZone(g,pos)?['in','Inside']:['out','Outside'];
}
function fzZoneSvg(g,main){
 if(!g)return '';
 const cls=`fz-zone${g.enabled?' on':''}${main?' main':''}`;
 if(Array.isArray(g.rects)&&g.rects.length)return gfRects(g).map(r=>`<polygon class="${cls}" points="${gfPts(r)}"/>`).join('');
 if(g.shape==='quad')return `<polygon class="${cls}" points="${gfPts(gfPoints(g))}"/>`;
 const r=(Number(g.radius)||150)/GF_SCALE,c=g.center||{x:50,y:50};
 return `<rect class="${cls}" x="${(c.x-r).toFixed(1)}" y="${(c.y-r).toFixed(1)}" width="${(r*2).toFixed(1)}" height="${(r*2).toFixed(1)}"/>`;
}
function fzBtn(kind,label,ico,on,sub=''){
 return `<button class="fz-act${on?'':' off'}" data-action="fz-${kind}" ${on?'':'disabled'}><span class="fz-ico">${icon(ico)}</span><b>${label}</b>${sub?`<small>${sub}</small>`:''}</button>`;
}
function fzStartTimer(){if(!fzTimer)fzTimer=setInterval(fzTick,1000);}
function fzStopTimer(){clearInterval(fzTimer);fzTimer=null;}
function fzTick(){
 let live=false;
 if(view.fenceFind){view.fenceFind.left--;if(view.fenceFind.left<=0){view.fenceFind=null;toast('Find mode ended — updates back to 30 s');if(current.page==='fence')render(true);}else live=true;}
 if(view.fenceListen){view.fenceListen.left--;if(view.fenceListen.left<=0){const dur=view.fenceListen.total;view.fenceListen=null;(state.voiceClips||(state.voiceClips=[])).unshift({id:uid(),pet:pet().id,dur,at:now()});save();toast('Clip ready · '+dur+' s, recorded just now');if(current.page==='fence')render(true);}else live=true;}
 if(view.fenceShockUntil){if(Date.now()>=view.fenceShockUntil){view.fenceShockUntil=0;}else live=true;}
 fzPaintLive();
 if(!live&&!view.fenceFind&&!view.fenceListen&&!view.fenceShockUntil)fzStopTimer();
}
function fzPaintLive(){
 if(current.page!=='fence')return;
 const p=pet();if(!p)return;
 const f=$('#fz-find');if(f)f.hidden=!view.fenceFind;
 const ft=$('#fz-find-txt');if(ft&&view.fenceFind)ft.textContent=`Finding ${p.name}… ${view.fenceFind.left}s · ringing + vibrating`;
 const l=$('#fz-listen');if(l)l.hidden=!view.fenceListen;
 const lt=$('#fz-listen-txt');if(lt&&view.fenceListen)lt.textContent=`Recording on device… ${view.fenceListen.left}s left`;
 const sb=$('#fz-shock-btn');
 if(sb){const left=view.fenceShockUntil?Math.max(0,Math.ceil((view.fenceShockUntil-Date.now())/1000)):0;sb.disabled=left>0;sb.textContent=left>0?`Locked ${left}s`:'Hold to apply';}
}
function fence(){
 if(needPet())return needPet();
 const p=pet(),d=state.devices.find(x=>x.type==='harness'&&x.pet===p.id);
 const head=`<div class="fz-head">
  <button class="fz-pet" data-action="fence-pet">${img(p.photo,'fz-ava',p.name)}<span class="grow"><b>${esc(p.name)}</b><small>${d?esc(d.name)+' · '+icon('battery')+d.battery+'%':'No harness linked'}</small></span>${icon('arrow')}</button>
 </div>`;
 if(!d)return head+empty('Location device required','Add a Smart Harness to this pet, then set a fence.','device-add','Add device');
 const main=fzMainFence(),base=fzPos(main,p.id);
 const tracking=fzWalk.pet===p.id&&fzWalk.xy,pos=tracking?fzWalk.xy:base;
 const dist=main?fzDist(main,pos):0,inside=!!main&&main.enabled&&fzInZone(main,pos);
 const clips=(state.voiceClips||[]).filter(c=>c.pet===p.id).slice(0,3);
 const fzAlerts=FZ_ALERTS.filter(a=>a.pet===p.id).slice(0,3);
 const lowPower=d.battery<20;
 const eff=main?gfEffLevel(main,pos):null;
 const lvlTag=eff?`<span class="fz-lv lv${eff.level}">${eff.level?`L${eff.level} · ${eff.actions.map(a=>GF_ACT_LABEL[a]).join(' + ')}`:'L0 · Inside'}${eff.adj>0?' ↑':eff.adj<0?' ↓':''}</span>`:'';
 return `${head}
 ${d.online&&!lowPower?'':`<div class="fz-banner">${icon('alert')}<span>${!d.online?'Device offline. Showing the last known position.':`Battery ${d.battery}% — charge before using correction tools.`}</span></div>`}
 <div class="fz-live-bar" id="fz-find" ${view.fenceFind?'':'hidden'}>${icon('paw')}<span id="fz-find-txt">${view.fenceFind?`Finding ${esc(p.name)}… ${view.fenceFind.left}s · ringing + vibrating`:''}</span></div>
 <div class="fz-live-bar listen" id="fz-listen" ${view.fenceListen?'':'hidden'}>${icon('mic')}<span id="fz-listen-txt">${view.fenceListen?`Recording on device… ${view.fenceListen.left}s left`:''}</span></div>
 <div class="map fz-map" id="fz-map"><div class="fz-world" id="fz-world" style="transform:scale(${view.fzZoom||1});transform-origin:${view.fzOx||50}% ${view.fzOy||50}%;--z:${view.fzZoom||1}"><span class="river"></span>
  <div class="fz-canvas">
   <svg class="fz-svg" viewBox="0 0 100 100" aria-hidden="true">${main?fzZoneSvg(main,true):''}</svg>
   <span class="fz-pin${view.fenceFind?' finding':''}${main&&main.enabled&&!inside?' out':''}" style="left:${pos.x}%;top:${pos.y}%"><span class="fz-ava-pin">${img(p.photo,'',p.name)}</span>${fzActTag(tracking?fzWalk.mode:0,pos.x>70)}</span>
   ${main?`<span class="fz-tag" style="left:${Math.max(12,Math.min(88,(main.center&&main.center.x)||50))}%;top:${Math.max(7,Math.min(84,((main.center&&main.center.y)||50)-(Number(main.radius)||150)/GF_SCALE-4))}%">${esc(main.name)}</span>`:''}
  </div>
 </div></div>
 <div class="fz-meta"><span id="fz-meta-txt">${main?`${eff&&eff.edge?eff.edge+' m outside · ':''}${main.enabled?(inside?'Inside zone':'<b class="fz-out">Outside zone</b>'):'Fence off'}`:'No fence set'}</span>${lvlTag}</div>
 ${main?`<div class="fz-away${view.fenceAwayDemo?' on':''}"><span class="grow">${icon('paw')}<span><b>Away mode</b><small id="fz-away-txt">${esc(fzAwayRemain(main))}</small></span></span><label class="fz-away-sw" title="Demo: owner taking pet out"><input type="checkbox" data-input="fz-away-demo" ${view.fenceAwayDemo?'checked':''} aria-label="Demo away mode"><span class="fe-sw"></span></label></div>`:''}
 <div class="fz-card">
  <div class="fz-row">
   <span class="grow"><b>Fence alerts</b><small>${main?`${esc(main.name)} · ${main.enabled?'On':'Off'}`:'Set up your first fence'}</small></span>
   <input class="toggle" type="checkbox" data-input="fence-master" ${main&&main.enabled?'checked':''} ${main?'':'disabled'} aria-label="Fence alerts">
  </div>
 </div>
 <div class="fz-acts">
  ${fzBtn('find','Find pet','pin',d.online)}
  ${fzBtn('listen','Listen','mic',d.online)}
  ${fzBtn('talk','Talk','volume',d.online)}
  ${fzBtn('vibrate','Vibrate','vibrate',d.online&&!lowPower)}
  ${fzBtn('shock','Shock','zap',d.online&&!lowPower,state.shockEnabled?'':'Set up')}
 </div>
 ${fzAlerts.length?`<div class="fz-alerts"><div class="fz-alerts-head"><h4>Recent alerts</h4><span>Last 24 h</span></div>${fzAlerts.map(a=>`<div class="fz-alert"><span class="fz-alv lv${a.lv}">L${a.lv}</span><span class="grow"><b>${esc(a.reason)}</b><small>${esc(a.action)} · ${esc(a.at)}</small></span>${a.clip?`<button class="fz-link" data-action="fz-play" data-value="${esc(a.clip)}">Play</button>`:''}</div>`).join('')}</div>`:''}
 ${row('History','history','clock')}`;
}
/* ----- 控制面板 ----- */
function fzPrefs(){return state.fencePrefs||(state.fencePrefs={});}
function fzPanelDurs(kind,title,hint,list){
 const key=kind==='fz-find-start'?'findSec':'listenSec',saved=Number(fzPrefs()[key])||0;
 return `<p class="fz-hint">${hint}</p><div class="fz-durs">${list.map(s=>`<button class="fz-dur${saved===s?' sel':''}" data-action="${kind}" data-value="${s}">${s}s</button>`).join('')}</div>
 <label class="fz-check"><input type="checkbox" id="fz-remember" ${saved?'checked':''}><span>Remember my choice</span></label>`;
}
function fzVib(){const pr=fzPrefs();return view.fenceVib||(view.fenceVib={pattern:pr.vibPattern||'long',repeat:Number(pr.vibRepeat)||2});}
function fzVibName(k){return {short:'Short',long:'Long',double:'Double'}[k]||'Long';}
function fzVibDetail(k){return {short:'Short · 200 ms',long:'Long · 1,000 ms',double:'Double · 2 pulses'}[k]||'Long';}
function fzPanelVib(){
 const v=fzVib();
 modal('Vibrate','',null,null,`<p class="fz-hint">A reminder, not a punishment. Pair it with a verbal cue.</p>
  ${segments([['short','Short'],['long','Long'],['double','Double']],v.pattern,'fz-vib-pattern')}
  <div class="fz-repeat"><span>Repeat</span><button data-action="fz-vib-minus" aria-label="Fewer repeats">−</button><b>${v.repeat}</b><button data-action="fz-vib-plus" aria-label="More repeats">+</button></div>
  <label class="fz-check"><input type="checkbox" id="fz-remember" ${fzPrefs().vibPattern?'checked':''}><span>Remember my choice</span></label>
  <button class="primary fz-wide" data-action="fz-vib-send">Send · ${fzVibName(v.pattern)} × ${v.repeat}</button>
  <button class="fz-quiet" data-action="fz-vib-quick">Recall · Long × 2</button>`,'Cancel');
}
function fzShockSetup(){
 const step=view.fenceShockStep||1;
 if(step===1)return `<p class="fz-hint">Electric shock is a last-resort correction. It does not replace a physical fence, training or supervision.</p>
  <ul class="fz-list"><li>Only for dogs over 6 months, in good health.</li><li>Never use for barking, fear or separation anxiety.</li><li>Stop immediately if your dog shows distress.</li></ul>
  <button class="primary fz-wide" data-action="fz-shock-next" data-value="2">I understand</button>`;
 if(step===2)return `<label class="field">Body size<select><option>Small · under 10 kg</option><option selected>Medium · 10–25 kg</option><option>Large · over 25 kg</option></select></label>
  <label class="field">Training stage<select><option>Basic obedience in progress</option><option>Reliable recall at home</option><option>Working or field training</option></select></label>
  <button class="primary fz-wide" data-action="fz-shock-next" data-value="3">Continue</button>`;
 return `<p class="fz-hint">A shock collar cannot replace a physical fence. You stay responsible for your dog’s safety.</p>
  <label class="fz-check"><input type="checkbox" id="fz-shock-ack"><span>I understand and accept responsibility</span></label>
  <button class="primary fz-wide" data-action="fz-shock-enable">Turn on shock</button>`;
}
function fzShockPanel(){
 const lv=view.fenceShockLevel||1,ms=view.fenceShockMs||400,max=lv===3?1000:3000;
 return `<p class="fz-hint">The device enforces a 5 s gap. Level 3 is capped at 1,000 ms.</p>
  ${segments([['1','1 · Mild'],['2','2 · Medium'],['3','3 · Strong']],String(lv),'fz-shock-level')}
  <label class="field">Duration <span id="fz-ms">${ms}</span> ms<input name="shockms" type="range" min="100" max="${max}" step="100" value="${Math.min(ms,max)}" data-input="fz-shock-ms"></label>
  <button class="fz-shock" id="fz-shock-btn" data-action="fz-shock-apply">Hold to apply</button>
  <p class="fz-hint">Use only as a last resort. Stop if your dog shows fear or distress.</p>`;
}
function fzPanelShock(){
 if(!state.shockEnabled){view.fenceShockStep=view.fenceShockStep||1;modal('Shock · Set up','',null,null,fzShockSetup(),'Cancel');}
 else modal('Shock','',null,null,fzShockPanel(),'Close');
}
function gfPts(pts){return pts.map(q=>`${Number(q.x).toFixed(1)},${Number(q.y).toFixed(1)}`).join(' ');}
function gfZoomApply(){
 const w=$('#fe-world');if(!w)return;
 const z=view.feZoom??1;
 w.style.transformOrigin=(view.feOx??50)+'% '+(view.feOy??50)+'%';
 w.style.setProperty('--z',z);
 w.style.setProperty('--gf-inv',(1/z).toFixed(4));
 w.style.transform='scale('+z+')';
}
function gfPaint(){
 const d=gfDraft();if(!d)return;
 const rects=gfRects(d);
 const sel=Math.max(0,Math.min(rects.length-1,Number(view.feRectSel)||0));view.feRectSel=sel;
 const g=$('#fe-rects');if(g)g.innerHTML=rects.map((r,i)=>`<polygon class="gf-fill${i===sel?' sel':''}" data-fe-rect="${i}" points="${gfPts(r)}"/>`).join('');
 [...document.querySelectorAll('[data-fe-no]')].forEach((el,i)=>{
  const r=rects[i];if(!r){el.hidden=true;return;}
  const b=gfRectBounds(r);el.hidden=false;el.style.left=b.x1+'%';el.style.top=b.y1+'%';el.textContent=String(i+1);el.classList.toggle('sel',i===sel);
 });
 [...document.querySelectorAll('[data-gf-handle]')].forEach((h,i)=>{const q=rects[sel]&&rects[sel][i];if(q){h.style.left=q.x+'%';h.style.top=q.y+'%';h.dataset.gfRect=String(sel);}});
 const A=$('#fe-area');if(A){const b=gfBoundsOfRects(rects);A.style.left=((b.x1+b.x2)/2)+'%';A.style.top=((b.y1+b.y2)/2)+'%';A.textContent=gfAreaText(gfUnionArea(rects));}
 const n=$('#fe-rect-n');if(n)n.textContent=String(rects.length);
 const add=document.querySelector('[data-action="fe-rect-add"]');if(add)add.disabled=rects.length>=GF_RECT_MAX;
 const rm=document.querySelector('[data-action="fe-rect-remove"]');if(rm)rm.hidden=rects.length<=1;
 const chk=gfCheckRects(rects),msg=$('#fe-msg');
 if(msg){msg.textContent=chk.ok?(chk.warn?'! '+chk.warn:(rects.length>1?'✓ Rectangles connected':'')):'× '+chk.msg;msg.className='gf-msg'+(chk.ok?(chk.warn?' warn':' ok'):' err');}
 const save=document.querySelector('[data-action="fence-save"]');if(save)save.disabled=!chk.ok;
}

function hasFenceDev(petId){return !!(state.devices||[]).find(d=>d.type==='harness'&&d.pet===petId);}
function gfWarn(raw){
 // 旧格式 {on,vibrate:true,shock:false,dist,every} → 每个动作各自一套参数
 const voice=x=>{const v=(x&&typeof x==='object')?x.voice:null;return {kind:v&&(v.kind==='file'||v.kind==='record'||v.kind==='saved')?v.kind:'',name:v&&typeof v.name==='string'?v.name:''};};
 const act=(x,dist,every)=>{
  if(x&&typeof x==='object')return {on:!!x.on,dist:Math.max(5,Math.min(200,Number(x.dist)||dist)),every:Math.max(1,Math.min(60,Number(x.every)||every)),voice:voice(x)};
  return {on:!!x,dist,every,voice:{kind:'',name:''}};
 };
 const w=raw||{},cd=Number(w.dist)||0,ce=Number(w.every)||0;
 return {on:!!w.on,vibrate:act(w.vibrate===undefined?true:w.vibrate,cd||5,ce||5),shock:act(w.shock,cd||10,ce||10)};
}
const GF_LEVEL_DEF=[
 {level:1,name:'Near boundary',dist:3,every:5,actions:['push']},
 {level:2,name:'Left the zone',dist:10,every:5,actions:['vibrate']},
 {level:3,name:'Moving away',dist:15,every:5,actions:[]},
 {level:4,name:'Far away',dist:20,every:5,actions:[]}
];
const GF_ACTS=[['push','Push','bell'],['vibrate','Vibrate','vibrate'],['voice','Voice','volume'],['shock','Shock','zap']];
const GF_ACT_LABEL={push:'Push',vibrate:'Vibrate',voice:'Voice',shock:'Shock'};
const GF_TREND_MIN=5;
// 离开模式：宠物离栏 >50m 且主人在旁（近场 <5m）持续 10 分钟 → 提醒关闭围栏；3 次无确认自动关闭。原型演示 60× 加速（10 分钟≈10 秒）
const AWAY_OUT_DIST=50,AWAY_NEAR_DIST=5,AWAY_HOLD_MS=10*60*1000,AWAY_GAP_MS=2*60*1000,AWAY_MAX=3,AWAY_SPEED=60;
function gfLevels(raw,legacy){
 const w=legacy||null,clamp=(n,min,max)=>Math.max(min,Math.min(max,Number(n)||min));
 return GF_LEVEL_DEF.map((def,i)=>{
  const s=(Array.isArray(raw)&&raw[i]&&typeof raw[i]==='object')?raw[i]:{};
  const p=s.params&&typeof s.params==='object'?s.params:{};
  let acts=Array.isArray(s.actions)?s.actions.filter(a=>GF_ACT_LABEL[a]):null;
  if(!acts){
   acts=def.actions.slice();
   if(w){if(i===1&&w.vibrate&&w.vibrate.on)acts=['vibrate'];if(i===3&&w.shock&&w.shock.on)acts=['vibrate','shock'];}
  }
  const oldEvery=Number(s.every)||def.every,vb=p.vibrate||{},sh=p.shock||{};
  const lv=clamp(sh.level||1,1,3);
  const vv=(s.voice&&typeof s.voice==='object')?s.voice:((p.voice&&p.voice.voice)||{});
  const voice={kind:vv.kind==='file'||vv.kind==='record'?vv.kind:'',name:String(vv.name||'').slice(0,40)};
  return {level:i+1,name:String(s.name||def.name).slice(0,24),enabled:i<2?true:(s.enabled===true),dist:clamp(s.dist||def.dist,3,2000),every:clamp(oldEvery,1,60),actions:acts,voice,
   params:{
    vibrate:{dist:clamp(vb.dist||(w&&w.vibrate&&w.vibrate.dist)||5,5,200),every:clamp(vb.every||oldEvery||5,1,60),pattern:['short','long','double'].indexOf(vb.pattern)>=0?vb.pattern:'short',repeat:clamp(vb.repeat||1,1,5)},
    shock:{dist:clamp(sh.dist||(w&&w.shock&&w.shock.dist)||10,5,200),every:clamp(sh.every||10,1,60),level:lv,duration:clamp(sh.duration||500,100,lv===3?1000:3000)},
    voice:{voice:Object.assign({},voice)}
   }};
 });
}
function gfSegDist(p,a,b){
 const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy;
 let t=L?((p.x-a.x)*dx+(p.y-a.y)*dy)/L:0;t=Math.max(0,Math.min(1,t));
 return Math.hypot(p.x-(a.x+t*dx),p.y-(a.y+t*dy));
}
function gfEdgeDist(g,pos){
 if(!g||!pos)return 0;
 if(Array.isArray(g.rects)&&g.rects.length){
  const rs=gfRects(g);if(gfInRects(rs,pos))return 0;
  let m=Infinity;rs.forEach(r=>{for(let i=0;i<4;i++)m=Math.min(m,gfSegDist(pos,r[i],r[(i+1)%4]));});
  return Math.round(m*GF_SCALE);
 }
 if(g.shape==='quad'){
  if(fzInZone(g,pos))return 0;
  const pts=gfPoints(g);let m=Infinity;
  for(let i=0;i<pts.length;i++)m=Math.min(m,gfSegDist(pos,pts[i],pts[(i+1)%pts.length]));
  return Math.round(m*GF_SCALE);
 }
 const c=g.center||{x:50,y:50},r=(Number(g.radius)||150)/GF_SCALE;
 return Math.round(Math.max(0,Math.hypot(pos.x-c.x,pos.y-c.y)-r)*GF_SCALE);
}
function gfBaseLevel(g,pos){
 const edge=gfEdgeDist(g,pos);
 if(edge<=0)return 0;
 const lv=gfLevels(g.levels,g.warn);
 let n=1;
 for(let i=0;i<lv.length;i++){n=lv[i].level;if(edge<=lv[i].dist)break;}
 for(let k=n;k>=1;k--)if(lv[k-1].enabled!==false)return k;
 return 1;
}
function gfEffLevel(g,pos){
 const base=gfBaseLevel(g,pos);
 if(!base)return {level:0,base:0,adj:0,actions:[],edge:0};
 const cfg=gfLevels(g.levels,g.warn),t=view.fenceTrend[g.id]||{},adj=Math.max(-1,Math.min(1,Number(t.adj)||0));
 let level=Math.max(1,Math.min(4,base+adj));
 while(level>1&&cfg[level-1].enabled===false)level--;
 let actions=cfg[level-1].actions.slice();
 // 电击绝不自动触发：只在用户已授权且手动勾选时才随等级下发
 if(actions.indexOf('shock')>=0&&!state.shockEnabled)actions=actions.filter(a=>a!=='shock');
 return {level,base,adj,actions,edge:gfEdgeDist(g,pos)};
}
function gfTrackTrend(g,pos){
 if(!g||!pos)return;
 const now=Date.now(),tr=view.fenceTrend[g.id]||(view.fenceTrend[g.id]={last:0,approach:0,retreat:0,adj:0,at:0});
 if(now-tr.at<1000)return;
 tr.at=now;
 const edge=gfEdgeDist(g,pos);
 if(!tr.last){tr.last=edge;return;}
 const d=edge-tr.last;tr.last=edge;
 if(d<=-GF_TREND_MIN){tr.approach++;tr.retreat=0;}
 else if(d>=GF_TREND_MIN){tr.retreat++;tr.approach=0;}
 else {tr.approach=0;tr.retreat=0;}
 if(tr.approach>=2&&tr.adj>-1){tr.adj--;tr.approach=0;}
 if(tr.retreat>=2&&tr.adj<1){tr.adj++;tr.retreat=0;}
}
// 附近围栏提示已移至首页入口（fenceEntryPrompt），控制台内不再显示建议卡
// ===== 离开模式提醒：主人带宠长期外出（宠物离栏>50m 且主人在旁<5m 持续10分钟）=====
// 演示：view.fenceAwayDemo 打开即模拟「主人带宠外出、近场 <5m」；真实条件为设备定位 + 授权手机近场/BLE 双判。
function fzAwayState(){return view.fenceAway||(view.fenceAway={});}
function fzAwayTick(g,pos){
 if(!g||!g.enabled||!pos||!view.fenceAwayDemo){return;}
 const st=fzAwayState(),key=g.id,now=Date.now();
 let s=st[key];
 if(!s)s=st[key]={since:0,held:0,reminds:0,lastRemind:0,pending:false,done:false};
 if(s.done)return;
 const edge=gfEdgeDist(g,pos);
 if(edge<=AWAY_OUT_DIST){s.since=0;s.held=0;return;} // 回到 50m 内则重新计时
 if(!s.since)s.since=now;
 const held=(now-s.since)*AWAY_SPEED; // 演示加速：60×，10 分钟≈10 秒
 s.held=held;
 if(held<AWAY_HOLD_MS||s.pending)return;
 if(s.reminds>=AWAY_MAX){fzAwayAutoOff(g,s);return;}
 const need=AWAY_HOLD_MS+s.reminds*AWAY_GAP_MS;
 if(held<need)return;
 s.reminds=(s.reminds||0)+1;s.pending=true;fzAwayPrompt(g,s);
}
function fzAwayPrompt(g,s){
 const p=pet();
 const body=`<p class="fz-hint">${esc(p?p.name:'Your pet')} has stayed ${AWAY_OUT_DIST}+ m outside “${esc(g.name)}” for ${AWAY_HOLD_MS/60000} min while right next to you. Still need this fence?</p><p class="fz-away-count">Reminder ${s.reminds} of ${AWAY_MAX} · no reply turns alerts off automatically</p><button class="primary fz-wide" data-action="fz-away-keep" data-id="${esc(g.id)}" style="margin-bottom:8px">Keep fence on</button>`;
 modal('Away from home','',null,null,body,'Later');
}
function fzAwayAutoOff(g,s){
 s.done=true;s.pending=false;
 g.enabled=false;g.sync='draft';g.updatedAt=gfStamp();
 save();if(current.page==='fence')render(true);
 toast('Fence alerts off — no confirmation after 3 reminders');
}
function fzAwayRemain(g){
 const s=fzAwayState()[g.id];if(!s||s.done||!s.held)return '';
 const left=Math.max(0,Math.ceil((AWAY_HOLD_MS-s.held)/1000/AWAY_SPEED));
 return left>0?`Away ${left}s · reminder ${s.reminds||0}/${AWAY_MAX}`:`Away · reminder ${s.reminds||0}/${AWAY_MAX}`;
}
function fzInDepth(g,pos){
 if(!g||!pos)return 0;
 if(Array.isArray(g.rects)&&g.rects.length){
  const rs=gfRects(g);let m=Infinity;
  rs.forEach(r=>{for(let i=0;i<4;i++)m=Math.min(m,gfSegDist(pos,r[i],r[(i+1)%4]));});
  return Math.round(m*GF_SCALE);
 }
 if(g.shape==='quad'){
  const pts=gfPoints(g);let m=Infinity;
  for(let i=0;i<pts.length;i++)m=Math.min(m,gfSegDist(pos,pts[i],pts[(i+1)%pts.length]));
  return Math.round(m*GF_SCALE);
 }
 const c=g.center||{x:50,y:50},r=(Number(g.radius)||150)/GF_SCALE;
 return Math.round(Math.max(0,r-Math.hypot(pos.x-c.x,pos.y-c.y))*GF_SCALE);
}
function fzEntryCandidates(){
 const out=[];
 (state.pets||[]).forEach(p=>{
  if(!hasFenceDev(p.id))return;
  const main=gfFor(p.id)[0];
  const pos=(fzWalk.pet===p.id&&fzWalk.xy)?fzWalk.xy:fzPos(main,p.id);
  gfFor(p.id).forEach(g=>{
   if(g.enabled||g.sync==='failed')return;
   const e=gfEdgeDist(g,pos);
   // 界内按「到边界深度」、界外按 edge，统一为「离边界越近越靠前」
   const near=e<=0?fzInDepth(g,pos):e;
   if(e<=200)out.push({petId:p.id,petName:p.name,photo:p.photo,fenceId:g.id,fenceName:g.name,edge:e,near});
  });
 });
 // 先 Inside zone，再按距离由近到远
 return out.sort((a,b)=>{
  const ai=a.edge<=0?0:1,bi=b.edge<=0?0:1;
  if(ai!==bi)return ai-bi;
  return a.near-b.near;
 });
}
function fenceEntryPrompt(){
 const list=fzEntryCandidates();
 if(!list.length){go('fence');return;}
 view.fzPick=view.fzPick||{};
 const rows=list.map(c=>{
  const picked=view.fzPick[c.petId]===c.fenceId;
  return `<button type="button" class="fz-entry-row${picked?' picked':''}" data-action="fz-pick" data-pet="${esc(c.petId)}" data-id="${esc(c.fenceId)}" aria-pressed="${picked}">${img(c.photo,'avatar',c.petName)}<span class="grow"><b>${esc(c.petName)}</b><small>${esc(c.fenceName)} · ${c.edge<=0?'Inside zone':c.edge+' m away'}</small></span><span class="fz-dot" aria-hidden="true"></span></button>`;
 }).join('');
 const picked=Object.keys(view.fzPick).length>0;
 const footer=`<button class="primary" data-action="fz-go"${picked?'':' disabled'}>Turn on fence</button><button class="secondary" data-action="fz-view">View fences</button>`;
 modal('Fences nearby','',null,null,`<p class="fz-hint">We detected your pet is inside or near a fence. Pick one fence per pet, then turn alerts on.</p><div class="fz-entry-list">${rows}</div>`,'',footer);
}
function fencePetPick(cur){
 return `<div class="pets fe-pets">${state.pets.map(x=>{const ok=hasFenceDev(x.id);
  return `<button class="pet-chip ${x.id===cur?'active':''}${ok?'':' nod'}" data-action="fe-pet" data-value="${esc(x.id)}" aria-pressed="${x.id===cur}" aria-label="${esc(x.name)}${ok?'':' — no fence device'}"><span class="pet-avatar">${img(x.photo,'',x.name)}</span><span>${esc(x.name)}</span></button>`;}).join('')}</div>`;
}
const FE_DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const FE_DAYS1=['S','M','T','W','T','F','S'];
function feDayISO(off){const d=new Date();d.setDate(d.getDate()+(off||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function feISOOf(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function feDateShort(v){
 if(!v)return '—';
 const a=String(v).split('-');if(a.length<3)return '—';
 const mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(a[1])-1]||a[1];
 return mo+' '+Number(a[2]);
}
function fePlanNew(){return {id:uid(),start:feDayISO(0),end:feDayISO(30),from:'08:00',to:'08:30',repeat:'weekly',days:[1,3,5],every:2};}
function fePlanText(pl){
 if(!pl)return '';
 const r=pl.repeat||'weekly';
 let rep;
 if(r==='daily')rep='Every day';
 else if(r==='once')rep='No repeat';
 else if(r==='custom')rep='Every '+(Number(pl.every)||2)+' days';
 else{const ds=(pl.days||[]).slice().sort((a,b)=>a-b);rep=!ds.length?'No days picked':(ds.length===7?'Every day':ds.map(x=>FE_DAYS[x]).join(', '));}
 return rep+' · '+(pl.from||'08:00')+'–'+(pl.to||'08:30');
}
const FE_PLAN_MAX=30;
function feMin(t){const a=String(t||'').split(':');if(a.length<2)return null;const h=Number(a[0]),m=Number(a[1]);return (isNaN(h)||isNaN(m))?null:h*60+m;}
function feAddMin(t,m){const v=feMin(t);if(v===null)return t;const x=(v+Number(m)+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');}
function fePlanLong(pl,lim){const a=feMin(pl&&pl.from),b=feMin(pl&&pl.to);return a!==null&&b!==null&&b>a&&(b-a)>(lim||FE_PLAN_MAX);}
function fePlanNext(pl){
 if(!pl||!pl.start||!pl.end)return null;
 const now=new Date(),end=new Date(String(pl.end)+'T23:59:59');
 if(now>end)return {expired:true};
 const start=new Date(String(pl.start)+'T00:00:00');
 const f=String(pl.from||'08:00').split(':'),g2=String(pl.to||'08:30').split(':');
 const fh=Number(f[0])||0,fm=Number(f[1])||0,th=Number(g2[0])||0,tm=Number(g2[1])||0;
 const base=new Date(Math.max(start.getTime(),now.getTime()));base.setHours(0,0,0,0);
 const rep=pl.repeat||'weekly',ev=Number(pl.every)||2;
 const tmr=new Date(now.getTime()+864e5);tmr.setHours(0,0,0,0);
 for(let i=0;i<400;i++){
  const cur=new Date(base.getTime()+i*864e5);
  if(cur>end)break;
  if(cur<start)continue;
  let hit=rep==='daily'?(Math.round((cur-start)/864e5)%ev===0):false;
  if(rep==='once')hit=cur.getTime()===start.getTime();
  else if(rep==='weekly')hit=(pl.days||[]).includes(cur.getDay());
  else if(rep==='custom')hit=(pl.customDates||[]).includes(feISOOf(cur));
  if(!hit)continue;
  const s=new Date(cur);s.setHours(fh,fm,0,0);
  const e=new Date(cur);e.setHours(th,tm,0,0);
  if(e>now)return {at:s,today:cur.toDateString()===now.toDateString(),tomorrow:cur.toDateString()===tmr.toDateString()};
 }
 return {expired:true};
}
function feNextText(nx,pl){
 if(!nx||nx.expired)return '';
 const d=nx.today?'today':(nx.tomorrow?'tomorrow':FE_DAYS[nx.at.getDay()]);
 return 'Next: '+d+' '+(pl.from||'08:00')+'–'+(pl.to||'08:30');
}
function fePlanDate(pl){return feDateShort(pl&&pl.start)+' – '+feDateShort(pl&&pl.end);}
function fenceEdit(){
 if(needPet())return needPet();
 const p=state.pets.find(x=>x.id===view.fePet)||pet();
 if(!p)return needPet();
 const dr=gfDraft();if(!dr)return '';
 if(!hasFenceDev(p.id))return fencePetPick(p.id)+empty('Location device required','Add a Smart Harness to '+p.name+', then set a fence.','device-add','Add device');
 const rects=gfRects(dr);
 const sel=Math.max(0,Math.min(rects.length-1,Number(view.feRectSel)||0));
 const bb=gfBoundsOfRects(rects),ctr={x:(bb.x1+bb.x2)/2,y:(bb.y1+bb.y2)/2};
 const w=gfWarn(dr.warn),pl=fePlace(view.fePlace),lvls=gfLevels(dr.levels,dr.warn);
 const full=gfFor(p.id).filter(g=>g.enabled&&g.id!==dr.id).length>=GF_MAX,chk=gfCheckRects(rects);
 return `${fencePetPick(p.id)}
 <div class="map gf-map" id="fe-map">
  <div class="fe-search${view.feSearchOpen?' open':''}">
   <button class="fe-search-toggle" data-action="fe-search-toggle" aria-label="${view.feSearchOpen?'Close search':'Search location'}">${icon(view.feSearchOpen?'close':'search')}</button>
   <div class="fe-search-body">
    <input id="fe-place-name" type="search" value="${esc(pl.name)}" placeholder="Search location" autocomplete="off" data-input="fe-place-search" aria-label="Search location">
    <div class="fe-search-list" id="fe-place-list" hidden></div>
   </div>
  </div>
  <div class="gf-world" id="fe-world" data-place="${esc(pl.name)}" style="transform:scale(${view.feZoom??1});transform-origin:${view.feOx??50}% ${view.feOy??50}%;--z:${view.feZoom??1};--gf-inv:${(1/(view.feZoom??1)).toFixed(4)};--river-left:${pl.river}%;--river-rot:${pl.rot}deg;--map-tint:${pl.tint}">
   <span class="river"></span>
   <div class="gf-canvas" id="fe-canvas" role="group" aria-label="Fence map">
    <svg class="gf-svg" viewBox="0 0 100 100" aria-hidden="true">
     <g id="fe-rects">${rects.map((r,i)=>`<polygon class="gf-fill${i===sel?' sel':''}" data-fe-rect="${i}" points="${gfPts(r)}"/>`).join('')}</g>
    </svg>
    <span class="gf-area-badge" id="fe-area" style="left:${ctr.x}%;top:${ctr.y}%">${gfAreaText(gfUnionArea(rects))}</span>
    ${rects.map((r,i)=>`<span class="fe-rect-no${i===sel?' sel':''}" data-fe-no="${i}" style="left:${gfRectBounds(r).x1+4}%;top:${gfRectBounds(r).y1+3}%">${i+1}</span>`).join('')}
    ${rects[sel].map((q,i)=>`<span class="gf-handle" data-gf-handle="${i}" data-gf-rect="${sel}" style="left:${q.x}%;top:${q.y}%" role="slider" aria-label="Rectangle ${sel+1} corner ${i+1}"></span>`).join('')}
   </div>
  </div>
 </div>
 <div class="fe-rect-bar">
  <span class="fe-rect-count"><b id="fe-rect-n">${rects.length}</b> / ${GF_RECT_MAX} rectangles</span><span class="grow"></span>
  ${rects.length>1?`<button class="fe-rect-x" data-action="fe-rect-remove">Remove</button>`:''}
  <button class="fe-rect-add" data-action="fe-rect-add"${rects.length>=GF_RECT_MAX?' disabled':''}>+ Add rectangle</button>
 </div>
 <p class="gf-legend">Drag corners to resize, drag inside to move, tap to select. Rectangles must overlap to save.</p>
  <label class="field">Fence name<input id="fe-name" maxlength="24" value="${esc(dr.name||'')}" placeholder="e.g. Home zone"></label>
 <div class="gf-row"><span class="grow"><b>Warning</b><small>Choose a reaction for each level</small></span><input class="toggle" type="checkbox" id="fe-warn" data-input="fe-warn" ${w.on?'checked':''} aria-label="Enable warnings"></div>
 ${w.on?`<div class="fe-warn">
  <div class="fe-planpick"><select data-input="fe-plan-select" aria-label="Select a warning plan"><option value="">Select a warning plan</option>${(state.warningPresets||[]).map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select><span class="fe-plan-or">or</span><button class="fe-plan-new" data-action="fe-plan-new">Add a new plan</button></div>
  ${view.fePlanMode==='choose'?`<p class="gf-msg">Select a saved plan or add a new one to set up warning levels.</p>`:`<div class="fe-levels">
  <div class="fe-auto"><label class="fe-autochk"><input type="checkbox" data-input="fe-auto" ${view.feAutoMatch?'checked':''}><span>Auto-suggest by pet location</span></label><small>When ${esc(p.name)} is close to a saved fence, offer to turn its alerts on.</small></div>
  ${lvls.map((lv,i)=>{
   const range=i===0?'At the fence line':`${lvls[i-1].dist}–${lv.dist} m out`;
   const num=(lbl,val,min,max,input,unit)=>`<span class="fe-num">${lbl} <input type="number" min="${min}" max="${max}" step="${unit==='ms'?100:1}" value="${val}" data-input="${input}" data-lv="${i}" aria-label="Level ${i+1} ${lbl}"> ${unit}</span>`;
   const row=(k,label,ico,body)=>{
    const on=lv.actions.indexOf(k)>=0,lock=k==='shock'&&!state.shockEnabled;
    return `<div class="fe-arow${on?' on':''}${lock?' lock':''}"><label class="fe-amain"><input type="checkbox" data-input="fe-lvl-act" data-lv="${i}" data-act="${k}" ${on?'checked':''} ${lock?'disabled':''} ${lock?'title':'aria-label'}="${lock?'Set up Shock on the live view first':`Level ${i+1} ${label}`}"><span class="fe-box">${icon('check')}</span>${icon(ico)}<span>${label}</span></label>${on?`<div class="fe-aparams">${body}</div>`:''}</div>`;
   };
   const vb=lv.params.vibrate,sh=lv.params.shock;
   return `<div class="fe-lvl lv${i+1}${lv.enabled?'':' off'}">
    <div class="fe-lvl-head"><span class="fe-lvl-badge">L${i+1}</span><span class="grow"><input class="fe-lvl-name" type="text" maxlength="24" value="${esc(lv.name)}" data-input="fe-lvl-name" data-lv="${i}" aria-label="Level ${i+1} name"><small>${esc(range)}</small></span><span class="fe-lvl-range"><input type="number" min="3" max="2000" step="1" value="${lv.dist}" data-input="fe-lvl-dist" data-lv="${i}" aria-label="Level ${i+1} distance in metres"> m</span><label class="fe-lvl-sw${i<2?' fixed':''}" ${i<2?'title="Always on"':''}><input type="checkbox" data-input="fe-lvl-enabled" data-lv="${i}" ${lv.enabled?'checked':''} ${i<2?'disabled':''} aria-label="Level ${i+1} enabled"><span class="fe-sw"></span></label></div>
    ${lv.enabled?`<div class="fe-alist">
     ${row('push','Push','bell','<p class="gf-msg">App notification only — no device action.</p>')}
     ${row('vibrate','Vibrate','vibrate',num('Away by more than',vb.dist,5,200,'fe-vib-dist','m')+num('Repeat every',vb.every,1,60,'fe-vib-every','min')+`<div class="fe-pat"><span>Pattern</span>${[['short','Short'],['long','Long'],['double','Double']].map(([k,l])=>`<button class="fe-pat-btn${vb.pattern===k?' sel':''}" data-action="fe-vib-pattern" data-lv="${i}" data-value="${k}">${l}</button>`).join('')}</div>`+num('Repeat',vb.repeat,1,5,'fe-vib-repeat','times'))}
     ${row('voice','Voice','volume',gfVoiceRow(lv.params.voice,'lvl'+i))}
     ${row('shock','Shock','zap',num('Away by more than',sh.dist,5,200,'fe-shock-dist','m')+num('Repeat every',sh.every,1,60,'fe-shock-every','min')+`<span class="fe-num">Level <select data-input="fe-shock-level" data-lv="${i}" aria-label="Level ${i+1} shock intensity">${[1,2,3].map(n=>`<option value="${n}" ${sh.level===n?'selected':''}>${n} · ${['Mild','Medium','Strong'][n-1]}</option>`).join('')}</select></span>`+num('Duration',sh.duration,100,sh.level===3?1000:3000,'fe-shock-duration','ms')+(state.shockEnabled?'':'<p class="gf-msg warn">! Set up Shock on the live view first.</p>'))}
    </div>`:''}
   </div>`;
  }).join('')}
  ${lvls.some(l=>l.enabled&&!l.actions.length)?`<p class="gf-msg warn">! Pick at least one action for each enabled level.</p>`:''}
  <p class="gf-msg">Shock is never applied automatically — it always needs your confirmation.</p>
  ${gfPresetBar()}
  </div>`}
 </div>`:''}
 ${full?`<p class="gf-msg warn">! All ${GF_MAX} device slots are in use. Save first, then turn another fence off to enable this one.</p>`:''}
 <p class="gf-msg${chk.ok?(chk.warn?' warn':''):' err'}" id="fe-msg">${chk.ok?(chk.warn?'! '+chk.warn:''):'× '+chk.msg}</p>
 <div class="gf-btn-row">
  ${action('fence-save','Save','primary gf-save2','data-value="save"')}
 </div>`;
}
const GF_HISTORY=[
 {id:'h1',pet:'lucky',fence:'Home zone',kind:'regular',day:'Today',from:'08:00',to:'08:32',dur:'32 min',where:'Elm Street',out:'84 m outside',alerts:[{t:'08:14',l:2,a:'Vibrate · L2'},{t:'08:23',l:1,a:'Push · L1'}],sum:'Left the zone twice near Elm Street and settled right after the vibrate. Short, low-risk session.'},
 {id:'h3',pet:'lucky',fence:'Cabin gate',kind:'regular',day:'Nov 28',from:'07:40',to:'08:05',dur:'25 min',where:'Oak Ave',out:'120 m outside',alerts:[{t:'07:44',l:1,a:'Push · L1'},{t:'07:49',l:2,a:'Vibrate · L2'},{t:'07:53',l:3,a:'Vibrate + Voice · L3'},{t:'07:58',l:3,a:'Vibrate + Voice · L3'}],sum:'Wandered 120 m out on Oak Ave for most of the session; voice plus vibrate brought it back twice. Worth checking the north gate.'},
 {id:'h4',pet:'milo',fence:'Dog park',kind:'regular',day:'Today',from:'09:15',to:'09:40',dur:'25 min',where:'Riverside',out:'36 m outside',alerts:[{t:'09:28',l:1,a:'Push · L1'}],sum:'One short step outside Riverside, back in under a minute on the first push.'},
];
function histById(id){return GF_HISTORY.find(r=>r.id===id)||null;}
function histLevel(r){return r.alerts.reduce((m,a)=>Math.max(m,Number(a.l)||0),0);}
function histCard(r){
 const lv=histLevel(r);
 const alertTxt=r.alerts.length?`${r.alerts.length} · highest L${lv}`:'None';
 return `<article class="hi-card">
  <div class="hi-top"><b class="hi-name">${esc(r.fence)}</b></div>
  <p class="hi-when">${esc(r.day)} · ${esc(r.from)}–${esc(r.to)} · ${esc(r.dur)}</p>
  <button class="hi-row" data-go="trajectory"><span>Location</span><b>${esc(r.where)} · ${esc(r.out)}</b>${icon('arrow')}</button>
  <button class="hi-row" data-action="hist-alerts" data-id="${esc(r.id)}"><span>Alerts</span><b class="${lv>=3?'hi-lv3':''}">${alertTxt}</b>${icon('arrow')}</button>
  <button class="hi-row" data-action="hist-report" data-id="${esc(r.id)}"><span>Report</span><b>Usage report</b>${icon('arrow')}</button>
 </article>`;
}
function history(){
 if(needPet())return needPet();
 const list=GF_HISTORY.filter(r=>r.pet===pet().id);
 if(!list.length)return empty('No history yet','Each time a fence is turned on, the session shows up here.','fence','Open fence');
 return `<p class="muted">Every fence session, newest first.</p>${list.map(histCard).join('')}`;
}
function trajectory(){if(needPet())return needPet();const k=Number(view.date.replace(/-/g,''))%3;return `<p class="muted">${esc(pet().name)} · Activity trail (demo)</p><label class="field">Date<input type="date" value="${esc(view.date)}" data-change="trajectory-date"></label><div class="map"><span class="river"></span><svg viewBox="0 0 340 250" width="100%" height="100%" role="img" aria-label="Trail"><path id="trail-path" d="${['M40 180Q100 20 170 110T290 70','M40 110Q110 200 160 90T290 170','M50 180Q180 220 240 110T90 60'][k]}" stroke="#377cb2" stroke-width="3" stroke-dasharray="5 4" fill="none"/><circle id="trail-point" cx="40" cy="${k===1?110:180}" r="7" fill="#2165b0" stroke="white" stroke-width="3"/></svg></div><div class="stat-row"><div><b>${(2.4+k*.6).toFixed(1)} km</b><small>Distance</small></div><div><b>${35+k*12} min</b><small>Active time</small></div></div>${action('trail-play',icon('play')+' Play trail','primary')}${navButton('fence','Set geofence','secondary')}`;}
function checkin(){if(needPet())return needPet();return `${form('checkin',field('Check-in place (manual)','place','','text','required maxlength="60" placeholder="e.g. MoonBack Park"'),'Check in')}${heading('Check-in history')}${state.checkins.filter(c=>c.pet===pet().id).map(c=>`<div class="card"><b>${esc(c.place)}</b><p class="muted">${esc(c.time)}</p></div>`).join('')||empty('No check-ins yet','Enter a place to check in.')}`;}
function metric(){if(needPet())return needPet();const k=metricInfo[param('kind')]?param('kind'):'steps',m=metrics(),info=metricInfo[k];return `<div class="row">${img(pet().photo,'avatar',pet().name)}<div><b>${esc(pet().name)}</b><p class="muted">${info[0]}</p></div></div>${k==='heart'&&pet().abnormal?anomalyBanner(pet()):''}${rangeSelect()}<div class="card"><span class="muted">${view.range==='week'?'7-day average':'Current value'}</span><h2 style="font-size:40px;font-weight:500;margin:15px 0">${m[k]} <small style="font-size:14px">${info[1]}</small></h2><span class="badge${k==='heart'&&pet().abnormal?' warn':''}">${k==='heart'&&pet().abnormal?'High · Anomaly detected':'Normal'}</span>${chart(k,true)}</div><div class="card"><h4>About this metric</h4><p class="muted">${info[0]} shows ${esc(pet().name)}’s daily state and changes.</p></div>${navButton('ai?metric='+k,'Explain with AI','primary')}${navButton('report','View full report','secondary')}`;}
function report(){if(needPet())return needPet();const p=pet(),m=metrics();return `${p.abnormal?anomalyBanner(p):''}<div class="card soft"><p class="eyebrow">MOONBACK HEALTH REPORT</p><h2 class="serif">${esc(p.name)}’s wellness</h2><p class="muted">${esc(p.breed)} · ${p.weight} kg · ${esc(view.range==='date'?view.date:'2026-10-29')}</p><span class="badge">Health Report</span></div><div class="card"><h4>Health summary</h4>${p.abnormal?`<p class="muted">${esc(p.name)}’s data shows <b style="color:#b23b3b">Persistent High Heart Rate</b>: sustained above the normal canine range.</p>`:`<p class="muted">${esc(p.name)}’s metrics are steady, with normal activity and sleep trends.</p>`}${Object.entries(metricInfo).slice(0,6).map(([k,v])=>`<div class="list-row"><span class="grow">${v[0]}</span><b>${m[k]} ${v[1]}</b>${k==='heart'&&p.abnormal?'<span class="badge warn">High</span>':''}</div>`).join('')}</div><div class="card"><h4>Daily steps trend</h4>${chart('steps')}</div>${action('download-report','Download this pet’s HTML summary','secondary')}${navButton('vets','Send this report to a vet','primary')}`;}
function records(){if(needPet())return needPet();return `<p class="muted">${esc(pet().name)}’s health / vaccine records</p>${state.records.filter(r=>r.pet===pet().id).map(r=>`<div class="card"><div class="row between"><b>${esc(r.name)}</b>${navButton('record-edit?id='+r.id,'Edit')}</div><p class="muted">Recorded: ${esc(r.date)}<br>Next date: ${esc(r.next||'Not set')}<br>${esc(r.note)}</p>${action('delete-record','Delete record','text-btn',`data-id="${r.id}"`)}</div>`).join('')||empty('No records yet','Add your first health or vaccine record.')}${navButton('record-edit',icon('plus')+' Add record','primary')}`;}
function recordEdit(){if(needPet())return needPet();const r=state.records.find(r=>r.id===param('id'))||{};return form('record',`<p class="muted">Current pet: ${esc(pet().name)}</p>`+field('Record name','name',r.name||'','text','required maxlength="60"')+field('Date','date',r.date||today(),'date','required')+field('Next date (optional)','next',r.next||'','date')+`<label class="field">Notes<textarea name="note" maxlength="500">${esc(r.note||'')}</textarea></label>`,'Save record');}

/* ===== Genetic Test & Vaccination (2026-11-17) ===== */
const gtStatus={submitted:{label:'Sample submitted',cls:'gt-sub'},shipping:{label:'In transit',cls:'gt-ship'},testing:{label:'Testing in progress',cls:'gt-test'},ready:{label:'Report ready',cls:'gt-ready'}};
function gtReportFor(g){
 const key=(g.petInfo&&g.petInfo.breed)||'';
 return {breed:key||'Mixed breed',composition:[['Golden Retriever',86],['Labrador Retriever',9],['Other',5]],
  risks:[['Hip dysplasia','Low risk','ok'],['Exercise-induced collapse','Carrier','warn'],['Progressive retinal atrophy','Clear','ok']],
  traits:[['Coat type','Double coat'],['Expected adult weight','25-32 kg'],['Energy level','High']],
  generated:g.reportAt||today()};
}
function genetic(){
 if(needPet())return needPet();
 if((state.geneticTests||[]).some(g=>g&&g.unseen!==false)){(state.geneticTests||[]).forEach(g=>{if(g)g.unseen=false;});save();}
 const p=pet(),showAll=!!param('all'),all=state.geneticTests.slice().sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)));
 const list=showAll?all:all.filter(g=>g.pet===p.id);
 const card=g=>{const st=gtStatus[g.status]||gtStatus.submitted,info=g.petInfo||p;
  const trackBtn=action('gt-track',icon('truck')+(g.tracking?' Edit tracking number':' Enter tracking number'),'secondary',`data-id="${g.id}"`);
  const steps=[['Submitted',g.submittedAt],['Shipping',g.shippingAt],['Testing',g.testingAt],['Report',g.reportAt]].map(([lbl,d])=>`<div class="gt-step${d?' done':''}"><span class="gt-dot"></span><small>${lbl}${d?'<br>'+esc(d):''}</small></div>`).join('');
  let act='', viewDetails='';
  const isReady=g.status==='ready';
  const defaultExpanded = !isReady;
  const expanded = (view.gtExpanded||{})[g.id] !== undefined ? (view.gtExpanded||{})[g.id] : defaultExpanded;
  const arrow = expanded?'▲':'▼';
  viewDetails=`<span class="gt-viewdetails" data-action="gt-toggle-track" data-id="${g.id}"><span class="gt-arr">${arrow}</span><span class="gt-track-label">View details</span></span>`;
  if(isReady){
    act=`<div class="gt-ready-row">${navButton('genetic-report?id='+g.id,icon('dna')+' View Report','primary')}${g.reportAt?'<span class="gt-report-date">'+esc(g.reportAt)+'</span>':''}</div>`;
  } else if(g.status==='submitted'||g.status==='shipping'){
    act=(g.tracking?'<span class="gt-shipinfo">'+icon('truck')+' '+esc(g.carrier||'Carrier')+' · '+esc(g.tracking)+'</span>':trackBtn);
  }
  return `<div class="card gt-card">
   <div class="row between"><b>${icon('dna')} ${esc(g.kitId)}</b><span class="badge ${st.cls}">${st.label}</span></div>
   <p class="muted gt-info-line">${esc(info.name)} · ${esc(info.breed)} · ${esc(info.sex)}<br>Submitted ${esc(g.submittedAt||'—')}${viewDetails}</p>
   <div class="gt-track${expanded?'':' collapsed'}" data-gt-track="${g.id}">${steps}</div>
   <div class="gt-actions">${act}</div>
  </div>`;};
 return `${petStrip(false,false)}<p class="muted">${showAll?'All DNA test kits and reports':'DNA test kits and reports for '+esc(p.name)}.</p>`
  +(list.length?list.map(card).join(''):empty('No genetic tests yet','Tap + at the top right to add a kit and track your pet’s DNA test and report.'))
  +`<p class="muted gt-note">Status flow: Sample submitted → Shipping (enter tracking number) → Testing in progress (read-only) → Report ready. Sample data only.</p>`;
}
function geneticNew(){
 if(needPet())return needPet();
 const step=view.gtStep||'scan';
 const stepBar=`<div class="gt-newsteps"><span class="${step==='scan'?'on':''}">1 · Scan kit</span><span class="${step==='info'?'on':''}">2 · Pet info</span></div>`;
 if(step==='scan')return `${stepBar}<div class="gt-scan">${icon('dna')}<h3 class="serif">Scan the kit QR code</h3><p class="muted">Point the camera at the QR code on the Genetic Test kit box to link it to your pet.</p><div class="gt-scanbox"><span class="gt-corner tl"></span><span class="gt-corner tr"></span><span class="gt-corner bl"></span><span class="gt-corner br"></span><span class="gt-scanline"></span>${icon('dna')}</div>${action('gt-scan',icon('camera')+' Scan QR code','primary')}${navButton('genetic','Cancel','text-btn')}</div>`;
 const kit=view.gtKit||'MB-DNA-'+String(Date.now()).slice(-6);
 const pets=state.pets||[];
 const selId=view.gtPet||pets[0]?.id||'';
 const sel=pets.find(x=>x.id===selId)||{};
 return `${stepBar}<div class="card soft"><b>${icon('dna')} Kit ${esc(kit)}</b><p class="muted">Confirm the pet details below. This information will be sent with the sample.</p></div>`
  +form('gt-info',
    `<p class="muted">Pet information · editable before submission</p>`
    +selectField('Pet','pet',pets.map(x=>[x.id,x.name]),selId,`data-change="gt-pet"`)
    +field('Type','type',sel.type||'Dog','text','required maxlength="40"')
    +field('Breed','breed',sel.breed||'','text','required maxlength="60"')
    +field('Sex','sex',sel.sex||'Male','text','required maxlength="20"')
    +field('Date of birth','birth',sel.birth||'','date')
    +field('Weight (kg)','weight',sel.weight||'','number','min="1" max="120" step="0.1"')
    ,'Confirm & create record')
  +action('gt-back',icon('back')+' Back to scan','text-btn');
}
function geneticReport(){
 if(needPet())return needPet();
 const g=state.geneticTests.find(x=>x.id===param('id'));
 if(!g)return empty('Report not found','It may have been removed.','genetic','Back to Genetic Test');
 const r=gtReportFor(g),info=g.petInfo||pet();
 return `<div class="card gt-rhead"><p class="eyebrow">MOONBACK · GENETIC TEST REPORT</p><h2 class="serif">${esc(info.name)}’s DNA report</h2><p class="muted">Kit ${esc(g.kitId)} · ${esc(r.breed)}<br>Generated ${esc(r.generated)}</p><span class="badge gt-ready">✓ Report ready</span></div>`
  +`<div class="card"><h4>Breed composition</h4>${r.composition.map(([n,v])=>`<div class="gt-bar-row"><span>${esc(n)}</span><b>${v}%</b><div class="gt-bar"><span style="width:${v}%"></span></div></div>`).join('')}</div>`
  +`<div class="card"><h4>Genetic health risks</h4>${r.risks.map(([n,v,c])=>`<div class="list-row"><span class="grow">${esc(n)}</span><span class="badge ${c==='ok'?'':'warn'}">${esc(v)}</span></div>`).join('')}</div>`
  +`<div class="card"><h4>Traits</h4>${r.traits.map(([k,v])=>`<div class="list-row"><span class="grow">${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`
  +`<p class="muted gt-note">This sample report is for demonstration only. It is not a veterinary diagnosis. Consult a qualified veterinarian before making health decisions.</p>`
  +navButton('genetic','Back to Genetic Test','secondary');
}
function nextVaccination(){
 const list=state.vaccinations.filter(v=>v.pet===pet().id&&v.next);
 if(!list.length)return null;
 return list.slice().sort((a,b)=>String(a.next).localeCompare(String(b.next)))[0];
}
function daysUntil(date){
 const d=new Date(date+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);
 return Math.round((d-now)/86400000);
}
function vaccines(){
 if(needPet())return needPet();
 const p=pet(),list=state.vaccinations.filter(v=>v.pet===p.id).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const next=nextVaccination();
 const nextCard=next?`<div class="card soft vac-next">${icon('calcheck')}<div class="grow"><small>Next vaccination</small><b>${esc(next.name)}</b><span class="muted">Due ${esc(next.next)} · ${daysUntil(next.next)>0?'in '+daysUntil(next.next)+' days':daysUntil(next.next)===0?'today':'overdue'}</span></div></div>`:`<div class="card soft vac-next">${icon('calcheck')}<div class="grow"><small>Next vaccination</small><b>Not scheduled</b><span class="muted">Add a record with a next due date.</span></div></div>`;
 const card=v=>`<div class="card vac-card"><div class="row between"><b>${icon('syringe')} ${esc(v.name)}</b>${action('vac-delete',icon('trash'),'danger gt-del',`data-id="${v.id}" aria-label="Delete vaccination"`)}</div><p class="muted">Administered ${esc(v.date)}<br>${v.next?'Next due '+esc(v.next)+'<br>':''}${v.dose?'Dose '+esc(v.dose)+' · ':''}${esc(v.vet||'')}${v.note?'<br>'+esc(v.note):''}</p></div>`;
 return nextCard
  +heading('Vaccination history')
  +(list.length?list.map(card).join(''):empty('No vaccination records yet','Add your pet’s first vaccination record.'))
  +navButton('vaccine-add',icon('plus')+' Add vaccination record','primary');
}
function vaccineAdd(){
 if(needPet())return needPet();
 return `<p class="muted">Current pet: ${esc(pet().name)}</p>`
  +form('vaccine',
    field('Vaccine name','name','','text','required maxlength="80" placeholder="e.g. Rabies"')
   +field('Date administered','date',today(),'date','required')
   +field('Next due date (optional)','next',(()=>{const d=new Date();return d.getFullYear()+1+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})(),'date')
    +field('Dose (optional)','dose','','text','maxlength="30" placeholder="e.g. 1 mL"')
    +field('Vet / clinic (optional)','vet','','text','maxlength="80"')
    +`<label class="field">Notes<textarea name="note" maxlength="500"></textarea></label>`
    ,'Save vaccination record');
}

const vetsData=[{id:'vet1',name:'Dr. Emma Wilson',specialty:'General care · Internal medicine / daily health',photo:'vet_1.png'},{id:'vet2',name:'Dr. James Chen',specialty:'Nutrition & behavior',photo:'vet_2.png'},{id:'vet3',name:'Dr. Olivia Martin',specialty:'Preventive care',photo:'vet_3.png'}];
function vets(){return `${vetsData.map(v=>`<div class="card"><div class="row">${img(v.photo,'avatar lg',v.name)}<div class="grow"><b>${v.name}</b><p class="muted">${v.specialty}</p><span class="badge">✓ Verified</span></div></div>${navButton('vet-detail?id='+v.id,'View details & consult','secondary')}</div>`).join('')}${navButton('consult-history','View consultations','secondary')}`;}
function vetDetail(){if(needPet())return needPet();const v=vetsData.find(x=>x.id===param('id'))||vetsData[0];return `<div class="center">${img(v.photo,'avatar lg',v.name)}<h3>${v.name}</h3><p class="muted">${v.specialty}</p><p class="muted">Focused on everyday wellbeing and long-term health. This is a preset vet profile and consultation flow.</p></div>${form('consult-start',petSelect('Pet for this consultation',pet().id,'consult-pet')+'<label class="checkbox"><input type="checkbox" name="share">Share this pet’s report</label>','Start consultation')}`;}
function consult(){const c=state.consultations.find(c=>c.id===param('id'));if(!c)return empty('Pick a vet first','Start a consultation from the online vet list.','vets','Pick a vet');const v=vetsData.find(v=>v.id===c.vet)||vetsData[0];return `<div class="chat-pet">${img(v.photo,'avatar',v.name)}<span>${v.name}<br><small>${esc(c.petName)} · ${c.ended?'Ended':'In progress'}</small></span></div><div class="chat-messages">${c.messages.map(m=>`<div class="bubble ${m.role==='user'?'user':''}">${esc(m.text)}</div>`).join('')}</div>${c.ended?'':messageForm('consult','Write your question…')+action('end-consult','End this consultation','secondary')}${navButton('consult-history','View consultation history','text-btn')}`;}
function consultHistory(){return state.consultations.length?state.consultations.slice().reverse().map(c=>`<button class="device-card" data-go="consult?id=${c.id}">${img((vetsData.find(v=>v.id===c.vet)||vetsData[0]).photo,'','Vet avatar')}<span class="info"><b>${esc(c.petName)} · ${(vetsData.find(v=>v.id===c.vet)||vetsData[0]).name}</b><small>${esc(c.time)}<br>${c.ended?'Ended':'In progress'}</small></span>${icon('arrow')}</button>`).join('')+navButton('vets','Start a new consultation','primary'):empty('No consultations yet','Pick a vet to try the consultation flow.','vets','Pick a vet');}
function messageForm(name,placeholder){return form(name,`<div class="chat-compose"><input name="message" maxlength="500" placeholder="${placeholder}" aria-label="Message" required><button type="submit" aria-label="Send message">${icon('send')}</button></div>`,'').replace('<button class="primary" type="submit"></button>','');}
function publish(){const topics=[['PetLife','1.2M views'],['DailyWalk','845K views'],['CatLife','3.4M views'],['Health','2.1M views'],['Funny','986K views'],['Cute','4.7M views']];if(!publishDraft.tags&&param('tag'))publishDraft.tags=param('tag');const sel=Array.from(new Set(String(publishDraft.tags||'').split(/[,\s]+/).filter(Boolean)));const chips=sel.map(x=>`<span class="topic-chip">#${esc(x)}<button class="topic-chip-del" data-action="remove-topic" data-value="${esc(x)}" type="button" aria-label="Remove ${esc(x)}">${icon('close')}</button></span>`).join('');const items=topics.filter(([x])=>!sel.includes(x)).map(([x,v])=>`<button class="topic-item" data-action="set-topic" data-value="${esc(x)}" type="button"><span><span class="topic-hash">#</span>${esc(x)}</span><small>${esc(v)}</small></button>`).join('');return `<form data-form="publish" class="publish-form"><p class="form-error" role="alert"></p><div class="publish-body"><div class="photo-section"><button class="photo-plus" data-action="pick-photo" type="button">${icon('plus')}<span>Add photos</span></button><input type="file" accept="image/*" multiple data-change="upload" style="display:none"><div class="photo-grid">${pendingPhotos.map((u,i)=>`<div class="photo-wrap">${img(u,'','Photo to publish')}<button class="photo-del" data-action="remove-photo" data-index="${i}" type="button">${icon('close')}</button></div>`).join('')}</div><small class="photo-cap">Up to 9 photos · JPG/JPEG/PNG/GIF</small></div><label class="field">What’s new with your little friend?<textarea name="body" required maxlength="500" placeholder="Share a moment with your pet…">${esc(publishDraft.body)}</textarea><span class="char-count"><span id="pub-count">${publishDraft.body.length}</span>/500</span></label><div class="topic-section"><div class="topic-input-wrap" data-action="topic-focus"><div class="topic-chips">${chips}</div><input class="topic-input" type="text" data-input="topic-input" placeholder="${sel.length?'#tag':'#Tag'}" aria-label="Add a topic"></div><div class="topic-panel"><div class="topic-list"${view.topicPanelOpen?'':' hidden'}>${items||'<p class="topic-none">All topics selected</p>'}</div></div></div></div><div class="publish-footer"><button class="publish-submit" type="submit">Publish</button></div></form>`;}
function story(){const idx=Number(param('index',String(view.storyIndex)))%authors.length,a=authors[idx];view.storyIndex=idx;return `<div class="story">${img(a.photo,'','Pet story')}<span class="story-name">${esc(a.name)} · Today</span></div><div class="row between" style="margin:16px 0">${navButton('story?index='+((idx+authors.length-1)%authors.length),'← Previous')}${navButton('author?id='+a.id,'View author')}${navButton('story?index='+((idx+1)%authors.length),'Next →')}</div>`;}
function topic(){const tag=param('tag','PetLife'),posts=state.posts.filter(p=>p.tags.includes(tag));return `<h2 class="serif">#${esc(tag)}</h2><p class="muted">${posts.length} posts</p>${posts.map(p=>postCard(p)).join('')||empty('Nothing here yet','Share a post with this topic.')}${navButton('publish?tag='+encodeURIComponent(tag),'Post to this topic','primary')}`;}
/* ===== Messages (2026-11-18): three activity categories ===== */
const msgFeeds={
 likes:[
  {a:'sophie',act:'liked your post',snip:'A little sunshine with Lucky. 🐾',t:'09:41',go:'post?id=my-post0',thumb:'ins_p6.jpg',unread:true},
  {a:'oliver',act:'saved your post',snip:'Milo and his favorite window.',t:'09:12',go:'post?id=my-post1',thumb:'ins_p7.jpg',unread:true},
  {a:'luna',act:'liked your post',snip:'Coco is ready for a new adventure.',t:'08:35',go:'post?id=my-post2',thumb:'real_coco_sleep.jpg',unread:true},
  {a:'max',act:'saved your post',snip:'A little sunshine with Lucky. 🐾',t:'Yesterday',go:'post?id=my-post0',thumb:'ins_p6.jpg'},
  {a:'coco',act:'liked your post',snip:'Milo and his favorite window.',t:'2 days ago',go:'post?id=my-post1',thumb:'ins_p7.jpg'}
 ],
 follows:[
  {a:'luna',act:'followed you',snip:'Seattle',t:'08:12',go:'author?id=luna',unread:true},
  {a:'max',act:'visited your profile',snip:'Portland',t:'Yesterday',go:'author?id=max',unread:true},
  {a:'coco',act:'followed you',snip:'San Diego',t:'2 days ago',go:'author?id=coco'},
  {a:'oliver',act:'visited your profile',snip:'Los Angeles',t:'3 days ago',go:'author?id=oliver'}
 ],
 comments:[
  {a:'sophie',act:'left a comment',snip:'So cute! Lucky looks so happy.',t:'09:20',go:'post?id=my-post0',thumb:'ins_p6.jpg',unread:true},
  {a:'oliver',act:'replied to you',snip:'Thanks! Milo says hi 🐾',t:'08:05',go:'post?id=post1',thumb:'ins_p4.jpg',unread:true},
  {a:'luna',act:'left a comment',snip:'What a lovely afternoon.',t:'Yesterday',go:'post?id=my-post1',thumb:'ins_p7.jpg'},
  {a:'max',act:'left a comment',snip:'Where did you get that harness?',t:'2 days ago',go:'post?id=my-post2',thumb:'real_coco_sleep.jpg'}
 ]
};
const msgMeta={likes:{title:'Likes & Saves',ico:'paw',cls:'likes'},follows:{title:'Follows & Visitors',ico:'profile',cls:'follows'},comments:{title:'Comments',ico:'comment',cls:'comments'}};
function msgUnread(k){return msgFeeds[k].filter(m=>m.unread).length;}
function messages(){const tab=msgMeta[view.msgTab]?view.msgTab:'likes';return `<div class="msg-tabs">${Object.keys(msgMeta).map(k=>{const m=msgMeta[k],n=msgUnread(k);return `<button class="msg-tab${k===tab?' on':''}" data-action="msg-tab" data-value="${k}" aria-pressed="${k===tab}"><span class="msg-tab-ic ${m.cls}">${icon(m.ico)}${n?`<span class="msg-badge">${n}</span>`:''}</span><span class="msg-tab-tx">${m.title}</span></button>`;}).join('')}</div>`+msgList(tab);}
function msgList(k){const list=msgFeeds[k]||[];if(!list.length)return empty('Nothing here yet','New activity will appear here.');return `<div class="msg-list">${list.map(x=>{const a=author(x.a);return `<button class="msg-item" data-go="${esc(x.go||'discover')}">${img(a.avatar,'avatar',a.name)}<span class="msg-body"><b>${esc(a.name)}</b> ${esc(x.act)}<span class="msg-snip">${esc(x.snip)}</span></span><span class="msg-side"><span class="msg-time">${esc(x.t)}</span>${x.thumb?img(x.thumb,'msg-thumb','Related post'):''}</span></button>`;}).join('')}</div>`;}
function chat(){const a=author(param('id',authors[0].id)),msgs=state.chats[a.id]||[{role:'assistant',text:'Hi! How is your pet doing? 🐾'}];return `<div class="chat-pet">${img(a.avatar,'avatar',a.name)}<span>${esc(a.name)}<br><small>Chat</small></span></div><div class="chat-messages">${msgs.map(m=>`<div class="bubble ${m.role==='user'?'user':''}">${esc(m.text)}</div>`).join('')}</div>${messageForm('chat','Send a message…')}`;}
function friends(){const kind=param('kind','friends');if(kind==='posts')return `<h3>My posts</h3>${postGrid(state.posts.filter(p=>p.author==='me'))}${navButton('publish','New post','primary')}`;const ids=kind==='followers'?authors.slice(0,3).map(a=>a.id):kind==='following'?state.following:state.friends;return `${segments([['friends','Friends'],['followers','Followers'],['following','Following']],kind,'friends-kind')}${ids.map(id=>{const a=author(id);return `<button class="list-row" data-go="author?id=${a.id}">${img(a.avatar,'avatar',a.name)}<span class="grow"><b>${esc(a.name)}</b><small style="display:block">${esc(a.location)}</small></span>${icon('arrow')}</button>`;}).join('')||empty('No users yet','Follow creators or add friends in Discover.')}${navButton('friend-add','Add friend','primary')}`;}
function friendAdd(){const matches=authors.filter(a=>!view.friendSearch||a.name.toLowerCase().includes(view.friendSearch.toLowerCase()));return `${form('friend-search',field('Search name','keyword',view.friendSearch,'text','maxlength="50" placeholder="e.g. sophie"'),'Search')}${matches.map(a=>`<div class="list-row">${img(a.avatar,'avatar',a.name)}<div class="grow"><b>${esc(a.name)}</b><p class="muted">${esc(a.location)}</p></div>${action('friend-request',state.friends.includes(a.id)?'Friends':state.sentRequests.includes(a.id)?'Requested':'Request','text-btn',`data-id="${a.id}"`)}</div>`).join('')||empty('No matching users','Try sophie, oliver, luna, max or coco.')}`;}
function friendRequests(){return state.requests.map(r=>{const a=author(r.author);return `<div class="card"><div class="row">${img(a.avatar,'avatar',a.name)}<div class="grow"><b>${esc(a.name)}</b><p class="muted">Wants to be your friend</p></div></div>${r.status==='pending'?`<div class="row">${action('accept-friend','Accept','primary',`data-id="${a.id}"`)}${action('ignore-friend','Ignore','secondary',`data-id="${a.id}"`)}</div>`:`<p class="badge">${r.status==='accepted'?'Accepted':'Ignored'}</p>`}</div>`;}).join('')||empty('No requests','Friend requests you receive appear here.');}
const products=[{id:'p1',name:'Daily Balance · Dog food',price:129,image:'home_dev_feeder.jpg',desc:'A balanced formula for everyday feeding.'},{id:'p2',name:'Smart Water Fountain',price:299,image:'home_dev_fountain.jpg',desc:'Smart watering demo — care for every day’s hydration.'},{id:'p3',name:'Comfort Smart Bed',price:599,image:'home_dev_bed.jpg',desc:'A cosy resting spot made for your companion.'}];
function mall(){return `<div class="card soft"><h2 class="serif">Little things,<br>happier pets.</h2></div>${products.map(p=>`<button class="device-card" data-go="product?id=${p.id}">${img(p.image,'',p.name)}<span class="info"><b>${esc(p.name)}</b><small>$ ${p.price}</small></span>${icon('arrow')}</button>`).join('')}`;}
function product(){const p=products.find(p=>p.id===param('id'))||products[0];return `<div class="center">${img(p.image,'report',p.name)}<h3>${p.name}</h3><p class="muted">${p.desc}</p><h2>$ ${p.price}</h2></div>${form('cart',field('Quantity','quantity',1,'number','required min="1" max="99" step="1"'),'Add to cart')}`;}
function settings(){return `<div class="setting-group">${row('Profile','personal','profile')}${row('My pets','pets','paw')}${row('My devices','devices','device')}</div><div class="setting-group">${row('Notifications','notifications','bell',state.notifications?'':'Off')}${row('App update','app-update','device')}${row('Firmware update','firmware','refresh')}</div><div class="setting-group">${row('Help &amp; Feedback','help','search')}${row('About MoonBack','about','info')}${row('Terms &amp; Privacy','agreement','lock')}</div>${action('logout','Sign out','danger')}${action('switch-account','Switch account','secondary')}`;}
function appUpdate(){const st=view.appUpdateState;return `<div class="card center"><span class="badge">${icon('device')}MoonBack</span><h2 class="serif" style="margin:12px 0 6px">MoonBack for iOS</h2><p class="muted">Version 1.0.0 · Build 120</p></div><div class="card"><div class="list-row"><span class="grow">Current version</span><b>1.0.0 (120)</b></div><div class="list-row"><span class="grow">Released</span><span>Nov 12, 2026</span></div></div>${action('check-update','Check for updates','primary')}${st==='latest'?`<p class="upd-note ok">You're on the latest version.</p>`:''}<p class="upd-note">Updates are delivered through the App Store.</p>`;}
const NOTIF_GROUPS=[
 ['Device alerts','device',[['offline','Device offline'],['battery','Low battery'],['error','Device errors']]],
 ['Data alerts','data',[['collect','Data collection issues'],['sync','Sync failures']]],
 ['Service messages','service',[['account','Membership & billing'],['updates','App & firmware updates']]],
 ['Community alerts','community',[['likes','Likes & saves'],['comments','Comments & replies'],['follows','New followers & visitors']]]
];
function notifPage(){const on=state.notifications;
 return `<div class="setting-group"><label class="list-row">${icon('bell')}<span class="grow">Allow notifications</span><input type="checkbox" class="toggle" data-change="notifications" ${on?'checked':''} aria-label="Allow notifications"></label></div>`+
  NOTIF_GROUPS.map(([title,key,items])=>`<h4 class="notif-group">${title}</h4><div class="setting-group${on?'':' is-muted'}">${items.map(([k,label])=>`<label class="list-row"><span class="grow">${label}</span><input type="checkbox" class="toggle" data-change="notif-item" data-group="${key}" data-key="${k}" ${state.notif[key][k]?'checked':''}${on?'':' disabled'} aria-label="${esc(label)}"></label>`).join('')}</div>`).join('')+
  `<p class="notif-note">Preferences apply to push and in-app alerts.</p>`;
}
function personal(){const av=state.profile.avatar||'profile_avatar.jpg';return `<div class="pe-ava-wrap"><button class="pe-ava" data-action="avatar-sheet" aria-label="View or change profile photo">${img(av,'avatar xl',state.profile.name)}<span class="pe-cam">${icon('camera')}</span></button></div>${form('personal',field('Display name','name',state.profile.name,'text','required maxlength="30"')+field('Location','location',state.profile.location,'text','maxlength="80"')+`<label class="field">Bio<textarea name="bio" maxlength="300">${esc(state.profile.bio)}</textarea></label>`,'Save profile')}`;}
/* ===== Profile avatar: view / album / crop (2026-11-19) ===== */
var avatarCrop=null;
const AVATAR_ALBUM=['ins_p1.jpg','ins_p2.jpg','ins_p3.jpg','ins_p4.jpg','ins_p5.jpg','ins_p6.jpg','ins_p7.jpg','real_lucky_rest.jpg','real_milo_play.jpg','real_coco_sleep.jpg','lucky_b1.jpg','milo_b.jpg','coco_b2.jpg','home_pet_lucky.jpg','home_pet_milo.jpg','home_pet_coco.jpg'];
const avSrc=v=>{const s=String(v==null?'':v);return !s?BLANK_IMG:(s.startsWith('blob:')||s.startsWith('data:')||s.startsWith('assets/'))?s:'assets/'+s;};
function avOpen(html,cls){const l=$('#overlay-layer');l.className='ovl-layer '+cls;l.innerHTML=html;l.hidden=false;}
function avClose(){const l=$('#overlay-layer');if(!l||l.hidden)return;l.hidden=true;l.className='ovl-layer';l.innerHTML='';avatarCrop=null;}
function avatarSheet(){avOpen(`<div class="ovl-sheet"><div class="ovl-group"><button class="ovl-item" data-action="avatar-view">View Photo</button><button class="ovl-item" data-action="avatar-camera">Take Photo</button><button class="ovl-item" data-action="avatar-album">Choose from Album</button></div><div class="ovl-group"><button class="ovl-item" data-action="ovl-close">Cancel</button></div></div><input id="av-cam" type="file" accept="image/*" capture="user" data-change="avatar-file" style="display:none">`,'ovl-dim');}
function avatarView(src){const s=src||avSrc(state.profile.avatar||'profile_avatar.jpg');avOpen(`<div class="ovl-viewer" data-action="ovl-close"><button class="ovl-x" data-action="ovl-close" aria-label="Close">${icon('close')}</button><img src="${esc(s)}" alt="${esc(state.profile.name)}"></div>`,'ovl-dark');}
function avatarAlbum(){avOpen(`<div class="ovl-album"><div class="ovl-album-head"><button class="ovl-txt" data-action="ovl-close">Cancel</button><b>Choose photo</b><label class="ovl-file">Device<input type="file" accept="image/*" data-change="avatar-file" style="display:none"></label></div><div class="ovl-grid">${AVATAR_ALBUM.map((f,i)=>`<button class="ovl-thumb" data-action="avatar-pick" data-value="${esc(f)}" aria-label="Photo ${i+1}"><img src="assets/${esc(f)}" alt="Photo ${i+1}"></button>`).join('')}</div></div>`,'ovl-dark');}
function avatarCropStart(src){
 avOpen(`<div class="ovl-crop"><div class="ovl-crop-head"><button class="ovl-txt" data-action="ovl-close">Cancel</button><b>Move and scale</b><button class="ovl-txt ok" data-action="crop-done">Done</button></div><div class="crop-stage" id="crop-stage"><img class="crop-img" id="crop-img" alt=""><div class="crop-mask" id="crop-mask"></div><div class="crop-ring" id="crop-ring"></div></div><div class="crop-zoom"><span class="cz">-</span><input id="crop-range" type="range" min="0" max="100" value="0" step="1" aria-label="Zoom photo"><span class="cz">+</span></div></div>`,'ovl-dark');
 const im=$('#crop-img'),stage=$('#crop-stage'),ring=$('#crop-ring'),mask=$('#crop-mask'),rng=$('#crop-range');if(!im||!stage||!ring||!rng)return;
 const start=(iw,ih)=>{const W=stage.clientWidth,H=stage.clientHeight,D=Math.round(Math.min(W,H)*0.84)||200;
  ring.style.width=D+'px';ring.style.height=D+'px';ring.style.left=((W-D)/2)+'px';ring.style.top=((H-D)/2)+'px';
  if(mask)mask.style.background='radial-gradient(circle '+(D/2)+'px at 50% 50%, rgba(0,0,0,0) 0 99%, rgba(0,0,0,.58) 100%)';
  const s0=Math.max(D/iw,D/ih)*1.07;im.style.width=(iw*s0)+'px';im.style.height=(ih*s0)+'px';
  avatarCrop={img:im,iw,ih,D,s0,s:s0,x:0,y:0};
  avApply();toast('Drag to move, slide to zoom');
  const clamp=()=>{const c=avatarCrop;if(!c)return;const mx=Math.max(0,(c.iw*c.s-c.D)/2),my=Math.max(0,(c.ih*c.s-c.D)/2);c.x=Math.max(-mx,Math.min(mx,c.x));c.y=Math.max(-my,Math.min(my,c.y));};
  const zoom=v=>{const c=avatarCrop;if(!c)return;const ns=c.s0+(c.s0*3)*(v/100),r=ns/c.s;c.x*=r;c.y*=r;c.s=ns;clamp();avApply();};
  let drag=false,px=0,py=0,sx=0,sy=0;
  stage.addEventListener('pointerdown',e=>{const c=avatarCrop;if(!c)return;drag=true;px=e.clientX;py=e.clientY;sx=c.x;sy=c.y;try{stage.setPointerCapture(e.pointerId);}catch(err){}});
  stage.addEventListener('pointermove',e=>{const c=avatarCrop;if(!c||!drag)return;c.x=sx+(e.clientX-px);c.y=sy+(e.clientY-py);clamp();avApply();});
  const end=()=>{drag=false;};stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('pointerleave',end);
  rng.addEventListener('input',()=>zoom(Number(rng.value)));
  stage.addEventListener('wheel',e=>{e.preventDefault();const nv=Math.max(0,Math.min(100,Number(rng.value)-e.deltaY*0.12));rng.value=nv;zoom(nv);},{passive:false});
 };
 im.onload=()=>start(im.naturalWidth||800,im.naturalHeight||800);
 im.onerror=()=>{avClose();toast('This photo could not be loaded');};
 im.src=src;
}
function avApply(){const c=avatarCrop;if(!c)return;c.img.style.transform=`translate(calc(-50% + ${c.x}px), calc(-50% + ${c.y}px)) scale(${c.s/c.s0})`;}
function avatarCropDone(){
 const c=avatarCrop;if(!c)return;
 try{
  const sx=c.iw/2-(c.x+c.D/2)/c.s,sy=c.ih/2-(c.y+c.D/2)/c.s,sw=c.D/c.s,out=512;
  const cv=document.createElement('canvas');cv.width=cv.height=out;
  const ctx=cv.getContext('2d');ctx.drawImage(c.img,sx,sy,sw,sw,0,0,out,out);
  state.profile.avatar=cv.toDataURL('image/jpeg',0.9);
 }catch(err){
  state.profile.avatar=avSrc(c.img.getAttribute('src'));
  toast('Photo set · full cropping needs the online preview');
 }
 save();avatarCrop=null;avClose();render(true);toast('Profile photo updated');
}

/* ===== Sign-in v2 (2026-11-15): English, US market, agreement gate ===== */
const LG_GOOGLE = `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4 5.6-4z"/></svg>`;
const LG_APPLE = `<svg class="lg-ico lg-ico-apple" viewBox="0 0 24 24" fill="#000000" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.48-.12-1.04.454-2.14 1.113-2.88.733-.84 2.02-1.48 3.05-1.68zM20.5 17.1c-.55 1.26-.82 1.82-1.53 2.93-.99 1.56-2.39 3.5-4.12 3.52-1.54.01-1.94-1-4.03-.99-2.09.01-2.53 1.01-4.07.99-1.73-.02-3.05-1.77-4.04-3.33C.13 16.6-.24 11.5 1.5 8.72c1.15-1.86 2.97-2.95 4.68-2.95 1.74 0 2.83 1 4.27 1 1.39 0 2.24-1 4.28-1 1.53 0 3.15.83 4.3 2.27-3.78 2.07-3.16 7.46.47 9.06z"/></svg>`;
const LG_MAIL = `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
let lgTimer;
function lgStartTick(){
  clearInterval(lgTimer);
  const tick=()=>{
    const b=$('#lg-send'),left=Math.max(0,Math.ceil((view.lgCooldownUntil-Date.now())/1000));
    if(!b||left<=0){clearInterval(lgTimer);if(b){b.disabled=false;b.textContent='Get code';}return;}
    b.disabled=true;b.textContent=left+'s';
  };
  tick();
  lgTimer=setInterval(tick,250);
}
function lgGate(){
  const cb=$('#lg-agree'),box=$('#lg-agree-box');
  if(cb&&cb.checked){view.lgAgreed=true;if(box)box.classList.remove('lg-warn');return true;}
  if(box){box.classList.add('lg-warn');setTimeout(()=>box.classList.remove('lg-warn'),1600);}
  toast('Please agree to the Privacy Policy and Terms of Service first.');
  return false;
}
function loginV2(){
 const phone=view.lgMode==='phone';
 const code=view.lgStep==='code';
 const left=Math.max(0,Math.ceil((view.lgCooldownUntil-Date.now())/1000));
 const phoneIcon=`<svg class="lg-phone-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>`;
 const agree=`<div class="lg-agree" id="lg-agree-box"><input type="checkbox" id="lg-agree" data-change="lg-agree" ${view.lgAgreed?'checked':''} aria-label="Agree to Terms of Service and Privacy Policy"><span data-action="lg-agree-toggle">By continuing, you agree to our <button type="button" class="lg-link" data-go="terms">Terms of Service</button> and <button type="button" class="lg-link" data-go="privacy">Privacy Policy</button></span></div>`;
 const buttons=`<div class="lg-social">
   <button class="lg-sbtn lg-apple" data-action="lg-oauth" data-value="Apple ID">${LG_APPLE}<span>Continue with Apple ID</span></button>
   <button class="lg-sbtn lg-google" data-action="lg-oauth" data-value="Google">${LG_GOOGLE}<span>Continue with Google</span></button>
   <button class="lg-sbtn lg-email" data-action="lg-step" data-value="email">${LG_MAIL}<span>Continue with Email</span></button>
  </div>
  <div class="lg-or"><i></i><span>or</span><i></i></div>
  <div class="lg-alt lg-alt-top"><button type="button" class="text-btn lg-switch" data-action="lg-step" data-value="phone">${phoneIcon}Use phone number instead</button></div>`;
 const form=`<div class="lg-code-head"><button type="button" class="lg-back" data-action="lg-step" data-value="buttons">← Back</button><span class="lg-step-title">${phone?'Phone verification code':'Email verification code'}</span></div>
  <form data-form="lg-login" class="lg-form">
   <label class="lg-field">${phone?'Mobile number':'Email address'}<span class="lg-input-wrap ${phone?'has-prefix':''}">${phone?'<span class="lg-prefix">+1</span>':''}<input name="account" type="${phone?'tel':'email'}" inputmode="${phone?'tel':'email'}" autocomplete="off" placeholder="${phone?'(555) 000-0000':'you@example.com'}" required maxlength="80"></span></label>
   <div class="lg-code-row"><label class="lg-field lg-grow">Verification code<input name="code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="off" placeholder="6-digit code" required></label><button type="button" id="lg-send" class="lg-send" data-action="lg-send" ${left?'disabled':''}>${left?left+'s':'Get code'}</button></div>
   <p class="form-error" role="alert"></p>
   <button class="primary lg-submit" type="submit">Sign in</button>
  </form>
  <div class="lg-alt"><button type="button" class="text-btn lg-switch" data-action="lg-step" data-value="${phone?'email':'phone'}">${phoneIcon}${phone?'Use email instead':'Use phone number instead'}</button></div>`;
 return `<div class="lg">
  <div class="lg-hero">${img('home_logo.png','lg-logo','MoonBack')}<h1 class="lg-title">Get Started</h1></div>
  ${code?form:buttons}
  ${agree}
 </div>`;
}
function privacy(){return `<div class="lg-doc"><h2>Privacy Policy</h2><p class="muted">Last updated November 2026 - prototype copy for review</p><div class="card"><h4>What we collect</h4><p class="muted">Account details (email or mobile number), pet profiles, and data reported by Smart House and Smart Harness (Model 001).</p></div><div class="card"><h4>How we use it</h4><p class="muted">To deliver health insights, device status and account features. We do not sell personal information.</p></div><div class="card"><h4>Your choices</h4><p class="muted">You may access, correct or delete your data, and opt out of certain processing. US state privacy rights (CCPA/CPPA) apply where relevant.</p></div></div>`;}
function terms(){return `<div class="lg-doc"><h2>Terms of Service</h2><p class="muted">Last updated November 2026 - prototype copy for review</p><div class="card"><h4>Using MoonBack</h4><p class="muted">MoonBack is the companion app for Smart House and Smart Harness. You are responsible for the accuracy of the information you provide.</p></div><div class="card"><h4>Not medical advice</h4><p class="muted">Health insights are informational only and do not replace professional veterinary diagnosis or treatment.</p></div><div class="card"><h4>Account and devices</h4><p class="muted">Keep your credentials secure. Device availability may vary by region and connectivity.</p></div></div>`;}
function auth(mode='login'){const email=view.loginMode==='email',isLogin=mode==='login',isRegister=mode==='register';return `<div class="center"><div class="auth-logo">IB09</div><h2 class="auth-title">IB09 Pet</h2><p class="muted">Care beyond the everyday.</p></div><div class="auth-form">${segments([['phone','Phone'],['email','Email']],view.loginMode,'login-mode')}${form(mode,field(email?'Email address':'Phone number','account','',email?'email':'tel',`required maxlength="80" autocomplete="off" placeholder="${email?'demo@example.com':'+1 415 555 0132'}"`)+(mode==='forgot'?`<div class="row">${field('Verification code','code','','text','required maxlength="6"')}<button type="button" class="text-btn" data-action="verification-code">Get code</button></div>`:'')+field(isLogin?'Password':'New password (min 6 characters)','password','','password','required minlength="6" maxlength="64" autocomplete="off"')+(isRegister?field('Confirm password','confirm','','password','required minlength="6" maxlength="64" autocomplete="off"'):'')+(mode!=='forgot'?`<label class="checkbox"><input type="checkbox" name="agree" required><span>I have read and agree to the ${navButton('agreement','Terms & Privacy')}</span></label>`:''),isLogin?'Sign in':isRegister?'Create account':'Reset password')}${isLogin?`<div class="row between" style="margin:16px 0">${navButton('forgot','Forgot password?')}${navButton('register','Sign up')}</div>`:navButton('login','Back to sign in','secondary')}</div>`;}
function password(){return `${form('password',field('Current password (min 6 characters)','old','','password','required minlength="6" autocomplete="off"')+field('New password','password','','password','required minlength="6" maxlength="64" autocomplete="off"')+field('Confirm new password','confirm','','password','required minlength="6" maxlength="64" autocomplete="off"'),'Save changes')}`;}
function firmware(){const d=state.devices.find(d=>d.id===param('id'))||state.devices[0];if(!d)return empty('No devices yet','Add a device to see the update flow.','device-add','Add device');return `${selectField('Select device','device',state.devices.map(d=>[d.id,d.name]),d.id,'data-change="firmware-device"')}<div class="center" style="padding:30px 0">${img(devImg(d.type),'avatar lg',d.name)}<h3>${esc(d.name)}</h3><p class="muted">Current version ${state.firmware[d.id]||'1.2.0'} · ${d.online?'Online':'Offline'}</p></div><div class="card"><h4>${view.firmwareStage==='done'?'Update complete':view.firmwareStage==='ready'?'Check for updates':'New version found:  1.3.0'}</h4><p class="muted">Improves connectivity and device stability</p>${view.firmwareStage==='updating'?`<div class="progress"><span style="width:${view.firmwareProgress}%"></span></div><p class="muted">Updating… ${view.firmwareProgress}%</p>`:action(view.firmwareStage==='ready'?'firmware-check':'firmware-start',view.firmwareStage==='done'?'Update again':view.firmwareStage==='ready'?'Check for updates':'Start update','primary',`data-id="${d.id}"`)}</div>`;}
function feedback(){const mail=(state.profile&&state.profile.email)||'6572859@qq.com';return `<h2 class="fb-title">Send Feedback</h2><h4 class="fb-sub">Your Feedback</h4><form data-form="feedback" class="fb-form"><label class="fb-label">Subject<input name="subject" required maxlength="80" placeholder="Enter feedback subject"></label><label class="fb-label">Description<textarea name="body" required minlength="5" maxlength="1000" placeholder="Describe your issue or suggestion..."></textarea></label><label class="fb-check"><input type="checkbox" name="reply" data-change="fb-reply" checked><span>Please send replies to my email</span></label><input class="fb-mail" name="email" type="email" value="${esc(mail)}" maxlength="80" aria-label="Reply email"><button class="fb-submit" type="submit">Submit Feedback</button></form>${state.feedback.length?heading('Saved feedback')+state.feedback.slice().reverse().map(f=>`<div class="card"><b>${esc(f.subject||f.type||'Feedback')}</b><p class="muted">${esc(f.body)}</p><small class="muted">${esc(f.time)}</small></div>`).join(''):''}`;}
function contact(){const rows=[['mail','Email','support@moonback.com'],['phone','Phone','+1 (415) 555-0134'],['clock','Support hours','Mon–Fri · 9:00–18:00 PT']];return `<div class="card soft"><h2 class="serif">We’re here<br>for little companions.</h2><p class="muted">Questions or ideas? Tell us.</p></div><div class="card">${rows.map(([ic,label,val])=>`<button class="list-row" data-action="copy-contact" data-value="${esc(val)}">${icon(ic)}<span class="grow">${label}</span><span class="ct-val">${esc(val)}</span></button>`).join('')}</div><p class="ct-note">We usually reply within one business day. Tap a row to copy.</p>`;}
const HELP_TOPICS=[
 {cat:'Getting started',items:[
  {id:'h1',title:'Set up your MoonBack account',body:['Sign in with Apple, Google or your email.','Enter the 6-digit code we send to verify your phone number or email.','Add your pet and pair a device to start tracking.']},
  {id:'h2',title:'Pair your Smart Harness',body:['Turn the harness on and keep it close to your phone.','Scan the QR code on the device, or enter its SN code.','Choose the pet the harness belongs to and set the report interval.']},
  {id:'h3',title:'Add a pet profile',body:['Open My pets and tap +.','Scan the device or genetic test box, then fill in name, breed, age, sex, weight and height.','Upload photos and finish — health tracking starts right away.']}
 ]},
 {cat:'Devices',items:[
  {id:'h4',title:'Battery and charging',body:['A full charge lasts up to 3 days depending on the report interval.','You will get a low battery alert at 20%.','Charge with the included cable until the indicator turns green.']},
  {id:'h5',title:'Device shows offline',body:['Check that the harness is charged and within Bluetooth range.','Make sure your phone has network access.','If it stays offline for more than 10 minutes, restart the harness.']},
  {id:'h6',title:'Set up a geofence',body:['Open Geofence from Quick Access.','Choose a centre point and drag to adjust the radius.','Enable alerts to be notified when your dog leaves the zone.']}
 ]},
 {cat:'Health & AI',items:[
  {id:'h7',title:'Understand health metrics',body:['MoonBack tracks activity, sleep, heart rate, respiration and body temperature.','Each metric is compared with your dog’s own 7-day baseline.','One unusual reading is not a diagnosis — look at the trend.']},
  {id:'h8',title:'How AI insights work',body:['Companion reviews recent data and flags meaningful changes.','Insights appear in the chat and can be followed up with a question.','When data is insufficient, Companion says so instead of guessing.']},
  {id:'h9',title:'Genetic test status',body:['Each test moves through submitted, shipping, testing and ready.','Status is updated by the lab and cannot be changed manually.','The report is available as a PDF once it is ready.']}
 ]},
 {cat:'Community',items:[
  {id:'h10',title:'Posting and privacy',body:['Posts are visible to the MoonBack community by default.','You can delete a post at any time from your profile.','Avoid sharing personal details such as your address.']},
  {id:'h11',title:'Report a post',body:['Tap the ··· menu on a post and choose Report.','Pick a reason and add details if needed.','Our team reviews reports within 24 hours.']}
 ]},
 {cat:'Account & billing',items:[
  {id:'h12',title:'Manage your account',body:['Open Settings → Profile to edit your name, city and bio.','Sign-in uses a phone or email code — there is no password.','You can sign out or switch accounts at the bottom of Settings.']},
  {id:'h13',title:'MoonBack Plus',body:['Plus unlocks advanced reports and dedicated service entries.','Plans are billed monthly or yearly through the App Store.','Manage or cancel your subscription in your Apple ID settings.']}
 ]}
];
function helpFind(id){for(const g of HELP_TOPICS){const a=g.items.find(x=>x.id===id);if(a)return Object.assign({cat:g.cat},a);}return null;}
function help(){return HELP_TOPICS.map(g=>`<h4 class="help-cat">${esc(g.cat)}</h4><div class="setting-group">${g.items.map(a=>`<button class="list-row" data-go="help-article?id=${esc(a.id)}">${icon('file')}<span class="grow">${esc(a.title)}</span>${icon('arrow')}</button>`).join('')}</div>`).join('')+`<p class="ct-note">Can’t find what you need? Tap the button below and tell us.</p>`;}
function helpArticle(){const a=helpFind(param('id'));if(!a)return empty('Article not found','Pick a topic from Help & Feedback.','help');return `<h2 class="serif" style="margin:6px 0 4px">${esc(a.title)}</h2><p class="muted" style="margin:0 0 12px">${esc(a.cat)}</p><div class="card">${a.body.map(t=>`<p class="help-p">${esc(t)}</p>`).join('')}</div>`;}
function about(){return `<div class="center" style="padding:30px 0">${img('home_logo.png','','MoonBack')}<h2 class="serif">Care beyond<br>the everyday.</h2><p class="muted">MoonBack · Version 1.0</p></div><div class="card"><p style="font-size:13px;line-height:1.75;color:#55606c;margin:0">MoonBack is a pet care technology company. We design smart devices and AI tools that help dog owners understand their companions better — from daily activity and sleep to long-term health.</p></div>`;}
function agreement(){return `<div class="lg-doc"><h2>Legal</h2><p class="muted">MoonBack · Version 1.0</p><div class="setting-group">${row('Privacy Policy','privacy','lock')}${row('Terms of Service','terms','lock')}</div></div>`;}
/* ===== Membership subscription（2026-12-07） ===== */
const MB_TIERS={
 free:{name:'Free',quota:'2,000',note:'Free benefits',benefits:[['2,000 AI chats / month',1],['Basic health report',1],['30-day history',1],['AI vet consultations',0]]},
 plus:{name:'Plus',quota:'5,000',note:'Includes all Free benefits, plus',benefits:[['5,000 AI chats / month',1],['50 AI vet consults / month',1],['Full report (basic data + analysis)',1],['180-day history · abnormal data kept long term',1]]},
 pro:{name:'Pro',quota:'5,000',note:'Includes all Plus benefits, plus',benefits:[['5,000 AI chats / month',1],['200 AI vet consults',1],['Full report (basic data + analysis)',1],['365-day history · abnormal data kept long term',1]]}
};
const MB_ORDER=['free','plus','pro'];
const MB_CYCLES=[['auto-month','Auto Monthly','/mo'],['auto-year','Auto Yearly','/yr'],['month','Monthly','/mo'],['year','Yearly','/yr']];
const MB_PRICES={free:{'auto-month':0,'auto-year':0,month:0,year:0},plus:{'auto-month':7.99,'auto-year':79.9,month:7.99,year:79.9},pro:{'auto-month':16.99,'auto-year':159.9,month:16.99,year:159.9}};
const MB_DATA_CYCLES=[['month','Monthly',9,'/mo'],['year','Annual',108,'/yr']];
const mbMoney=n=>'$'+(Number(n)===0?'0':Number(n).toFixed(2).replace(/\.?0+$/,''));
const mbHarnesses=()=>(state.devices||[]).filter(d=>d.type==='harness');
const mbPetName=id=>(state.pets||[]).find(p=>p.id===id)?.name||'Pet';
const mbDataSel=()=>{const hs=mbHarnesses(),a=Array.isArray(view.memberDataDevices)?view.memberDataDevices:[];return a.filter(id=>hs.some(d=>d.id===id));};
const mbDevCycle=id=>(view.memberDataCycles||{})[id]==='year'?'year':'month';
const mbAutoCycle=c=>String(c||'').indexOf('auto-')===0;
const mbPeriod=c=>String(c||'').indexOf('year')>=0?'year':'month';
const mbCycleName=c=>({'auto-month':'Auto Monthly','auto-year':'Auto Yearly',month:'Monthly',year:'Yearly'})[c]||'Monthly';
const mbDate=c=>{const d=new Date();if(mbPeriod(c)==='year')d.setFullYear(d.getFullYear()+1);else d.setMonth(d.getMonth()+1);return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});};
const mbNowTier=()=>MB_TIERS[state.memberTier]?state.memberTier:'free';
const mbPlanLabel=(tier,k)=>mbAutoCycle(k)?mbCycleName(k):`${MB_TIERS[tier].name}.${mbCycleName(k)}`;
const mbPlanCards=(tier,cycle)=>`<div class="mb-plans">${MB_CYCLES.filter(c=>!mbAutoCycle(c[0])).map(([k,,u])=>{const p=MB_PRICES[tier][k];return `<button class="mb-plan${mbPeriod(cycle)===k?' on':''}" data-action="mb-cycle" data-value="${k}" aria-pressed="${mbPeriod(cycle)===k}">${mbPeriod(cycle)===k?`<span class="mb-tick">${icon('check')}</span>`:''}<span class="mb-plan-l">${mbPlanLabel(tier,k)}</span><b>${mbMoney(p)}<small>${u}</small></b>${mbPeriod(k)==='year'?`<span class="mb-plan-eq">≈ ${mbMoney(p/12)}/mo</span>`:''}</button>`;}).join('')}</div>`;
const mbPlanMeta=(tier,cycle)=>{const p=MB_PRICES[tier][cycle],d=mbDate(cycle);return `<p class="mb-plan-meta">${icon('refresh')}<span>Next charge on <b>${d}</b> · ${mbMoney(p)}${mbPeriod(cycle)==='year'?'/yr':'/mo'}</span></p>`;};
const mbSwitchCards=(tier,cycle,act)=>`<div class="mb-plans">${['month','year'].map(k=>{const p=MB_PRICES[tier][k];return `<button class="mb-plan${cycle===k?' on':''}" data-action="${act}" data-value="${k}" aria-pressed="${cycle===k}">${cycle===k?`<span class="mb-tick">${icon('check')}</span>`:''}<span class="mb-plan-l">${MB_TIERS[tier].name}.${mbCycleName(k)}</span><b>${mbMoney(p)}<small>${k==='year'?'/yr':'/mo'}</small></b>${k==='year'?`<span class="mb-plan-eq">≈ ${mbMoney(p/12)}/mo</span>`:''}</button>`;}).join('')}</div>`;
const mbCurrentRow=()=>{const tier=mbNowTier(),p=state.member?state.memberPlan:null;return `<div class="mb-cur"><span class="mb-cur-ic">${icon('crown')}</span><span class="grow"><small>Current plan</small><b>${esc(MB_TIERS[tier].name)}${p&&p.cycle?' · '+esc(mbCycleName(p.cycle)):''}</b></span>${state.member?'<span class="mb-entry-tag">Active</span>':''}</div>`;};
const mbPendingNote=()=>state.memberPending&&MB_TIERS[state.memberPending.tier]?`<p class="mb-pending">${icon('clock')}<span>Downgrade to <b>${esc(MB_TIERS[state.memberPending.tier].name)}</b> scheduled · effective ${esc(state.memberPending.at||'end of period')}</span><button class="mb-link" data-action="mb-down-cancel">Cancel</button></p>`:'';
const mbSwitchLinks=()=>`<div class="mb-switch"><button data-go="membership-upgrade">${icon('arrow')} Upgrade plan</button><button data-go="membership-downgrade">${icon('arrow')} Downgrade plan</button></div>`;

function mbPlanPanel(tier,cycle,cfg){
 return `<div class="mb-tier-tabs">${segments([['free','Free'],['plus','Plus'],['pro','Pro']],tier,'mb-tier')}</div>
 ${tier==='free'?'':mbPlanCards(tier,cycle)+mbPlanMeta(tier,cycle)}
 ${mbPendingNote()}
 <div class="mb-benefits"><p class="mb-ben-head">${esc(cfg.note)}</p><p class="mb-quota-line"><b>${esc(cfg.quota)}</b><span>AI chats / month</span></p><div class="mb-sep"></div><ul>${cfg.benefits.filter(([x])=>!/AI chats/.test(x)).map(([x,on])=>`<li class="${on?'on':''}"><span class="mb-bic">${icon('check')}</span><span>${esc(x)}</span></li>`).join('')}</ul></div>`;
}

function mbDataPanel(){
 const hs=mbHarnesses();
 if(!hs.length)return `<div class="card soft center" style="padding:22px 12px">${icon('device')}<h4>No Smart Harness linked</h4><p class="muted">A data service needs a Smart Harness. Add a device first.</p></div>${navButton('device-add','Add device','primary')}`;
 const sel=mbDataSel(),ds=state.dataServices||{},totals={month:0,year:0};
 sel.forEach(id=>{const c=mbDevCycle(id);totals[c]+=(MB_DATA_CYCLES.find(x=>x[0]===c)||MB_DATA_CYCLES[0])[2];});
 const total=sel.length?`<div class="mb-total"><span class="mb-total-label">Total payment</span><span class="mb-total-vals"><b>${mbMoney(totals.month+totals.year)}</b></span></div>`:'';
 return `<div class="mb-devs">${hs.map(x=>{const on=sel.includes(x.id),cyc=mbDevCycle(x.id);return `<div class="mb-dev${on?' on':''}"><button class="mb-dev-main" data-action="mb-data-dev" data-value="${esc(x.id)}" aria-pressed="${on}"><span class="mb-dev-ic">${icon('device')}</span><span class="grow"><b>${esc(x.name)}</b><small>${esc(mbPetName(x.pet))} · ${icon('battery')} ${x.battery}%</small></span><span class="mb-radio">${on?icon('check'):''}</span></button><div class="mb-dev-cycles">${MB_DATA_CYCLES.map(([k,l,p])=>`<button class="mb-dc${cyc===k?' on':''}" data-action="mb-data-cycle" data-id="${esc(x.id)}" data-value="${k}" aria-pressed="${cyc===k}">${l} ${mbMoney(p)}</button>`).join('')}</div></div>`;}).join('')}</div>${total}`;
}

function membership(){
 const tab=view.memberTab==='data'?'data':'plan';
 const tier=MB_TIERS[view.memberTier]?view.memberTier:'plus';
 const active=(state.member&&state.memberTier===tier&&state.memberPlan&&state.memberPlan.cycle)?state.memberPlan.cycle:'';
 const cycle=active||(MB_CYCLES.some(c=>c[0]===view.memberCycle)?view.memberCycle:'month');
 const cfg=MB_TIERS[tier],sel=mbDataSel();
 const cta=tab==='data'?('Activate data service'+(sel.length?' · '+sel.length+' device'+(sel.length>1?'s':''):'')):(tier==='free'?'Continue with Free':'Upgrade now');
 return `${segments([['plan','Membership'],['data','Data service']],tab,'mb-tab')}
 ${tab==='data'?mbDataPanel():mbPlanPanel(tier,cycle,cfg)}
 <div class="mb-foot"><label class="mb-agree"><input type="checkbox" data-action="mb-agree" ${view.memberAgree?'checked':''}><span>I have read and agree to the <b>Paid Service Agreement</b> (including auto-renewal rules) and <b>Billing Authorization</b>.</span></label><button class="primary mb-cta" data-action="mb-subscribe">${cta}</button></div>`;
}

function membershipUpgrade(){
 const cur=mbNowTier(),targets=MB_ORDER.slice(MB_ORDER.indexOf(cur)+1);
 if(!targets.length)return `${mbCurrentRow()}${empty('Already on the highest tier','Pro includes every benefit.','membership','Back to membership')}`;
 const pick=targets.includes(view.memberUpTier)?view.memberUpTier:targets[0];
 const cycle=view.memberUpCycle==='month'?'month':'year',p=MB_PRICES[pick][cycle];
 return `${mbCurrentRow()}
 <h4 class="mb-sec">Choose a higher tier</h4>
 <div class="mb-targets">${targets.map(k=>`<button class="mb-target${pick===k?' on':''}" data-action="mb-up-tier" data-value="${k}"><b>${MB_TIERS[k].name}</b><small>${esc(MB_TIERS[k].quota)} AI chats / month</small></button>`).join('')}</div>
 <h4 class="mb-sec">Billing cycle</h4>${mbSwitchCards(pick,cycle,'mb-up-cycle')}
 <div class="card mbc-sum"><p class="mbc-lab">New plan</p><p class="mbc-line"><b>${MB_TIERS[pick].name}.${mbCycleName(cycle)}</b><span>${mbMoney(p)}${cycle==='year'?'/yr':'/mo'}</span></p><p class="mbc-note">Effective immediately. The remaining value of your current plan is prorated (demo).</p></div>
 <button class="primary" data-action="mb-up-confirm">Confirm upgrade</button><p class="mb-note">Demo only · no real charge.</p>`;
}

function membershipDowngrade(){
 const cur=mbNowTier();
 if(cur==='free')return `${mbCurrentRow()}${empty('Already on Free','There is no lower tier to switch to.','membership','Back to membership')}`;
 const targets=MB_ORDER.slice(0,MB_ORDER.indexOf(cur)),pick=targets.includes(view.memberDownTier)?view.memberDownTier:targets[targets.length-1];
 const p=state.memberPlan||{},until=p.until||mbDate(p.cycle||'month'),cycle=view.memberDownCycle==='year'?'year':'month';
 return `${mbCurrentRow()}
 <h4 class="mb-sec">Choose a lower tier</h4>
 <div class="mb-targets">${targets.map(k=>`<button class="mb-target${pick===k?' on':''}" data-action="mb-down-tier" data-value="${k}"><b>${MB_TIERS[k].name}</b><small>${k==='free'?'Free · no billing':`${mbMoney(MB_PRICES[k][cycle])}${cycle==='year'?'/yr':'/mo'}`}</small></button>`).join('')}</div>
 ${pick==='free'?'':`<h4 class="mb-sec">Billing cycle after change</h4>${mbSwitchCards(pick,cycle,'mb-down-cycle')}`}
 <div class="card mbc-sum"><p class="mbc-lab">Change takes effect</p><p class="mbc-line"><b>${esc(until)}</b><span>${MB_TIERS[pick].name}</span></p><p class="mbc-note">You keep your current ${MB_TIERS[cur].name} benefits until then. After that you move to ${MB_TIERS[pick].name}.</p></div>
 <button class="primary" data-action="mb-down-confirm">Confirm downgrade</button><p class="mb-note">Demo only · no real charge.</p>`;
}
function feeding(){if(needPet())return needPet();return `<p class="muted">${esc(pet().name)}’s feeding plan</p>${state.feeding.filter(f=>f.pet===pet().id).map(f=>`<div class="card"><div class="row"><div class="grow"><b>${esc(f.name)}</b><p class="muted">${esc(f.time)} · ${f.grams} g · ${esc(state.foods.find(x=>x.id===f.food)?.name||'No food selected')}</p></div><input class="toggle" type="checkbox" data-change="feeding-enabled" data-id="${f.id}" ${f.enabled?'checked':''} aria-label="${esc(f.name)} Enabled"></div><div class="row between">${navButton('feeding-edit?id='+f.id,'Edit')}${action('delete-feeding','Delete','text-btn',`data-id="${f.id}"`)}</div></div>`).join('')||empty('No feeding plans yet','Plan the first meal for this pet.')}${navButton('feeding-edit','Add feeding plan','primary')}${navButton('foods','Manage my foods','secondary')}`;}
function feedingEdit(){if(needPet())return needPet();const f=state.feeding.find(f=>f.id===param('id'))||{};return form('feeding',field('Plan name','name',f.name||'Breakfast','text','required maxlength="40"')+field('Feeding time','time',f.time||'08:00','time','required')+field('Portion (g)','grams',f.grams||60,'number','required min="1" max="2000" step="1"')+selectField('Food','food',[['','Choose later'],...state.foods.map(f=>[f.id,f.name])],f.food||''),'Save plan')+navButton('foods','Add or pick food','secondary');}
function foods(){return `${state.foods.map(f=>`<div class="card"><div class="row">${icon('food')}<div class="grow"><b>${esc(f.name)}</b><p class="muted">${esc(f.brand)} · ${esc(f.type)}</p></div>${action('food-detail',icon('info'),'icon-btn',`data-id="${f.id}" aria-label="Food details"`)}</div>${action('delete-food','Delete food','text-btn',`data-id="${f.id}"`)}</div>`).join('')||empty('No foods yet','Add food first, then pick it in a feeding plan.')}${navButton('food-select','Pick a preset food','primary')}${navButton('food-add','Add custom food','secondary')}${navButton('feeding','Back to feeding plan','secondary')}`;}
const presetFoods=[['Daily Balance','MoonBack','Dog'],['Indoor Cat','Nature Care','Cat'],['Sensitive Care','Pet Wellness','Dog']];
function foodSelect(){return presetFoods.map(([n,b,t],i)=>`<div class="card"><h4>${n}</h4><p class="muted">${b} · ${t}</p>${action('add-preset-food',state.foods.some(f=>f.name===n)?'Already in my foods':'Add to my foods','secondary',`data-index="${i}"`)}</div>`).join('')+navButton('foods','View my foods','primary');}
function foodAdd(){return form('food',field('Food name','name','','text','required maxlength="60"')+field('Brand','brand','','text','required maxlength="40"')+selectField('Type','type',[['Dog','Dog'],['Cat','Cat']],'Dog'),'Save food');}
/* ===== Training records & report ===== */
const TRAINING_SESSIONS=[
 {id:'ts1',pet:'Milo',date:'Nov 28, 2026',time:'08:00 – 08:22',plan:'Home Boundary Training',zone:'Backyard zone',duration:'22 min',score:88,grade:'Great progress',reason:'Completed normally',shock:false,
  metrics:['22 min','3','5','86%'],stages:[['L1 · Voice',12,100],['L2 · Vibration',5,42],['L3 · Intervention',0,0],['Recall',7,58]],
  timeline:[['08:00','Session started','Backyard zone · GNSS good'],['08:04','L1 voice','Approaching the boundary'],['08:11','L2 vibration','Continued toward the edge'],['08:18','Recall','Returned to the safe area'],['08:22','Completed normally','No shock used']],
  summary:'Milo answered the first voice cue in 8 of 12 alerts and came back on every recall. Boundary approaches were concentrated in the first 10 minutes and dropped sharply afterwards.',
  tips:['Keep a 20 min duration for the next 3 sessions','Reward immediately after each recall','Change zone only after two sessions with fewer than 2 boundary events']},
 {id:'ts2',pet:'Lucky',date:'Nov 26, 2026',time:'17:30 – 17:48',plan:'Recall Basics',zone:'Front lawn',duration:'18 min',score:76,grade:'Good, keep practising',reason:'Time limit reached',shock:false,
  metrics:['18 min','6','4','71%'],stages:[['L1 · Voice',9,90],['L2 · Vibration',8,67],['L3 · Intervention',0,0],['Recall',4,33]],
  timeline:[['17:30','Session started','Front lawn · GNSS good'],['17:36','L1 voice','First boundary approach'],['17:42','L2 vibration','Did not stop at the edge'],['17:47','Recall','Returned after the second cue'],['17:48','Time limit reached','Session closed automatically']],
  summary:'Lucky needed a second cue on most recalls and approached the boundary more often late in the session. Shorten the next session and add a reward step after each return.',
  tips:['Reduce duration to 15 min','Add a reward after every successful recall','Repeat the same zone before increasing difficulty']},
 {id:'ts3',pet:'Milo',date:'Nov 24, 2026',time:'08:05 – 08:20',plan:'Home Boundary Training',zone:'Backyard zone',duration:'15 min',score:64,grade:'Needs more practice',reason:'Owner left the area',shock:false,
  metrics:['15 min','7','3','58%'],stages:[['L1 · Voice',6,75],['L2 · Vibration',7,88],['L3 · Intervention',0,0],['Recall',3,38]],
  timeline:[['08:05','Session started','Backyard zone · GNSS good'],['08:09','L1 voice','Approaching the boundary'],['08:13','L2 vibration','Continued toward the edge'],['08:18','Owner left the area','Training paused · Monitoring Only'],['08:20','Session ended','Report generated automatically']],
  summary:'The session was paused early when the owner left the training area. Milo responded to vibration but not consistently to the first voice cue. Resume with a shorter, fully supervised session.',
  tips:['Make sure the owner stays in the training area','Start with a 12 min session','Confirm the training state before resuming']}
];
function tpPlanSessions(pl){
 const total=Math.max(1,Number(pl.totalCount)||12);
 const petName=(state.pets.find(x=>x.id===pl.pet)||{}).name||'—';
 const zone=pl.areaName||'Training area';
 const pname=pl.name||'Training plan';
 const a=pl.start?new Date(String(pl.start)+'T00:00:00'):new Date();
 const b=pl.end?new Date(String(pl.end)+'T00:00:00'):new Date(a.getTime()+30*864e5);
 const span=Math.max(0,Math.round((b-a)/864e5));
 const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const fromT=pl.from||'08:00',toT=pl.to||'08:30';
 const fm=feMin(fromT),tm=feMin(toT),win=(fm!==null&&tm!==null&&tm>fm)?tm-fm:30;
 const rows=[];
 for(let i=0;i<total;i++){
  const day=total>1?new Date(a.getTime()+Math.round(i*span/(total-1))*864e5):new Date(a.getTime());
  const date=MON[day.getMonth()]+' '+day.getDate()+', '+day.getFullYear();
  const score=Math.max(60,Math.min(99,Math.round(74+(total>1?i*16/(total-1):8)+((i*7+3)%5)-2)));
  const dur=Math.max(6,Math.min(win,win-(i%4)));
  const time=fromT+' – '+feAddMin(fromT,dur);
  const reason=i%6===5?'Time limit reached':'Completed normally';
  const grade=score>=85?'Great progress':score>=70?'Good, keep practising':'Needs more practice';
  const events=2+(i*5%4),recalls=1+(i*3%3),rate=Math.max(45,Math.min(98,Math.round(score*0.9+(i%5)*2-2)));
  const stages=[['L1 · Voice',Math.round(events*2),Math.min(100,60+(i%4)*10)],['L2 · Vibration',Math.max(1,events-1),Math.min(100,35+(i%5)*8)],['L3 · Intervention',0,0],['Recall',recalls,Math.min(100,40+(i%4)*12)]];
  const timeline=[[fromT,'Session started',zone+' · GNSS good'],[feAddMin(fromT,Math.round(dur*0.25)),'L1 voice','Approaching the boundary'],[feAddMin(fromT,Math.round(dur*0.55)),'L2 vibration','Continued toward the edge'],[feAddMin(fromT,Math.round(dur*0.8)),'Recall','Returned to the safe area'],[feAddMin(fromT,dur),reason,reason==='Completed normally'?'No shock used':'Session closed automatically']];
  const summary=`Session ${i+1} of ${total} for ${pname}: ${petName} scored ${score}/100 with ${events} boundary events and a ${rate}% response rate. ${reason==='Completed normally'?'The session finished inside the planned window.':'The session closed automatically.'}`;
  const tips=[score>=85?'Keep the current session length and area.':'Keep sessions short and reward every successful recall.',reason==='Completed normally'?'Repeat the same area once before increasing difficulty.':'Start the next session a few minutes earlier to finish inside the window.','Review the warning levels before the next session.'];
  rows.push({id:pl.id+'-s'+(i+1),pet:petName,date,time,plan:pname,zone,duration:dur+' min',score,grade,reason,shock:false,metrics:[dur+' min',String(events),String(recalls),rate+'%'],stages,timeline,summary,tips});
 }
 return rows;
}
function tpFindPlanSession(sid){
 const m=/^(.+)-s(\d+)$/.exec(String(sid||''));if(!m)return null;
 const pl=(state.trainingPlans||[]).find(x=>x.id===m[1]);if(!pl)return null;
 return tpPlanSessions(pl).find(s=>s.id===sid)||null;
}
function tpCard(pl){
 const nx=fePlanNext(pl),expired=!!(nx&&nx.expired),paused=!!pl.paused;
 const total=Number(pl.totalCount)||0,done=expired?total:(Number(pl.doneCount)||0);
 const petName=(state.pets.find(x=>x.id===pl.pet)||{}).name||'';
 const dateRange=fePlanDate(pl);
 const next=expired?(new Date(String(pl.end)+'T23:59:59')>new Date()?'No upcoming session':'Plan ended '+feDateShort(pl.end)):feNextText(nx,pl);
 const copyBtn=`<button class="tp-copy-ic" data-action="tp-copy" data-id="${esc(pl.id)}" aria-label="Copy plan" title="Copy plan">${icon('copy')}</button>`;
 return `<div class="tp-card${expired?' expired':''}${paused?' paused':''}">
  <div class="tp-top"><span class="tp-ic">${icon('clock')}</span><span class="grow"><span class="tp-title-row"><b>${esc(pl.name||'Training plan')}</b>${copyBtn}</span><small class="tp-meta">${esc(petName)} · ${esc(dateRange)}</small><small class="tp-count">${done} / ${total} sessions</small></span>${expired?'':`<button class="tp-edit-ic" data-go="training-plan?id=${esc(pl.id)}" aria-label="Edit plan" title="Edit plan">${icon('edit')}</button>`}</div>
  <div class="tp-acts">${expired?navButton('training-plan-report?id='+esc(pl.id),'Report','tp-report'):`${action('tp-pause',paused?'Resume':'Pause','tp-pause',`data-id="${esc(pl.id)}"`)}${action('tp-delete','Delete','tp-del',`data-id="${esc(pl.id)}"`)}`}</div>
  <div class="tp-next">${paused?'<span class="tp-badge">Paused</span>':expired?'<span class="tp-badge">Ended</span>':`<span class="tp-badge on">${next||'Scheduled'}</span>`}</div>
 </div>`;
}
function trRing(score){
 const sc=Number(score)||0,cls=sc>=85?'good':sc>=70?'ok':'low';
 const R=17,C=2*Math.PI*R,dash=(C*sc/100).toFixed(1);
 return `<span class="tr-item-score ${cls}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="${R}" class="tr-ring-bg"/><circle cx="20" cy="20" r="${R}" class="tr-ring-fg ${cls}" stroke-dasharray="${dash} ${C.toFixed(1)}" transform="rotate(-90 20 20)"/></svg><b>${sc}</b></span>`;
}
function training(){
 const list=TRAINING_SESSIONS,best=Math.max(...list.map(s=>s.score));
 const plans=(state.trainingPlans||[]).slice();
 return `<div class="tr-hero"><div class="tr-hero-stats"><div><small>Sessions</small><b>${list.length}</b></div><div><small>This week</small><b>3</b></div><div><small>Best score</small><b>${best}</b></div></div></div>
 ${plans.length?plans.map(tpCard).join(''):empty('No training plans yet','Add a plan to schedule a training window.','training-plan','Add plan')}
 <h4 class="tr-sec">Recent sessions</h4>
 ${list.map(s=>`<button class="tr-item" data-go="training-report?id=${s.id}">${trRing(s.score)}<span class="grow"><b>${esc(s.plan)}</b><small>${esc(s.pet)} · ${esc(s.date)} · ${esc(s.duration)}</small><small>${esc(s.reason)}</small></span>${icon('arrow')}</button>`).join('')}
 <p class="tr-note">Reports are read-only and include device-confirmed feedback only.</p>`;
}
function trainingReport(){
 const s=TRAINING_SESSIONS.find(x=>x.id===param('id'))||tpFindPlanSession(param('id'))||TRAINING_SESSIONS[0];
 const R=54,C=2*Math.PI*R,dash=(C*s.score/100).toFixed(1);
 const cls=s.score>=85?'good':s.score>=70?'ok':'low';
 return `<div class="tr-rep">
  <div class="tr-head"><p class="eyebrow">MOONBACK · TRAINING REPORT</p><h2 class="serif">${esc(s.pet)}’s session</h2><p class="muted">${esc(s.plan)} · ${esc(s.zone)}<br>${esc(s.date)} · ${esc(s.time)}</p><span class="tr-badge">${icon('check')} Report ready</span></div>
  <div class="tr-card tr-score-card">
   <div class="tr-ring"><svg viewBox="0 0 130 130" aria-hidden="true"><circle cx="65" cy="65" r="${R}" class="tr-ring-bg"/><circle cx="65" cy="65" r="${R}" class="tr-ring-fg ${cls}" stroke-dasharray="${dash} ${C.toFixed(1)}" transform="rotate(-90 65 65)"/></svg><span class="tr-ring-num"><b>${s.score}</b><small>/ 100</small></span></div>
   <div class="tr-score-txt"><span class="tr-grade ${cls}">${esc(s.grade)}</span><p class="muted">${esc(s.reason)} · ${esc(s.duration)}</p><p class="muted">Shock module ${s.shock?'used':'not used'}</p></div>
  </div>
  <div class="tr-metrics">${[['Duration',s.metrics[0]],['Boundary events',s.metrics[1]],['Recalls',s.metrics[2]],['Response rate',s.metrics[3]]].map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div>
  <div class="tr-card"><h4>Feedback by stage</h4>${s.stages.map(([n,v,w])=>`<div class="tr-bar"><span class="tr-bar-lab">${esc(n)}</span><span class="tr-bar-track"><i style="width:${w}%"></i></span><b>${v}</b></div>`).join('')}<p class="tr-note">Counts include device-confirmed feedback only.</p></div>
  <div class="tr-card"><h4>Session timeline</h4><div class="tr-timeline">${s.timeline.map(([t,ti,sub])=>`<div class="tr-tl"><span class="tr-tl-t">${esc(t)}</span><span class="tr-tl-dot"></span><div><b>${esc(ti)}</b><small>${esc(sub)}</small></div></div>`).join('')}</div></div>
  <div class="tr-card tr-summary"><h4>${icon('paw')} AI summary</h4><p>${esc(s.summary)}</p><h4>Next session</h4><ul>${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
  <p class="tr-note">Shock: ${s.shock?'Authorized':'Not authorized'} · Read-only report for demonstration.</p>
  <div class="tr-actions"><button class="secondary" data-action="training-share">${icon('share')} Share</button><button class="primary" data-action="training-save">${icon('bookmark')} Save</button></div>
 </div>`;
}
function trainingPlanReport(){
 const plans=state.trainingPlans||[];
 const pl=plans.find(x=>x.id===param('id'))||plans[0];
 if(!pl)return empty('No plan report yet','Completed training plans will show a full report here.','training','Back to training');
 const nx=fePlanNext(pl),ended=!!(nx&&nx.expired);
 const petName=(state.pets.find(x=>x.id===pl.pet)||{}).name||'—';
 const total=Number(pl.totalCount)||0,done=ended?total:(Number(pl.doneCount)||0);
 const pct=total?Math.min(100,Math.round((ended?total:done)/total*100)):0;
 const cls=pct>=85?'good':pct>=70?'ok':'low';
 const R=54,C=2*Math.PI*R,dash=(C*pct/100).toFixed(1);
 const sessions=ended?tpPlanSessions(pl):TRAINING_SESSIONS.filter(s=>s.pet===petName);
 const avg=sessions.length?Math.round(sessions.reduce((m,s)=>m+Number(s.score),0)/sessions.length):null;
 const best=sessions.length?Math.max(...sessions.map(s=>Number(s.score))):null;
 const rs=gfRects(pl),area=rs.length?gfAreaText(gfUnionArea(rs)):'—';
 const w=gfWarn(pl.warn),lv=gfLevels(pl.levels,pl.warn),lvOn=lv.filter(x=>x.enabled).length;
 const grade=pct>=85?'Plan completed':pct>=70?'Mostly completed':'Ended early';
 const summary=`${petName} completed ${done} of ${total} planned sessions (${pct}%) from ${fePlanDate(pl)}. `+(sessions.length?`${sessions.length} session report${sessions.length>1?'s':''} recorded, average score ${avg}${best!==null?`, best ${best}`:''}.`:'No session reports recorded yet.');
 const tips=[pct<100?`Complete the remaining ${Math.max(0,total-done)} planned sessions, or copy this plan to start again.`:'All planned sessions are done — copy this plan to run another cycle.',avg!==null&&avg<80?'Keep the window short and reward every successful recall.':'Keep the current duration and area for the next plan.','Review warning levels before the next plan starts.'];
 const srow=(s)=>`<button class="tr-item" data-go="training-report?id=${esc(s.id)}">${trRing(s.score)}<span class="grow"><b>${esc(s.plan)}</b><small>${esc(s.date)} · ${esc(s.duration)}</small></span>${icon('arrow')}</button>`;
 const prow=(k,v)=>`<div class="tpr-row"><span>${k}</span><b>${v}</b></div>`;
 return `<div class="tr-rep">
  <div class="tr-head"><p class="eyebrow">MOONBACK · TRAINING PLAN REPORT</p><h2 class="serif">${esc(pl.name||'Training plan')}</h2><p class="muted">${esc(petName)} · ${esc(fePlanText(pl))}<br>${esc(fePlanDate(pl))}</p><span class="tr-badge">${icon('check')} ${ended?'Plan ended':'Plan report'}</span></div>
  <div class="tr-card tr-score-card">
   <div class="tr-ring"><svg viewBox="0 0 130 130" aria-hidden="true"><circle cx="65" cy="65" r="${R}" class="tr-ring-bg"/><circle cx="65" cy="65" r="${R}" class="tr-ring-fg ${cls}" stroke-dasharray="${dash} ${C.toFixed(1)}" transform="rotate(-90 65 65)"/></svg><span class="tr-ring-num"><b>${pct}</b><small>% done</small></span></div>
   <div class="tr-score-txt"><span class="tr-grade ${cls}">${grade}</span><p class="muted">${done} / ${total} sessions completed</p><p class="muted">${sessions.length} session report${sessions.length===1?'':'s'}${avg!==null?` · Avg ${avg}`:''}</p></div>
  </div>
  <div class="tr-metrics"><div><small>Sessions done</small><b>${done} / ${total}</b></div><div><small>Completion</small><b>${pct}%</b></div><div><small>Session reports</small><b>${sessions.length}</b></div><div><small>Average score</small><b>${avg!==null?avg:'—'}</b></div></div>
  <div class="tr-card"><h4>${icon('clock')} Plan setup</h4><div class="tpr-list">${prow('Pet',esc(petName))}${prow('Date range',esc(fePlanDate(pl)))}${prow('Schedule',esc(fePlanText(pl)))}${prow('Training area',esc(area)+' · '+rs.length+' rectangle'+(rs.length===1?'':'s'))}${prow('Warning',w.on?`On · ${lvOn} active levels`:'Off')}</div></div>
  ${sessions.length?`<div class="tr-card"><h4>${icon('file')} Session reports</h4>${sessions.map(srow).join('')}</div>`:''}
  <div class="tr-card tr-summary"><h4>${icon('paw')} AI plan summary</h4><p>${esc(summary)}</p><h4>Next steps</h4><ul>${tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <p class="tr-note">Read-only plan report for demonstration.</p>
  <div class="tr-actions"><button class="secondary" data-action="training-share">${icon('share')} Share</button><button class="primary" data-action="training-save">${icon('bookmark')} Save</button></div>
 </div>`;
}
function trainingPlanEdit(){
 const id=param('id'),pl=(state.trainingPlans||[]).find(x=>x.id===id)||{};
 const dr=gfDraft();if(!dr)return '';
 const p=state.pets.find(x=>x.id===view.fePet)||pet();
 if(!p)return needPet();
 const rects=gfRects(dr);
 const sel=Math.max(0,Math.min(rects.length-1,Number(view.feRectSel)||0));
 const bb=gfBoundsOfRects(rects),ctr={x:(bb.x1+bb.x2)/2,y:(bb.y1+bb.y2)/2};
 const w=gfWarn(dr.warn),place=fePlace(view.fePlace),lvls=gfLevels(dr.levels,dr.warn),chk=gfCheckRects(rects);
 const rep=view.tpRepeat||pl.repeat||'weekly';
 const pets=(state.pets||[]).filter(x=>(state.devices||[]).some(d=>d.type==='harness'&&d.pet===x.id));
 const mapBlock=fencePetPick(p.id)+`
 <div class="tp-sec-label">Training area</div>
 <div class="map gf-map" id="fe-map">
  <div class="fe-search${view.feSearchOpen?' open':''}">
   <button class="fe-search-toggle" data-action="fe-search-toggle" aria-label="${view.feSearchOpen?'Close search':'Search location'}">${icon(view.feSearchOpen?'close':'search')}</button>
   <div class="fe-search-body"><input id="fe-place-name" type="search" value="${esc(place.name)}" placeholder="Search location" autocomplete="off" data-input="fe-place-search" aria-label="Search location"><div class="fe-search-list" id="fe-place-list" hidden></div></div>
  </div>
  <div class="gf-world" id="fe-world" data-place="${esc(place.name)}" style="transform:scale(${view.feZoom??1});transform-origin:${view.feOx??50}% ${view.feOy??50}%;--z:${view.feZoom??1};--gf-inv:${(1/(view.feZoom??1)).toFixed(4)};--river-left:${place.river}%;--river-rot:${place.rot}deg;--map-tint:${place.tint}">
   <span class="river"></span>
   <div class="gf-canvas" id="fe-canvas" role="group" aria-label="Training area map">
    <svg class="gf-svg" viewBox="0 0 100 100" aria-hidden="true"><g id="fe-rects">${rects.map((r,i)=>`<polygon class="gf-fill${i===sel?' sel':''}" data-fe-rect="${i}" points="${gfPts(r)}"/>`).join('')}</g></svg>
    <span class="gf-area-badge" id="fe-area" style="left:${ctr.x}%;top:${ctr.y}%">${gfAreaText(gfUnionArea(rects))}</span>
    ${rects.map((r,i)=>`<span class="fe-rect-no${i===sel?' sel':''}" data-fe-no="${i}" style="left:${gfRectBounds(r).x1+4}%;top:${gfRectBounds(r).y1+3}%">${i+1}</span>`).join('')}
    ${rects[sel].map((q,i)=>`<span class="gf-handle" data-gf-handle="${i}" data-gf-rect="${sel}" style="left:${q.x}%;top:${q.y}%" role="slider" aria-label="Rectangle ${sel+1} corner ${i+1}"></span>`).join('')}
   </div>
  </div>
 </div>
 <div class="fe-rect-bar"><span class="fe-rect-count"><b id="fe-rect-n">${rects.length}</b> / ${GF_RECT_MAX} rectangles</span><span class="grow"></span>
  ${rects.length>1?`<button class="fe-rect-x" data-action="fe-rect-remove">Remove</button>`:''}
  <button class="fe-rect-add" data-action="fe-rect-add"${rects.length>=GF_RECT_MAX?' disabled':''}>+ Add rectangle</button></div>
 ${field('Plan name','name',pl.name||'','text','required maxlength="24" placeholder="e.g. Boundary training"')}
 <div class="gf-row"><span class="grow"><b>Warning</b><small>Choose a reaction for each level</small></span><input class="toggle" type="checkbox" id="fe-warn" data-input="fe-warn" ${w.on?'checked':''} aria-label="Enable warnings"></div>
 ${w.on?`<div class="fe-warn">
  <div class="fe-planpick"><select data-input="fe-plan-select" aria-label="Select a warning plan"><option value="">Select a warning plan</option>${(state.warningPresets||[]).map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select><span class="fe-plan-or">or</span><button class="fe-plan-new" data-action="fe-plan-new">Add a new plan</button></div>
  ${view.fePlanMode==='choose'?`<p class="gf-msg">Select a saved plan or add a new one to set up warning levels.</p>`:`<div class="fe-levels">
  ${lvls.map((lv,i)=>{
   const range=i===0?'At the fence line':`${lvls[i-1].dist}–${lv.dist} m out`;
   const num=(lbl,val,min,max,input,unit)=>`<span class="fe-num">${lbl} <input type="number" min="${min}" max="${max}" step="${unit==='ms'?100:1}" value="${val}" data-input="${input}" data-lv="${i}" aria-label="Level ${i+1} ${lbl}"> ${unit}</span>`;
   const row=(k,label,ico,body)=>{const on=lv.actions.indexOf(k)>=0,lock=k==='shock'&&!state.shockEnabled;return `<div class="fe-arow${on?' on':''}${lock?' lock':''}"><label class="fe-amain"><input type="checkbox" data-input="fe-lvl-act" data-lv="${i}" data-act="${k}" ${on?'checked':''} ${lock?'disabled':''} ${lock?'title':'aria-label'}="${lock?'Set up Shock on the live view first':`Level ${i+1} ${label}`}"><span class="fe-box">${icon('check')}</span>${icon(ico)}<span>${label}</span></label>${on?`<div class="fe-aparams">${body}</div>`:''}</div>`;};
   const vb=lv.params.vibrate,sh=lv.params.shock;
   return `<div class="fe-lvl lv${i+1}${lv.enabled?'':' off'}"><div class="fe-lvl-head"><span class="fe-lvl-badge">L${i+1}</span><span class="grow"><input class="fe-lvl-name" type="text" maxlength="24" value="${esc(lv.name)}" data-input="fe-lvl-name" data-lv="${i}" aria-label="Level ${i+1} name"><small>${esc(range)}</small></span><span class="fe-lvl-range"><input type="number" min="3" max="2000" step="1" value="${lv.dist}" data-input="fe-lvl-dist" data-lv="${i}" aria-label="Level ${i+1} distance in metres"> m</span><label class="fe-lvl-sw${i<2?' fixed':''}" ${i<2?'title="Always on"':''}><input type="checkbox" data-input="fe-lvl-enabled" data-lv="${i}" ${lv.enabled?'checked':''} ${i<2?'disabled':''} aria-label="Level ${i+1} enabled"><span class="fe-sw"></span></label></div>
    ${lv.enabled?`<div class="fe-alist">
     ${row('push','Push','bell','<p class="gf-msg">App notification only — no device action.</p>')}
     ${row('vibrate','Vibrate','vibrate',num('Away by more than',vb.dist,5,200,'fe-vib-dist','m')+num('Repeat every',vb.every,1,60,'fe-vib-every','min')+`<div class="fe-pat"><span>Pattern</span>${[['short','Short'],['long','Long'],['double','Double']].map(([k,l])=>`<button class="fe-pat-btn${vb.pattern===k?' sel':''}" data-action="fe-vib-pattern" data-lv="${i}" data-value="${k}">${l}</button>`).join('')}</div>`+num('Repeat',vb.repeat,1,5,'fe-vib-repeat','times'))}
     ${row('voice','Voice','volume',gfVoiceRow(lv.params.voice,'lvl'+i))}
     ${row('shock','Shock','zap',num('Away by more than',sh.dist,5,200,'fe-shock-dist','m')+num('Repeat every',sh.every,1,60,'fe-shock-every','min')+`<span class="fe-num">Level <select data-input="fe-shock-level" data-lv="${i}" aria-label="Level ${i+1} shock intensity">${[1,2,3].map(n=>`<option value="${n}" ${sh.level===n?'selected':''}>${n} · ${['Mild','Medium','Strong'][n-1]}</option>`).join('')}</select></span>`+num('Duration',sh.duration,100,sh.level===3?1000:3000,'fe-shock-duration','ms')+(state.shockEnabled?'':'<p class="gf-msg warn">! Set up Shock on the live view first.</p>'))}
    </div>`:''}</div>`;
  }).join('')}
  <p class="gf-msg">Shock is never applied automatically — it always needs your confirmation.</p>
  ${gfPresetBar()}
  </div>`}
 </div>`:''}
 <p class="gf-msg${chk.ok?(chk.warn?' warn':''):' err'}">${chk.ok?(chk.warn?'! '+chk.warn:''):'× '+chk.msg}</p>`;
 const dtStart=pl.start||feDayISO(0),dtEnd=pl.end||feDayISO(30);
 const body=mapBlock
  +`<div class="tp-sec-label">Schedule</div>`
  +`<div class="field tp-range"><span>Training Date</span><div class="tp-range-in"><input name="start" type="date" value="${esc(dtStart)}" required data-change="tp-range-date" aria-label="Start date"><em>~</em><input name="end" type="date" value="${esc(dtEnd)}" required data-change="tp-range-date" aria-label="End date"></div></div>`
  +`<div class="field tp-range"><span>Training time</span><div class="tp-range-in"><input name="from" type="time" value="${esc(pl.from||'08:00')}" required aria-label="Start time"><em>~</em><input name="to" type="time" value="${esc(pl.to||'08:30')}" required aria-label="End time"></div></div>`
  +selectField('Repeat','repeat',[['daily','Daily'],['weekly','Weekly'],['custom','Custom'],['once','No repeat']],rep,'data-change="tp-repeat"')
  +`<div class="tp-rep" data-rep="weekly"${rep==='weekly'?'':' hidden'}><div class="tp-days-row"><span>On days</span><div class="tp-days">${FE_DAYS1.map((l,d)=>`<label class="tp-day"><input type="checkbox" name="day" value="${d}" ${((pl.days||[1,3,5]).includes(d))?'checked':''}><span>${l}</span></label>`).join('')}</div></div></div>`
  +`<div class="tp-rep" data-rep="daily"${rep==='daily'?'':' hidden'}>${field('Repeat every (days)','every',Number(pl.every)||2,'number','min="1" max="30"')}</div>`
  +`<div class="tp-rep" data-rep="custom"${rep==='custom'?'':' hidden'}>${tpCustomBlock(dtStart,dtEnd)}</div>`;
 return form('training-plan',body,id?'Save plan':'Add plan',`data-id="${esc(id)}"`)
  +(id?action('tp-delete','Delete plan','text-btn tp-del',`data-id="${esc(id)}"`):'');
}
function trainingHistory(){
 const all=TRAINING_SESSIONS.slice();
 const filter=view.thPet||'',p=state.pets.find(x=>x.id===filter);
 const list=p?all.filter(s=>s.pet===p.name):all;
 const total=all.length,best=Math.max(...all.map(s=>s.score));
 const avg=Math.round(all.reduce((m,s)=>m+Number(s.score),0)/all.length);
 const ended=(state.trainingPlans||[]).filter(pl=>{const nx=fePlanNext(pl);return !!(nx&&nx.expired);});
 const plans=p?ended.filter(pl=>pl.pet===p.id):ended;
 const chips=`<div class="pets"><button class="pet-chip ${!filter?'active':''}" data-action="th-filter" data-id="" aria-label="All pets"><span class="pet-symbol">${icon('paw')}</span><span>All</span></button>${state.pets.map(x=>`<button class="pet-chip ${filter===x.id?'active':''}" data-action="th-filter" data-id="${esc(x.id)}" aria-label="Filter by ${esc(x.name)}"><span class="pet-avatar">${img(x.photo,'',x.name)}</span><span>${esc(x.name)}</span></button>`).join('')}</div>`;
 const planRows=plans.map(pl=>{
  const pn=(state.pets.find(x=>x.id===pl.pet)||{}).name||'',tot=Number(pl.totalCount)||0,done=tot,pct=tot?100:0;
  return `<button class="tr-item" data-go="training-plan-report?id=${esc(pl.id)}">${trRing(pct)}<span class="grow"><b>${esc(pl.name||'Training plan')}</b><small>${esc(pn)} · ${esc(fePlanDate(pl))}</small><small>${done} / ${tot} sessions · Plan report</small></span>${icon('arrow')}</button>`;
 }).join('');
 return `<div class="th-hero"><p class="eyebrow">MOONBACK · TRAINING</p><h2 class="serif">Training history</h2><p class="muted">Every session report, newest first.</p><div class="th-stats"><div><small>Sessions</small><b>${total}</b></div><div><small>Average</small><b>${avg}</b></div><div><small>Best</small><b>${best}</b></div></div></div>
 ${chips}
 <h4 class="tr-sec">Plan reports <span class="th-n">${plans.length}</span></h4>
 ${planRows||`<p class="tr-note">No completed plan reports yet.</p>`}
 <h4 class="tr-sec">${p?esc(p.name)+' · ':''}All sessions <span class="th-n">${list.length}</span></h4>
 ${list.length?list.map(s=>`<button class="tr-item" data-go="training-report?id=${esc(s.id)}">${trRing(s.score)}<span class="grow"><b>${esc(s.plan)}</b><small>${esc(s.pet)} · ${esc(s.date)} · ${esc(s.duration)}</small><small>${esc(s.reason)}</small></span>${icon('arrow')}</button>`).join(''):empty('No sessions yet','Training reports appear here after each session.','training','Back to training')}
 <p class="tr-note">Reports are read-only and include device-confirmed feedback only.</p>`;
}
const renderers={home,events:eventsPage,'event-detail':eventDetail,'event-edit':eventEdit,health,ai,'status-detail':hbStatusDetail,'daily-sleep':hbDailySleep,'weekly-report':hbWeeklyReport,'trend-analysis':hbTrend,'report-history':hbReportHistory,discover,profile,monitor,login:loginV2,register:()=>auth('register'),forgot:()=>auth('forgot'),pets,'pet-edit':petEdit,'pet-detail':petDetail,devices,'device-add':deviceAdd,'device-detail':deviceDetail,translation,fence,fences,'fence-edit':fenceEdit,history,trajectory,checkin,metric,report,'health-data':healthData,training,'training-plan':trainingPlanEdit,'training-history':trainingHistory,'training-report':trainingReport,'training-plan-report':trainingPlanReport,vets,'vet-detail':vetDetail,consult,'consult-history':consultHistory,post,share:sharePage,author:authorPage,publish,story,topic,messages,chat,friends,'friend-add':friendAdd,'friend-requests':friendRequests,mall,product,settings,notifications:notifPage,'app-update':appUpdate,personal,password,firmware,feedback,contact,help,'help-article':helpArticle,about,agreement,membership,'membership-upgrade':membershipUpgrade,'membership-downgrade':membershipDowngrade,feeding,'feeding-edit':feedingEdit,foods,'food-select':foodSelect,'food-add':foodAdd,privacy,terms,genetic,'genetic-new':geneticNew,'genetic-report':geneticReport,'device-bind':deviceBind,'setup-choice':setupChoice,'family-join':familyJoin};
function render(keepScroll=false){
 const pos=$('#app-content').scrollTop,doc=docMap[current.page],group=doc.dataset.group;
 $('#top-tabs').innerHTML=modules.map(([r,t,i])=>`<button class="tab ${r===group?'active':''}" role="tab" aria-selected="${r===group}" data-go="${r}">${icon(i)}${t}</button>`).join('');
 $('#bottom-nav').innerHTML=modules.filter(m=>!['login','monitor'].includes(m[0])).map(([r,t,i])=>`<button data-go="${r}" class="${r===group?'active':''}" aria-label="App navigation ${t}" aria-current="${r===group?'page':'false'}">${icon(i)}<span>${({home:'Home',health:'Health',ai:'AI Butler',discover:'Discover',profile:'Profile'})[r]}</span></button>`).join('');
 const noNav=group==='login'||['post','publish','share','device-bind','genetic','genetic-new','genetic-report','fence','fences','fence-edit','training-plan','training-history','training-report','training-plan-report','membership','membership-upgrade','membership-downgrade','family','family-join','family-invite','family-benefits','event-detail','event-edit'].includes(current.page);
 $('#bottom-nav').hidden=noNav;
 $('#bottom-nav').style.display=noNav?'none':'flex';
 const main=['home','health','ai','discover','profile','login','setup-choice'].includes(current.page);
 let header=(main||current.page==='share')?'':ib('back','Back','data-action="back"');
 header+=current.page==='home'?`${img('home_logo.png','app-logo','MoonBack')}<span class="spacer"></span>${`<button class="icon-btn${state.messagesRead?'':' has-unread'}" aria-label="Messages" data-go="messages">${icon('bell')}<span class="notif-dot"></span></button>`}${ib('plus','Add device','data-action="add-device-menu"')}`:(current.page==='health'?`${img('home_logo.png','app-logo','MoonBack')}<span class="spacer"></span>${`<button class="icon-btn${state.messagesRead?'':' has-unread'}" aria-label="Messages" data-go="messages">${icon('bell')}<span class="notif-dot"></span></button>`}`:(current.page==='login'?'':`<h2>${esc(current.page==='pet-edit'&&param('id')?'Edit Pet':(current.page==='fence'&&fzName()?fzName():(current.page==='membership'&&view.memberTab==='data'?'Data service':(titles[current.page]||doc.dataset.en||doc.querySelector('h2').textContent))))}</h2>`));
 if(['daily-sleep','weekly-report','trend-analysis','report-history','status-detail'].includes(current.page))header='';
 if(current.page==='feedback')header=`<span class="spacer"></span>${ib('close','Close','data-action="back"')}`;
 if(current.page==='share')header+=ib('close','Close','data-action="share-close"');
 if(current.page==='discover')header+=ib('plus','New post','data-go="publish"')+ib('comment','Messages','data-go="messages"');
 if(current.page==='profile')header+=ib('crown','Membership','data-go="membership"')+ib('settings','Settings','data-go="settings"');
 if(current.page==='genetic')header+=ib('plus','Add Genetic Test','data-go="genetic-new"');
 if(current.page==='events')header+=ib('plus','Add event','data-go="event-edit"');
 if(current.page==='family'&&view.famEmpty!=='no-family')header+=`<button class="icon-btn fam-more-btn" data-action="fam-more" aria-label="More options" aria-expanded="${!!view.famMoreOpen}">${famMoreIcon()}</button>${view.famMoreOpen?famMoreMenu():''}`;
 if(current.page==='training')header+=ib('plus','Add training plan','data-go="training-plan"')+ib('clock','History','data-go="training-history"');
 if(current.page==='event-edit')header=ib('back','Back','data-action="back"')+`<h2>${param('id')?'Edit event':'New event'}</h2>`;
 if(current.page==='fence')header+=(fzName()?ib('power','Turn fence off','data-action="fence-off"'):'')+ib('settings','Manage fences','data-go="fences"');
 if(current.page==='fences')header+=ib('plus','New fence','data-go="fence-edit"');
 if(current.page==='fence-edit'){const feId=param('id');header=`${ib('back','Back','data-action="back"')}<h2>${feId?'Edit fence':'New fence'}</h2>${feId?ib('trash','Delete fence',`data-action="fence-delete" data-id="${esc(feId)}"`):''}`;}
 $('#app-header').innerHTML=header;
 if(current.page.startsWith('family')&&typeof syncFamRoleBtns==='function')syncFamRoleBtns();syncFamEmptyBtns();
 $('#app-content').classList.toggle('ds-page',current.page==='discover');
 $('#app-content').classList.toggle('has-composer',current.page==='post');
 $('#app-content').classList.toggle('has-publish',current.page==='publish');
 $('#app-content').classList.toggle('has-ai-composer',current.page==='ai');
 $('.screen').classList.toggle('ds-screen',current.page==='discover');
 if(current.page==='discover'){const m=$('#app-header [data-go="messages"]');if(m){m.classList.add('has-unread');m.insertAdjacentHTML('beforeend','<span class="notif-dot"></span>');}}
 $('#app-header').classList.toggle('pe-head',current.page==='pet-edit');
 view.sdAiKey='';
 try{$('#app-content').innerHTML=renderers[current.page]();}catch(err){console.error('[MoonBack] Unable to render '+current.page,err);$('#app-content').innerHTML='<div class="empty">'+icon('paw')+'<strong>Something went wrong</strong>This page could not be displayed.'+navButton('home','Back to Home','primary')+'</div>';}
  if(current.page==='login'&&view.lgCooldownUntil>Date.now())lgStartTick();
 {const cr=$('#app-content .ds-chips');if(cr&&view.chipScroll)cr.scrollLeft=view.chipScroll;}
 $('#app-content').scrollTop=keepScroll?pos:0;
 if(current.page==='ai'&&!keepScroll){const ac=$('#app-content'),toEnd=()=>{ac.scrollTop=ac.scrollHeight;};toEnd();requestAnimationFrame(toEnd);setTimeout(toEnd,140);}
 const fabMap={profile:`<button class="fab-vet" data-go="consult-history" aria-label="Online vet consultations" title="Online vet consultations">${icon('comment')}</button>`,contact:`<button class="fab-edit" data-go="feedback" aria-label="Write feedback" title="Write feedback">${icon('edit')}</button>`,help:`<button class="fab-edit" data-go="feedback" aria-label="Write feedback" title="Write feedback">${icon('edit')}</button>`};
 if($('#fab-layer'))$('#fab-layer').innerHTML=fabMap[current.page]||'';
 if(current.page==='status-detail'&&view.sdAiKey){const p=pet();$('#fab-layer').insertAdjacentHTML('beforeend',hbStatusAi(p,hbCap(p),view.sdAiKey));}
 $('#app-content').classList.toggle('has-fab',!!fabMap[current.page]);
 docs.forEach(d=>d.hidden=d!==doc);
 $('#doc-module').textContent=moduleName(group);
 $('#page-picker').value=current.page;
 $('#preview-state').textContent=!storageAvailable?'● 会话模式 · 刷新可能重置':state.emptyMode?'● 空数据演示':'● 示例数据';
 document.title='MoonBack · '+doc.querySelector('h2').textContent;
 startDiscoverSlides();
 if(current.page==='fence')fzWalkStart();else fzWalkStop();
 if(current.page==='health')hbSyncDocCombo();
}
function readRoute(){
 avClose();clearInterval(operationTimer);transStopLive();fzStopTimer();view.feRepeatOpen=false;view.fenceFind=null;view.fenceListen=null;if(view.fenceShockUntil&&Date.now()>=view.fenceShockUntil)view.fenceShockUntil=0;clearInterval(discoverSlidesTimer);clearInterval(bindDoneTimer);bindDoneTimer=null;view.recording=false;if(view.firmwareStage==='updating'){view.firmwareStage='available';view.firmwareProgress=0;}if(view.healthProgress<100)view.healthProgress=0;
 closeModal();const raw=location.hash.slice(1)||'home',[page,q]=raw.split('?');
 if(!docMap[page]||!renderers[page]){go('home');return;}
 const old=current.page;
 current={page,params:new URLSearchParams(q||'')};
 if(old!==page)view.postImage=0;
 if(page==='login'&&old!==page)view.lgStep='buttons';
 if(page==='genetic-new'&&old!==page){view.gtStep='scan';view.gtKit='';view.gtPet=param('id')||'';}
 if(page==='pet-edit'&&old!==page){newWiz(param('id')||'');}
 if(page==='event-edit'&&old!==page){view.evDraft=evDraftInit(state.events.find(e=>e.id===param('id'))||null);}
if(page==='device-bind'&&old!==page){newBind();}
 if(page==='fence-edit'||page==='training-plan'){const want=param('id')||'';const key=page+'|'+want;if(old!==page||!view.fenceDraft||view.feDraftKey!==key){if(old!==page){view.feZoom=1;view.feOx=50;view.feOy=50;view.fePlace='park';view.feSearchOpen=false;}if(page==='fence-edit')gfOpen(want);else tpOpen(want);view.feDraftKey=key;}}
 if(page==='pet-detail'){const p=state.pets.find(p=>p.id===param('id'));if(p)selectPet(p.id);}
 if(page==='device-detail'){const d=state.devices.find(d=>d.id===param('id'));if(d?.pet)selectPet(d.pet);}
  previousHash=raw;
  render();
}
function toast(t){clearTimeout(toastTimer);const el=$('#app-toast');el.textContent=t;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,3400);}
let modalOnClose=null;
function modal(title,text,confirmText,callback,html='',closeLabel='Got it',footer='',onClose=null){modalOnClose=onClose||null;modalFocus=document.activeElement;modalCallback=callback;$('#modal-layer').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="row between"><h3 id="modal-title">${esc(title)}</h3>${ib('close','Close dialog','data-action="close-modal"')}</div>${text?`<p>${esc(text)}</p>`:""}${html}${footer?`<div class="row fz-foot">${footer}</div>`:`<div class="row">${action('close-modal',confirmText?'Cancel':closeLabel,confirmText||closeLabel==='Got it'||/<button[^>]*class="[^"]*\bprimary\b/.test(html)?'secondary':'primary')}${confirmText?action('confirm-modal',esc(confirmText),'primary'):''}</div>`}</div>`;$('#modal-layer').hidden=false;{const dlg=$('#modal-layer .modal');if(dlg){dlg.tabIndex=-1;dlg.focus();}else $('#modal-layer button').focus();}}
function closeModal(){if($('#modal-layer').hidden)return;$('#modal-layer').hidden=true;modalCallback=null;const cb=modalOnClose;modalOnClose=null;if(modalFocus?.isConnected)modalFocus.focus();if(cb)cb();}
function confirm(title,text,callback){modal(title,text,'Confirm',callback);}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function now(){return new Date().toLocaleString('zh-CN',{hour12:false});}
function refresh(message='',keepScroll=true){save();render(keepScroll);if(message)toast(message);}
function sendAi(text){
 if(!pet())return;
 const p=pet(),m=metrics(),ms=state.conversations[p.id]||(state.conversations[p.id]=[]);
 const at=view.aiAttach,t=String(text==null?'':text).trim();
 if(!t&&!at){toast('Write a question, or attach a file, photo or DNA report');return;}
 let reply;
 if(at&&at.kind==='report'){
  const g=(state.geneticTests||[]).find(x=>x.id===at.id),r=g?gtReportFor(g):null;
  const comp=r?r.composition.map(([n,v])=>`${n} ${v}%`).join(', '):'not available';
  const flag=r?(r.risks.filter(x=>x[2]!=='ok').map(([n,v])=>`${n} · ${v}`).join('; ')||'nothing flagged'):'not available';
  const traits=r?r.traits.map(([k,v])=>`${k}: ${v}`).join('; '):'';
  reply=`From ${p.name}’s DNA report (kit ${at.kitId}) — breed mix: ${comp}. Genetic health: ${flag}. ${traits?traits+'. ':''}Ask me what any item means, or how to plan feeding and exercise around it.`;
 }
 else if(at&&at.kind==='photo'){
  reply=`Thanks — I’ve saved the ${at.from==='camera'?'photo you just took':'photo'} to this conversation for ${p.name}. This demo cannot read images, so tell me what you see (skin, stool, gait or a wound) and I’ll help you judge it together with today’s activity and sleep.`;
 }
 else if(at&&at.kind==='file'){
  reply=`Received “${at.name}”. This demo keeps the file in this conversation only and cannot read its contents — tell me what it says (a lab result, a vet note or a feeding plan) and I’ll help you read it alongside ${p.name}’s activity and sleep.`;
 }
 else if(/sleep/i.test(t))reply=`${p.name} slept ${m.sleep.toFixed(1)} hours. Give it a few days, then read it together with activity and mood. Open Health to see the trend.`;
 else if(/care|advice/i.test(t))reply=`For ${p.name}, keep a steady routine, plenty of water and gentle activity. If discomfort persists, consult a vet.`;
 else if(/heart/i.test(t))reply=`${p.name} ’s heart rate is ${m.heart} bpm, breathing rate ${m.breath} breaths/min. See Health for metric trends.`;
 else reply=`Today, ${p.name} walked ${m.steps.toLocaleString()} steps, was active for ${m.activity} hours and slept ${m.sleep.toFixed(1)} hours. Everything looks steady — ask me about sleep, heart rate or care tips.`;
 ms.push({role:'user',text:t,attach:at&&(at.kind==='report'||at.kind==='file')?at.label:'',attachKind:at?at.kind:'',photo:at&&at.kind==='photo'?at.url:''},{role:'assistant',text:reply});
 view.aiAttach=null;view.aiMenu=false;refresh();$('#app-content').scrollTop=$('#app-content').scrollHeight;
}
function deleteBy(collection,id,msg){confirm('Delete?',msg,()=>{state[collection]=state[collection].filter(x=>x.id!==id);refresh('Deleted');});}
/* Discover 分类胶囊：鼠标可左右拖动 */
let chipDrag=null,chipDragged=false;
const chipClass=el=>el&&el.classList&&el.classList.contains('ds-chips')?el:null;
document.addEventListener('pointerdown',e=>{const row=chipClass(e.target.closest&&e.target.closest('.ds-chips'));if(!row||e.pointerType==='touch')return;chipDrag={row,x:e.clientX,left:row.scrollLeft};chipDragged=false;row.classList.add('dragging');});
document.addEventListener('pointermove',e=>{if(!chipDrag)return;const dx=e.clientX-chipDrag.x;if(Math.abs(dx)>4)chipDragged=true;if(chipDragged){chipDrag.row.scrollLeft=chipDrag.left-dx;view.chipScroll=chipDrag.row.scrollLeft;if(e.cancelable)e.preventDefault();}});
const chipEnd=()=>{if(!chipDrag)return;chipDrag.row.classList.remove('dragging');chipDrag=null;};
document.addEventListener('pointerup',chipEnd);
document.addEventListener('pointercancel',chipEnd);
/* Quick Access 设置菜单：拖拽排序（逐格交换） */
let qaDrag=null;
document.addEventListener('pointerdown',e=>{
 const grip=e.target.closest&&e.target.closest('.qa-grip');if(!grip)return;
 const li=grip.closest('.qa-item'),list=li&&li.parentElement;if(!list)return;
 if(e.cancelable)e.preventDefault();
 const items=[...list.querySelectorAll('.qa-item')];
 const rect=li.getBoundingClientRect();
 const slot=items.length>1?Math.abs(items[1].getBoundingClientRect().top-items[0].getBoundingClientRect().top):rect.height+8;
 qaDrag={li,list,startY:e.clientY,slot:slot||rect.height+8,startKeys:items.map(x=>x.dataset.key)};
 li.classList.add('dragging');
});
document.addEventListener('pointermove',e=>{
 if(!qaDrag)return;
 const {li,list,slot}=qaDrag,dy=e.clientY-qaDrag.startY;
 li.style.transform=`translateY(${Math.max(-slot*0.6,Math.min(slot*0.6,dy))}px)`;
 if(dy<-slot*0.5){
  const prev=li.previousElementSibling;
  if(prev&&prev.classList.contains('qa-item')){list.insertBefore(li,prev);qaDrag.startY=e.clientY;li.style.transform='';}
 }else if(dy>slot*0.5){
  const next=li.nextElementSibling;
  if(next&&next.classList.contains('qa-item')){list.insertBefore(next,li);qaDrag.startY=e.clientY;li.style.transform='';}
 }
 if(e.cancelable)e.preventDefault();
});
const qaEnd=()=>{
 if(!qaDrag)return;
 const {li,list,startKeys}=qaDrag;
 li.classList.remove('dragging');li.style.transform='';
 const keys=[...list.querySelectorAll('.qa-item')].map(x=>x.dataset.key);
 qaDrag=null;
 if(keys.length!==QUICK_ITEMS.length)return;
 if(keys.join(',')===startKeys.join(','))return;
 state.quickOrder=keys;save();render(true);openQuickSettings();
};
document.addEventListener('pointerup',qaEnd);
document.addEventListener('pointercancel',qaEnd);
document.addEventListener('scroll',e=>{if(chipClass(e.target))view.chipScroll=e.target.scrollLeft;},true);
document.addEventListener('click',e=>{if(chipDragged){if(e.target.closest&&e.target.closest('.ds-chips')){e.preventDefault();e.stopPropagation();}chipDragged=false;}},true);
/* 睡眠时长分期卡：向右拖动查看分期分布，向左拖动返回占比 */
let shDrag=null;
document.addEventListener('pointerdown',e=>{
 const card=e.target.closest&&e.target.closest('[data-sh-card]');if(!card)return;
 shDrag={card,x:e.clientX,y:e.clientY,vertical:false};
});
document.addEventListener('pointermove',e=>{
 if(!shDrag)return;
 const dx=e.clientX-shDrag.x,dy=e.clientY-shDrag.y;
 if(!shDrag.vertical&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){shDrag.vertical=true;return;}
 if(shDrag.vertical)return;
 if(dx>25)shDrag.card.classList.add('detail');
 else if(dx<-25)shDrag.card.classList.remove('detail');
});
const shEnd=()=>{shDrag=null;};
document.addEventListener('pointerup',shEnd);
document.addEventListener('pointercancel',shEnd);
document.addEventListener('click',e=>{
 if(!e.target.closest('.fe-search'))feSearchClose();
 if(view.feRepeatOpen&&['fence-edit','training-plan'].includes(current.page)&&!e.target.closest('.fe-rep-wrap')){view.feRepeatOpen=false;const rw=document.querySelector('.fe-rep-wrap');if(rw){rw.classList.remove('open');const mn=rw.querySelector('.fe-rep-menu');if(mn)mn.remove();const tg=rw.querySelector('.fe-rep-trigger');if(tg)tg.setAttribute('aria-expanded','false');}}
 if(view.topicPanelOpen&&!e.target.closest('.topic-section')){view.topicPanelOpen=false;const l=document.querySelector('#app-content .topic-list');if(l)l.hidden=true;}
 if(view.aiMenu&&current.page==='ai'&&!e.target.closest('.ai-attach-menu')&&!e.target.closest('.chat-plus')){view.aiMenu=false;render(true);}
 if(view.aiPetMenu&&current.page==='ai'&&!e.target.closest('.cp-menu')&&!e.target.closest('.cp-name')){view.aiPetMenu=false;render(true);}
 const link=e.target.closest('[data-go]');if(link){e.preventDefault();go(link.dataset.go);return;}
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action,id=b.dataset.id,v=b.dataset.value;
 switch(a){
 case 'sh-toggle':{
  const card=b.closest('[data-sh-card]');if(card)card.classList.toggle('detail');
  break;
 }
 case 'hb-metric-help':openMetricHelp(v);break;
 case 'hb-jump':{const t=document.getElementById(id);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});break;}
 case 'sd-ai-toggle':{
  const box=b.closest('.hb-sd-ai');if(!box)break;
  const open=box.classList.toggle('open');
  b.setAttribute('aria-expanded',open?'true':'false');
  const body=box.querySelector('.hb-sd-ai-body');if(body)body.hidden=!open;
  const page=document.querySelector('#app-content .hb-page');if(page)page.classList.toggle('ai-open',open);
  break;
 }
 case 'sd-ai-ask':{
  const box=b.closest('.hb-sd-ai'),log=box&&box.querySelector('.hb-sd-ai-log'),q=b.dataset.q||'';
  if(log){log.insertAdjacentHTML('beforeend',`<div class="hb-sd-ai-msg me">${esc(q)}</div><div class="hb-sd-ai-msg ai">${esc(hbStatusAiReply(q,(box&&box.dataset.key)||'recovery',(box&&box.dataset.tier)||'full'))}</div>`);log.scrollTop=log.scrollHeight;}
  break;
 }
 case 'sd-ai-send':{
  e.preventDefault();
  const form=b.closest('form'),inp=form&&form.querySelector('input'),q=inp?String(inp.value||'').trim():'';
  if(!q)break;
  const box=form.closest('.hb-sd-ai'),log=box&&box.querySelector('.hb-sd-ai-log');
  if(log){log.insertAdjacentHTML('beforeend',`<div class="hb-sd-ai-msg me">${esc(q)}</div><div class="hb-sd-ai-msg ai">${esc(hbStatusAiReply(q,(box&&box.dataset.key)||'recovery',(box&&box.dataset.tier)||'full'))}</div>`);log.scrollTop=log.scrollHeight;}
  if(inp)inp.value='';
  break;
 }
 case 'tp-date-add':{
  const f=b.closest('form');if(!f)break;
  const inp=f.querySelector('[name="tpDate"]');if(!inp||!inp.value){toast('Pick a date first');break;}
  const d=inp.value,sd=(f.querySelector('[name="start"]')||{}).value||'',ed=(f.querySelector('[name="end"]')||{}).value||'';
  if((sd&&d<sd)||(ed&&d>ed)){toast('Pick a date within Training Date');break;}
  const arr=view.tpCustomDates||(view.tpCustomDates=[]);
  if(arr.includes(d)){toast('Date already added');break;}
  arr.push(d);arr.sort();inp.value='';tpCustomRender(f);break;
 }
 case 'tp-date-del':{
  view.tpCustomDates=(view.tpCustomDates||[]).filter(x=>x!==v);
  tpCustomRender(b.closest('form'));break;
 }
 case 'mb-tab':view.memberTab=v||'plan';render(true);break;
  case 'mb-tier':view.memberTier=v||'plus';render(true);break;
  case 'mb-cycle':view.memberCycle=v||'auto-month';render(true);break;
  case 'mb-up-tier':view.memberUpTier=v;render(true);break;
  case 'mb-up-cycle':view.memberUpCycle=v||'year';render(true);break;
  case 'mb-down-tier':view.memberDownTier=v;render(true);break;
  case 'mb-down-cycle':view.memberDownCycle=v||'month';render(true);break;
  case 'mb-up-confirm':{
   const cur=mbNowTier(),targets=MB_ORDER.slice(MB_ORDER.indexOf(cur)+1);
   const tier=targets.includes(view.memberUpTier)?view.memberUpTier:targets[0];if(!tier)break;
   const cycle=view.memberUpCycle==='month'?'month':'year';
   state.member=true;state.memberTier=tier;view.memberTier=tier;state.memberPlan={tier,cycle,price:MB_PRICES[tier][cycle],at:now(),until:mbDate(cycle),auto:false};state.memberPending=null;
   save();go('membership');toast('Upgraded to '+MB_TIERS[tier].name+' (demo) · effective immediately');break;
  }
  case 'mb-down-confirm':{
   const tier=MB_TIERS[view.memberDownTier]?view.memberDownTier:'free';
   const p=state.memberPlan||{},until=p.until||mbDate(p.cycle||'month');
   state.memberPending={tier,at:until};save();go('membership');toast('Downgrade to '+MB_TIERS[tier].name+' scheduled · effective '+until);break;
  }
  case 'mb-down-cancel':state.memberPending=null;refresh('Scheduled downgrade cancelled (demo)');break;
  case 'mb-data-dev':{const arr=mbDataSel().slice(),i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else{arr.push(v);(view.memberDataCycles||(view.memberDataCycles={}))[v]=mbDevCycle(v);}view.memberDataDevices=arr;render(true);break;}
  case 'mb-data-cycle':{const id=b.dataset.id;if(!id)break;(view.memberDataCycles||(view.memberDataCycles={}))[id]=v||'month';render(true);break;}
  case 'mb-agree':view.memberAgree=!!b.checked;break;
  case 'mb-data-cancel':{
   const id=b.dataset.id;if(!id)break;
   confirm('Cancel data service','Billing stops for this Smart Harness. Demo only.',()=>{const ds=state.dataServices||(state.dataServices={});delete ds[id];save();refresh('Data service cancelled for this device (demo)');});
   break;
  }
  case 'mb-subscribe':{
   if(!view.memberAgree){toast('Please agree to the paid service terms first');break;}
   if(view.memberTab==='data'){
    if(!mbHarnesses().length){toast('Link a Smart Harness first');break;}
    const ids=mbDataSel();if(!ids.length){toast('Choose at least one Smart Harness');break;}
    ids.forEach(id=>{const cyc=MB_DATA_CYCLES.find(c=>c[0]===mbDevCycle(id))||MB_DATA_CYCLES[0];(state.dataServices||(state.dataServices={}))[id]={plan:'mobile',cycle:cyc[0],price:cyc[2],at:now()};});
    refresh('Data service activated for '+ids.length+' Smart Harness device'+(ids.length>1?'s':'')+' (demo)');
    break;
   }
   const tier=MB_TIERS[view.memberTier]?view.memberTier:'plus';
   if(tier==='free'){state.member=false;state.memberTier='free';state.memberPlan=null;state.memberPending=null;refresh('Free plan selected · no membership charge');break;}
   const cycle=view.memberCycle,wasActive=!!state.member&&state.memberTier===tier;
   state.member=true;state.memberTier=tier;state.memberPlan={tier,cycle,price:MB_PRICES[tier][cycle],at:now(),until:mbDate(cycle),auto:mbAutoCycle(cycle)};state.memberPending=null;
   refresh('Membership '+(wasActive?'renewed':'upgraded')+' to '+MB_TIERS[tier].name+' (demo) · '+(mbAutoCycle(cycle)?'next charge '+state.memberPlan.until:'expires '+state.memberPlan.until));
   break;
  }
 case 'back':back();break;
 case 'fence-pet':{
  const rows=state.pets.map(x=>{
   const dev=hasFenceDev(x.id),cur=x.id===pet().id;
   const g=dev?(gfFor(x.id).find(o=>o.enabled)||null):null;
   let meta='',tail='';
   if(!dev){meta='<small class="fz-pmeta none">No device</small>';}
   else if(!g){meta='<small class="fz-pmeta off">Fence off</small>';tail=`<button class="fz-ppick" data-action="fence-pick" data-value="${esc(x.id)}">Choose fence</button>`;}
   else{const inside=fzInZone(g,fzPos(g,x.id));meta=`<small class="fz-pmeta">${esc(g.name)} · <b class="${inside?'in':'out'}">${inside?'Inside zone':'Outside zone'}</b></small>`;}
   return `<div class="list-row fz-prow${cur?' on':''}"><button class="fz-pmain" data-action="fence-pet-set" data-value="${esc(x.id)}">${img(x.photo,'avatar',x.name)}<span class="fz-pbody"><b>${esc(x.name)}</b>${meta}</span></button>${tail}${cur?'<span class="badge">Current</span>':''}</div>`;
  }).join('');
  modal('Switch pet','',null,null,`<div class="setting-group fz-pgroup">${rows}</div>`,'Cancel');
  break;
 }
 case 'fence-pick':{if(v)selectPet(v);closeModal();go('fences');break;}
 case 'fence-pet-set':{if(state.pets.some(x=>x.id===v)){state.selected=v;save();}closeModal();render();break;}
 case 'fz-find':{if(!pet())break;modal('Find pet','',null,null,fzPanelDurs('fz-find-start','Find pet',`Rings the harness and refreshes its location every 10 s.`, [5,10,30]),'Cancel');break;}
 case 'fz-find-start':{const rm=$('#fz-remember');if(rm&&rm.checked){fzPrefs().findSec=Number(v)||10;save();}closeModal();const sec=Number(v)||10;view.fenceFind={left:sec,total:sec};render(true);fzStartTimer();toast(`Ringing ${pet().name}’s harness for ${sec} s`);break;}
 case 'fz-listen':{if(!pet())break;modal('Listen','',null,null,fzPanelDurs('fz-listen-start','Listen','The device records, uploads, then you listen. Expect 15–40 s — this is not a live call.',FZ_DUR),'Cancel');break;}
 case 'fz-listen-start':{const rm=$('#fz-remember');if(rm&&rm.checked){fzPrefs().listenSec=Number(v)||10;save();}closeModal();const sec=Number(v)||10;view.fenceListen={left:sec,total:sec};render(true);fzStartTimer();toast('Recording started on the device');break;}
 case 'fz-talk':{if(!pet())break;modal(`Talk to ${pet().name}`,'',null,null,`<p class="fz-hint">Press and hold to speak. Up to 10 s. The device cannot record while it is playing.</p><button class="fz-talk" data-talk-hold>${icon('volume')}<span>Hold to talk</span></button><p class="fz-hint fz-center" id="fz-talk-state">Release to send</p>`,'Cancel');break;}
 case 'fz-vibrate':{if(!pet())break;fzPanelVib();break;}
 case 'fz-vib-pattern':{const vb=fzVib();vb.pattern=v||'long';fzPanelVib();break;}
 case 'fz-vib-minus':{const vb=fzVib();vb.repeat=Math.max(1,vb.repeat-1);fzPanelVib();break;}
 case 'fz-vib-plus':{const vb=fzVib();vb.repeat=Math.min(5,vb.repeat+1);fzPanelVib();break;}
 case 'fz-vib-send':case 'fz-vib-quick':{const vb=fzVib(),rm=$('#fz-remember');if(a==='fz-vib-quick'){vb.pattern='long';vb.repeat=2;}if(rm&&rm.checked){fzPrefs().vibPattern=vb.pattern;fzPrefs().vibRepeat=vb.repeat;save();}closeModal();(state.deviceOps||(state.deviceOps=[])).unshift({pet:pet().id,kind:'vibrate',detail:`${fzVibDetail(vb.pattern)} × ${vb.repeat}`,at:now()});save();toast(`Vibration sent · ${fzVibDetail(vb.pattern)} × ${vb.repeat}`);break;}
 case 'fz-shock':{if(!pet())break;fzPanelShock();break;}
 case 'fz-shock-next':{view.fenceShockStep=Number(v)||2;modal('Shock · Set up','',null,null,fzShockSetup(),'Cancel');break;}
 case 'fz-shock-enable':{const ack=$('#fz-shock-ack');if(!ack||!ack.checked){toast('Please confirm you understand the risks');break;}state.shockEnabled=true;view.fenceShockStep=0;save();if(current.page==='fence')render(true);modal('Shock','',null,null,fzShockPanel(),'Close');toast('Shock is now available on this device');break;}
 case 'fz-shock-level':{view.fenceShockLevel=Number(v)||1;if(view.fenceShockLevel===3&&view.fenceShockMs>1000)view.fenceShockMs=1000;modal('Shock','',null,null,fzShockPanel(),'Close');break;}
 case 'fz-shock-apply':{if(view.fenceShockUntil&&Date.now()<view.fenceShockUntil){toast('Wait for the 5 s cooldown');break;}const lv=view.fenceShockLevel||1,ms=Math.min(view.fenceShockMs||400,lv===3?1000:3000);(state.deviceOps||(state.deviceOps=[])).unshift({pet:pet().id,kind:'shock',detail:`Level ${lv} · ${ms} ms`,at:now()});view.fenceShockUntil=Date.now()+5000;save();fzPaintLive();fzStartTimer();toast(`Shock applied · Level ${lv} · ${ms} ms`);break;}
 case 'fz-play':{toast('Playing clip (demo)');break;}
 case 'fe-search-toggle':feSearchSet(!view.feSearchOpen);break;
 case 'fe-place':{view.fePlace=v||'park';fePlaceApply();const inp=$('#fe-place-name'),lst=$('#fe-place-list');if(inp)inp.value=fePlace(view.fePlace).name;if(lst)lst.hidden=true;feSearchClose();toast('Map moved to '+fePlace(view.fePlace).name);break;}
 case 'fe-voice-pick':{const el=document.querySelector('[data-voice-file="'+b.dataset.act+'"]');if(el)el.click();break;}
 case 'fe-voice-record':{const d=gfDraft(),act=b.dataset.act,t=gfVoiceTarget(d,act);if(!t)break;const cur=t.voice;if(cur&&cur.kind==='record'){t.voice={kind:'',name:''};toast('Recording cleared');}else{t.voice={kind:'record',name:'Voice note '+new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})};toast('Recording saved (demo)');}render(true);break;}
 case 'fe-voice-play':{const d=gfDraft(),act=b.dataset.act,t=gfVoiceTarget(d,act),vc=t&&t.voice;if(!vc||!vc.name)break;const url=view.feVoiceUrls&&view.feVoiceUrls[act+':'+vc.name];if(url){const au=new Audio(url);au.play().catch(()=>toast('Tap again to play'));}else toast('Playing “'+vc.name+'” (demo)');break;}
 case 'fe-voice-clear':{const d=gfDraft(),act=b.dataset.act,t=gfVoiceTarget(d,act);if(t){t.voice={kind:'',name:''};render(true);toast('Voice removed');}break;}
 case 'fe-voice-saved':{const list=state.savedSounds||[];modal('Saved sounds','',null,null,list.length?`<div class="fe-saved-list">${list.map(x=>`<button class="fe-saved-item" data-action="fe-voice-saved-pick" data-act="${esc(b.dataset.act||'')}" data-id="${esc(x.id)}">${icon('bookmark')}<span class="grow">${esc(x.name)}</span><small>${esc(x.direction||'')}</small></button>`).join('')}</div>`:'<p class="muted">No saved sounds yet. Save one from Pet Language Translator.</p>','Close');break;}
 case 'fe-voice-saved-pick':{const d=gfDraft(),t=gfVoiceTarget(d,b.dataset.act),snd=(state.savedSounds||[]).find(x=>x.id===id);if(!t||!snd)break;t.voice={kind:'saved',name:snd.name};closeModal();render(true);toast('Sound applied · '+snd.name);break;}
 case 'fe-plan-new':{const d=gfDraft();if(!d)break;view.fePlanMode='new';if(!Array.isArray(d.levels)||!d.levels.length)d.levels=gfLevels(null,{on:true});render(true);break;}
 case 'fe-vib-pattern':{const d=gfDraft(),i=Number(b.dataset.lv);if(d&&d.levels&&d.levels[i]){d.levels[i].params.vibrate.pattern=v||'short';render(true);}break;}
 case 'fe-preset-save':modal('Save warning plan','',null,null,'<label class="field">Plan name<input id="fe-preset-name" maxlength="20" placeholder="e.g. Home alert"></label><button class="primary fz-wide" data-action="fe-preset-do-save">Save plan</button>','Cancel');break;
 case 'fe-preset-do-save':{const nm=String(($('#fe-preset-name')||{}).value||'').trim(),d=gfDraft();if(!nm){toast('Give this plan a name');break;}if(!d)break;(state.warningPresets||(state.warningPresets=[])).push({id:uid(),name:nm,warn:gfWarn(d.warn),levels:gfLevels(d.levels,d.warn)});save();closeModal();render(true);toast('Plan saved · '+nm);break;}
 case 'fe-preset-apply':{const pr=(state.warningPresets||[]).find(x=>x.id===id),d=gfDraft();if(!pr||!d)break;d.warn=gfWarn(pr.warn);d.levels=gfLevels(pr.levels,pr.warn);render(true);toast('Plan applied · '+pr.name);break;}
 case 'fe-preset-delete':{state.warningPresets=(state.warningPresets||[]).filter(x=>x.id!==id);save();render(true);toast('Plan deleted');break;}
 case 'fence-save':{
  const d=gfDraft();if(!d)break;
  const nm=String(($('#fe-name')||{}).value||'').trim();
  if(!nm){toast('Give this fence a name');break;}
  d.name=nm;
  const owner=(view.fePet&&state.pets.some(x=>x.id===view.fePet))?view.fePet:pet().id;
  const rects=gfRects(d),chk=gfCheckRects(rects);
  if(!chk.ok){toast(chk.msg);break;}
  const pts=gfRectsToPoints(rects);
  // Save & Active 已删除：Save 沿用草稿当前启用状态（新建默认启用，编辑保持原状态）
  let draftOnly=false;
  const goActive=!!d.enabled;
  if(goActive&&gfFor(owner).filter(g=>g.enabled&&g.id!==d.id).length>=GF_MAX){d.enabled=false;draftOnly=true;}
  if(goActive)gfFor(owner).forEach(o=>{if(o.id!==d.id&&o.enabled){o.enabled=false;o.sync='draft';o.updatedAt=gfStamp();}});
  const item={id:d.id||uid(),pet:owner,name:d.name,shape:'quad',center:Object.assign({},d.center),rects:rects.map(r=>r.map(q=>({x:Number(q.x.toFixed(1)),y:Number(q.y.toFixed(1))}))),points:pts.map(q=>({x:Number(q.x.toFixed(1)),y:Number(q.y.toFixed(1))})),radius:Number(d.radius)||150,enabled:d.enabled,sync:d.enabled?'syncing':'draft',warn:gfWarn(d.warn),levels:gfLevels(d.levels,d.warn),updatedAt:gfStamp()};
  const i=state.geofences.findIndex(g=>g.id===d.id);
  if(i<0)state.geofences.push(item);else Object.assign(state.geofences[i],item);
  view.fenceDraft=null;save();go('fences');
  toast(draftOnly?`Saved as a draft — ${GF_MAX} fences are already active`:(chk.warn?'Saved. This zone is small, expect some false alarms':'Fence saved'));
  if(item.enabled)gfSyncLater(item.id);
  break;}
 case 'fence-delete':{const g=gfById(id);if(!g)break;confirm('Delete this fence?',`“${g.name}” will be removed from the device.`,()=>{state.geofences=gfAll().filter(x=>x.id!==id);view.fenceDraft=null;save();go('fences');toast('Fence deleted');});break;}
 case 'fence-retry':{const g=gfById(id);if(!g)break;g.sync='syncing';g.updatedAt=gfStamp();save();render(true);toast('Syncing fence…');gfSyncLater(id,1600);break;}
 case 'fence-more':{view.fenceAll=v==='less'?false:true;render(true);break;}
 case 'day-l3':{view.dayL3=view.dayL3||{};view.dayL3[id]=!view.dayL3[id];render(true);break;}
 case 'fence-chip':{const g=gfById(id);if(!g)break;if(g.enabled){g.enabled=false;g.sync='draft';g.updatedAt=gfStamp();save();render(true);toast('Fence alerts off for '+g.name);}else{if(gfFor(g.pet).filter(x=>x.enabled&&x.id!==g.id).length>=GF_MAX){toast(`All ${GF_MAX} device slots are in use. Turn one off first.`);break;}g.enabled=true;g.sync='syncing';g.updatedAt=gfStamp();save();render(true);gfSyncLater(g.id,1200);}break;}
 case 'fence-cancel':{const g=gfById(id);if(!g)break;g.enabled=false;g.sync='draft';g.updatedAt=gfStamp();save();render(true);toast('Sync cancelled — '+g.name+' turned off');break;}
 case 'hist-alerts':{
  const r=histById(b.dataset.id);if(!r)break;
  const body=r.alerts.length?`<div class="hi-alist">${r.alerts.map(a=>`<div class="hi-aline"><b>${esc(a.t)}</b><span>${esc(a.a)}</span></div>`).join('')}</div>`:'<p class="muted">No alerts during this session.</p>';
  modal('Session alerts',`${r.fence} · ${r.day} ${r.from}–${r.to}`,'',null,body,'Close');
  break;}
 case 'hist-report':{
  const r=histById(b.dataset.id);if(!r)break;
  modal('Usage report',`${r.fence} · ${r.day} ${r.from}–${r.to}`,'',null,
   `<div class="gf-rep-grid">
    <div><small>Active time</small><b>${esc(r.dur)}</b></div>
    <div><small>Alerts sent</small><b>${r.alerts.length}</b></div>
    <div class="hi-span"><small>Out of zone</small><b>${esc(r.out)}</b></div>
   </div>${r.sum?`<p class="hi-sum">${esc(r.sum)}</p>`:''}`,'Close');
  break;}
 case 'fe-rect-add':{
  const d=gfDraft();if(!d)break;
  const rs=gfRects(d);if(rs.length>=GF_RECT_MAX){toast(`A fence can have up to ${GF_RECT_MAX} rectangles`);break;}
  const base=gfRectBounds(rs[0]),w=base.x2-base.x1,h=base.y2-base.y1;
  const off=[[0.5,0.5],[-0.35,0.5],[0.5,-0.35]][rs.length-1]||[0.5,0.5];
  const x1=Math.max(2,Math.min(98-w,base.x1+off[0]*w)),y1=Math.max(2,Math.min(98-h,base.y1+off[1]*h));
  d.rects=rs.concat([gfRectPts({x1,y1,x2:x1+w,y2:y1+h})]);
  gfSyncDraft(d);view.feRectSel=d.rects.length-1;render(true);toast(`Rectangle ${d.rects.length} added · drag to overlap`);break;}
 case 'fe-rect-remove':{
  const d=gfDraft();if(!d||d.rects.length<=1)break;
  d.rects.splice(Math.min(view.feRectSel||0,d.rects.length-1),1);
  gfSyncDraft(d);view.feRectSel=Math.max(0,(view.feRectSel||0)-1);render(true);toast('Rectangle removed');break;}
 case 'fe-pet':{const x=state.pets.find(y=>y.id===v);if(!x)break;if(!hasFenceDev(x.id)){modal(x.name+' has no fence device','Add a Smart Harness to '+x.name+', then set a fence.','Add device',()=>{closeModal();go('device-add');},'','Cancel');break;}view.fePet=x.id;state.selected=x.id;render(true);break;}
 case 'discover-stories':modal('Stories','Pick a creator to view their story.',null,null,`<div class="setting-group">${authors.map((a,i)=>row(a.name.split('.')[0],'story?index='+i,'paw')).join('')}</div>`);break;
 case 'fz-away-keep':{const g=gfById(id),s=fzAwayState()[id];if(s){s.done=true;s.pending=false;}closeModal();toast(g?`“${g.name}” alerts kept on`:'Fence kept on');break;}
 case 'close-modal':{const st=fzAwayState();Object.keys(st).forEach(k=>{if(st[k].pending)st[k].pending=false;});closeModal();break;}
 case 'confirm-modal':{const cb=modalCallback;closeModal();if(cb)cb();break;}
 case 'help':modal('Usage & editing guide','The phone on the left is clickable and scrollable; the top tabs stay in sync with the phone menu.\n\nTo edit the notes on the right: open index.html in a text editor, search for the page title and edit the matching section, then save and refresh. Do not change data-page, data-group or id.',null,null,'<a href="Guide.html" target="_blank" rel="noopener">Open the full guide ↗</a>');break;
 case 'reset':confirm('Reset the demo?','This clears demo edits, chats and uploads in this browser and restores Lucky, Milo, Coco and the sample devices. Notes edited in the HTML file are not affected.',()=>{state=seed();Object.values(uploadedPhotos).flat().forEach(u=>URL.revokeObjectURL(u));Object.keys(uploadedPhotos).forEach(k=>delete uploadedPhotos[k]);pendingPhotos.forEach(u=>URL.revokeObjectURL(u));pendingPhotos=[];uploadGeneration++;uploadReading=false;publishDraft={body:'',tags:''};Object.keys(petPhotoSlots).forEach(k=>{URL.revokeObjectURL(petPhotoSlots[k]);delete petPhotoSlots[k];});view.firmwareStage='ready';view.healthProgress=0;clearInterval(operationTimer);save();if(current.page==='home')render();else go('home');toast('Sample data restored');});break;
 case 'empty-scenario':confirm('Try the empty demo state?','This clears the demo pets and devices to show the onboarding state. Use Reset demo in the top right to restore.',()=>{state=seed();state.pets=[];state.devices=[];state.records=[];state.feeding=[];state.selected='';state.emptyMode=true;save();if(current.page==='home')render();else go('home');toast('Switched to the empty demo state');});break;
 case 'expired-scenario':go('login');setTimeout(()=>toast('Session expired, please sign in again (demo)'),100);break;
 case 'pet':selectPet(id);refresh();break;
 case 'pet-scan':{const el=$('#pe-device-id');if(el){el.value='868681071353013';toast('Device ID scanned');}break;}
 case 'pet-step':{syncPetDraft();const w=wiz();if(w.done)break;const n=Number(v);if(n>=1&&n<=3){w.error='';w.step=n;render();}break;}
 case 'pet-wiz-mode':{const w=wiz();w.mode=v;if(v!=='existing'){w.deviceId='';w.reassign=false;}w.shockModule=false;w.error='';render(true);break;}
 case 'pet-wiz-scan':{const w=wiz();w.deviceId='868681071353013';w.scanType='harness';w.shockModule=false;w.error='';render(true);toast('Device ID scanned');break;}
 case 'pet-wiz-shock':petWizShock();break;
 case 'pet-wiz-breed':{syncPetDraft();const w=wiz();w.draft.breed=v;w.error='';render(true);break;}
 case 'pet-wiz-size':{const w=wiz();w.sizeFilter=v;w.error='';render(true);break;}
 case 'pet-health':{syncPetDraft();const w=wiz();w.draft[b.dataset.key]=v==='yes';w.error='';render(true);break;}
 case 'pet-wiz-back':{syncPetDraft();const w=wiz();w.error='';w.step=Math.max(1,w.step-1);render();break;}
case 'pet-wiz-home':{view.petWiz=null;go('home');toast('Pet added - welcome to MoonBack!');break;}
case 'bind-step':{syncBindDraft();const w=bindWiz();if(w.done)break;const n=Number(v);if(n>=1&&n<=3){w.error='';w.step=n;render();}break;}
case 'bind-mode':{const w=bindWiz();w.error='';render(true);break;}
case 'bind-scan':{const w=bindWiz();w.scanId='868681071353013';w.sn='';w.bindType='harness';w.error='';render(true);toast('Product scanned');break;}
case 'bind-sn-confirm':{const el=$('#bind-sn'),v=el?String(el.value||'').trim():'';const w=bindWiz();w.sn=v;if(!v){bindError('Enter the SN code.');render(true);break;}w.scanId=v;w.bindType='harness';w.error='';render(true);toast('SN confirmed');break;}
case 'bind-rescan':{const w=bindWiz();w.scanId='';w.sn='';w.error='';render(true);break;}
case 'bind-photo-remove':{const i=Number(v);if(petPhotoSlots[i]){try{URL.revokeObjectURL(petPhotoSlots[i]);}catch(e){}delete petPhotoSlots[i];render(true);}break;}
case 'bind-bind':{const w=bindWiz();if(!w.scanId){bindError('Scan the QR code or enter an SN code first.');render(true);break;}state.devices.push({id:uid(),name:'Smart Harness',type:'harness',serial:w.scanId,pet:'',online:true,battery:100,collarBattery:100});w.bound=true;w.deviceId=state.devices[state.devices.length-1].id;w.error='';w.step=3;save();render();break;}
case 'bind-breed':{syncBindDraft();const w=bindWiz();w.draft.breed=v;w.error='';render(true);break;}
case 'bind-size':{syncBindDraft();const w=bindWiz();w.sizeFilter=v;w.error='';render(true);break;}
case 'bind-back':{syncBindDraft();const w=bindWiz();w.error='';w.step=Math.max(1,w.step-1);render();break;}
case 'bind-next':{
 syncBindDraft();const w=bindWiz(),d=w.draft;
 if(w.step===1){if(!w.scanId){bindError('Scan the QR code or enter an SN code first.');render(true);break;}w.error='';w.step=2;render();break;}
 if(w.step===2){if(!String(d.name||'').trim()){bindError('Enter a pet name.');render(true);break;}if(!String(d.breed||'').trim()){bindError('Enter the breed.');render(true);break;}if(!String(d.age==null?'':d.age).trim()){bindError('Enter the age.');render(true);break;}if(!Number.isFinite(Number(d.weight))||Number(d.weight)<=0){bindError('Enter a valid weight.');render(true);break;}if(!String(d.height==null?'':d.height).trim()){bindError('Enter the height.');render(true);break;}w.error='';w.step=3;render();break;}
 if(w.step===3){const p={id:uid(),photo:'home_pet_coco.jpg',scene:'real_coco_sleep.jpg',status:'Resting now',type:(d.type==='Cat'?'Cat':'Dog'),breed:String(d.breed||'Mixed breed'),sex:String(d.sex||'Male'),weight:Number(d.weight)||0,name:String(d.name||'').trim(),age:d.age||'',height:d.height||'',emotional:d.emotional||'',owner:d.owner||'',contact:d.contact||'',nextVax:d.nextVax||''};state.pets.push(p);const dev=state.devices.find(x=>x.id===w.deviceId);if(dev)dev.pet=p.id;state.selected=p.id;save();w.petId=p.id;w.done=true;w.error='';render();startBindDoneCountdown();break;}
 break;
}
case 'bind-home':{clearInterval(bindDoneTimer);bindDoneTimer=null;view.bindWiz=null;go('home');toast('Setup complete — welcome to MoonBack!');break;}
case 'pet-wiz-next':{
  syncPetDraft();const w=wiz(),d=w.draft;
  if(w.step===1){
   if(w.mode==='scan'&&!w.deviceId){wizError('Scan a device first, or choose to link one later.');render(true);break;}
   if(w.mode==='existing'&&!w.deviceId){wizError('Choose a device, or choose to link one later.');render(true);break;}
   w.error='';w.step=2;render();break;
  }
  if(w.step===2){
   if(!String(d.name||'').trim()){wizError('Enter a pet name.');render(true);break;}
   if(!Number.isFinite(Number(d.weight))||Number(d.weight)<=0){wizError('Enter a valid weight.');render(true);break;}
   w.error='';w.step=3;render();break;
  }
  if(w.step===3){
   if(!w.editId&&Object.keys(petPhotoSlots).length<8){wizError('Please upload all 8 pet photos.');render(true);break;}
   let p=state.pets.find(x=>x.id===w.editId);
   if(!p){p={id:uid(),photo:'home_pet_coco.jpg',scene:'real_coco_sleep.jpg',status:'Resting now'};state.pets.push(p);}
   Object.assign(p,{name:String(d.name||'').trim(),type:'Dog',breed:d.breed||'Mixed breed',sex:d.sex||'Male',weight:Number(d.weight),age:d.age||'',height:d.height||'',emotional:d.emotional||'',owner:d.owner||'',contact:d.contact||'',nextVax:d.nextVax||'',deviceId:w.mode==='scan'?w.deviceId:'',healthHeart:!!d.healthHeart,healthEpilepsy:!!d.healthEpilepsy,healthNeuro:!!d.healthNeuro,healthCardio:!!d.healthCardio,healthSurgery:!!d.healthSurgery,healthAcute:!!d.healthAcute,healthPregnancy:!!d.healthPregnancy,healthOther:String(d.healthOther||'').trim()});
   if(w.mode==='existing'&&w.deviceId){
    const dev=state.devices.find(x=>x.id===w.deviceId);
    if(dev){dev.pet=p.id;if(w.reassign)toast('Device owner changed to '+p.name);}
   }else if(w.mode==='scan'&&w.deviceId){
    const dev=state.devices.find(x=>x.serial===w.deviceId);
    if(dev){dev.pet=p.id;toast('Device linked to '+p.name);}
    else{state.devices.push({id:uid(),name:'Smart Harness',type:'harness',serial:w.deviceId,pet:p.id,online:true,battery:100,collarBattery:100,shockEnabled:false});toast('Device paired and linked to '+p.name);}
   }
   if(w.shockModule){
    const sd=state.devices.find(x=>w.mode==='existing'?x.id===w.deviceId:x.serial===w.deviceId);
    if(sd){sd.shockEnabled=true;sd.shockDisclaimerAt=new Date().toISOString();state.shockEnabled=true;}
   }
   Object.keys(petPhotoSlots).forEach(k=>{URL.revokeObjectURL(petPhotoSlots[k]);delete petPhotoSlots[k];});
   state.selected=p.id;save();w.newId=p.id;w.done=true;w.error='';render();break;
  }
 }
 case 'add-device-menu':{view.devPick='harness';modal('Add a device','','Confirm',()=>{if(view.devPick==='house'){toast('This device is still in production');return;}showHarnessSpec();},devPickHtml());tidyDeviceModal();break;}
 case 'pick-device':{if(v==='house'){toast('This device is still in production');break;}view.devPick=v;document.querySelectorAll('.dev-opt').forEach(b=>{const on=b.dataset.value===v;b.classList.toggle('selected',on);const c=b.querySelector('.dev-check');if(c)c.textContent=on?'✓':'';});break;}
 case 'quick':modal('Quick Access','Pick a feature to continue.',null,null,`<div class="setting-group">${row('My pets','pets','paw')}${row('Remote care','monitor','camera')}${row('Voice translation','translation','mic')}${row('Health','health','health')}${row('Geofence','fence','fence')}${row('Feeding plan','feeding','food')}</div>`);break;
 case 'quick-settings':openQuickSettings();break;
 case 'qa-toggle':toggleQuick(v);break;
 case 'ev-tab':view.evTab=v==='history'?'history':'upcoming';render(true);break;
 case 'ev-filter':view.evFilter=v||'';render(true);break;
 case 'ev-set':{if(!view.evDraft)break;const k=b.dataset.key;if(!k)break;view.evDraft[k]=v;if(k==='type'&&v!=='medication'&&(view.evDraft.times||[]).length>1)view.evDraft.times=view.evDraft.times.slice(0,1);render(true);break;}
 case 'ev-weekday':{if(!view.evDraft)break;const n=Number(v),ws=view.evDraft.weekdays||[];view.evDraft.weekdays=ws.includes(n)?ws.filter(x=>x!==n):ws.concat(n);render(true);break;}
 case 'ev-time-add':{if(!view.evDraft)break;if((view.evDraft.times||[]).length>=8){toast('Up to 8 times per day');break;}view.evDraft.times=(view.evDraft.times||[]).concat('12:00');render(true);break;}
 case 'ev-time-del':{if(!view.evDraft)break;const i=Number(v);if((view.evDraft.times||[]).length<=1){toast('Keep at least one time');break;}view.evDraft.times=view.evDraft.times.filter((_,k)=>k!==i);render(true);break;}
 case 'ev-date-add':{if(!view.evDraft)break;const key=b.dataset.key==='endDates'?'endDates':'nextDues';const arr=view.evDraft[key]||[];if(arr.length>=8){toast('Up to 8 dates');break;}view.evDraft[key]=arr.concat(key==='nextDues'?{date:'',time:''}:'');render(true);break;}
 case 'ev-date-del':{if(!view.evDraft)break;const key=b.dataset.key==='endDates'?'endDates':'nextDues';const arr=view.evDraft[key]||[];const i=Number(v);if(key==='endDates'&&arr.length<=1){toast('Keep at least one date');break;}view.evDraft[key]=arr.filter((_,k)=>k!==i);render(true);break;}
 case 'event-done':{
  const ev=state.events.find(x=>x.id===v);if(!ev)break;
  if(ev.type==='vaccine'&&!ev.repeat&&evDues(ev).length){evBooster(ev,b.dataset.due||'');refresh('Booster recorded');break;}
  const at=new Date(),stamp=today()+' '+evPad(at.getHours())+':'+evPad(at.getMinutes());
  if(ev.repeat){const n=evNext(ev);if(!n)break;state.eventLogs.push({id:uid(),eventId:ev.id,pet:ev.pet,dueAt:n.key,doneAt:stamp,status:'done'});if(ev.snoozes&&ev.snoozes[n.key])delete ev.snoozes[n.key];}
  else{if(ev.done)break;ev.done=true;ev.result='done';ev.doneAt=stamp;}
  refresh('Marked as done');break;
 }
 case 'event-skip':{
  const ev=state.events.find(x=>x.id===v);if(!ev)break;
  const at=new Date(),stamp=today()+' '+evPad(at.getHours())+':'+evPad(at.getMinutes());
  if(ev.repeat){const n=evNext(ev);if(!n)break;state.eventLogs.push({id:uid(),eventId:ev.id,pet:ev.pet,dueAt:n.key,doneAt:stamp,status:'skipped'});if(ev.snoozes&&ev.snoozes[n.key])delete ev.snoozes[n.key];}
  else{ev.done=true;ev.result='skipped';ev.doneAt=stamp;}
  refresh('Skipped');break;
 }
 case 'event-snooze':{
  const ev=state.events.find(x=>x.id===v);if(!ev||!ev.repeat)break;
  const n=evNext(ev);if(!n)break;
  const dt=new Date(n.dt.getTime()+86400000),nk=evDateStr(dt)+' '+evPad(dt.getHours())+':'+evPad(dt.getMinutes());
  ev.snoozes=ev.snoozes||{};ev.snoozes[n.key]=nk;refresh('Snoozed 1 day');break;
 }
 case 'ev-booster':{const ev=state.events.find(x=>x.id===v);if(!ev)break;evBooster(ev);refresh('Booster recorded');break;}
 case 'event-delete':{const ev=state.events.find(x=>x.id===v);if(!ev)break;confirm('Delete event?','This removes the event and its check-in history.',()=>{state.events=state.events.filter(x=>x.id!==v);state.eventLogs=(state.eventLogs||[]).filter(l=>l.eventId!==v);refresh('Event deleted');if(current.page==='event-detail')go('events');});break;}
 case 'range':view.range=v;render(true);break;
 case 'hd-tab':view.hdTab=v;render(true);break;
case 'hb-combo':view.hbCombo=(v==='auto'?'':v);render(true);break;
case 'hb-trend-tab':view.hbTrendTab=v;render(true);break;
case 'hb-vital-tab':view.hbVitalTab=v;render(true);break;
case 'hb-sleep-tab':view.hbSleepTab=v;render(true);break;
case 'hb-day':toast('日期切换为演示效果');break;
case 'hb-report-tab':view.hbReportTab=v;render(true);break;
case 'hb-report-all':toast('全部历史报告为演示数据');break;
case 'topic-focus':{if(view.topicPanelOpen)break;view.topicPanelOpen=true;render(true);const i=document.querySelector('.topic-input');if(i)i.focus();break;}
case 'clear-topics':view.topicPanelOpen=false;render(true);break;
case 'remove-topic':publishDraft.tags=String(publishDraft.tags||'').split(/[,\s]+/).filter(x=>x&&x!==v).join(' ');render(true);break;
case 'pick-photo':{const inp=b.closest('form').querySelector('input[type=file]');if(inp){inp.value='';inp.click();}break;}
case 'remove-photo':{const i=Number(b.dataset.index);pendingPhotos.splice(i,1);render(true);break;}
case 'pick-topic':{const f=b.closest('form');const list=f.querySelector('.topic-list');if(list)list.style.display=list.style.display==='block'?'none':'block';break;}
case 'set-topic':{const cur=String(publishDraft.tags||'').split(/[,\s]+/).filter(Boolean);if(!cur.includes(v))cur.push(v);publishDraft.tags=cur.join(' ');render(true);break;}
 case 'feed':if(v==='for-you'||v==='following'){view.feed=v;view.discoverTopic='';}else{view.feed='for-you';view.discoverTopic=v;}render();break;
 case 'cmt-reply':view.replyTo={post:param('id'),index:Number(b.dataset.index),name:b.dataset.name};render(true);{const i=$('#app-content .cmt-input');if(i)i.focus();}break;
 case 'cmt-cancel':view.replyTo=null;render(true);break;
 case 'msg-tab':view.msgTab=v;render(true);break;
 case 'profile-tab':view.profileTab=v;render(true);break;
 case 'avatar-sheet':avatarSheet();break;
 case 'avatar-view':avatarView();break;
 case 'avatar-album':avatarAlbum();break;
 case 'avatar-camera':{const i=$('#av-cam');if(i){i.value='';i.click();}break;}
 case 'avatar-pick':avatarCropStart(avSrc(v));break;
 case 'crop-done':avatarCropDone();break;
 case 'ovl-close':avClose();break;
 case 'device-filter':view.deviceFilter=v;render();break;
 case 'friends-kind':go('friends?kind='+v);break;
 case 'login-mode':view.loginMode=v;render();break;
 case 'demo-login':go('setup-choice');toast('Signed in with the demo account');break;
 case 'lg-step':{if(v==='buttons')view.lgStep='buttons';else{view.lgStep='code';view.lgMode=v;}render();break;}
 case 'lg-agree-toggle':{const cb=$('#lg-agree');if(cb){cb.checked=!cb.checked;view.lgAgreed=cb.checked;const box=$('#lg-agree-box');if(box&&cb.checked)box.classList.remove('lg-warn');}break;}
 case 'lg-oauth':{if(!lgGate())break;go('setup-choice');toast('Signed in with '+v+' (demo)');break;}
 case 'lg-send':{if(!lgGate())break;const f=$('#app-content').querySelector('[data-form="lg-login"]');if(!f)break;const acct=String(f.elements.account.value||'').trim();const ok=view.lgMode==='phone'?/^[\d\s()\-]{10,20}$/.test(acct):/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(acct);f.querySelector('.form-error').textContent=ok?'':(view.lgMode==='phone'?'Enter a valid US mobile number.':'Enter a valid email address.');if(!ok)break;view.lgCooldownUntil=Date.now()+60000;lgStartTick();toast('Demo code sent - 123456');break;}
 case 'verification-code':modal('Verification code','The code is 123456. No SMS or email is sent.');break;
 case 'logout':confirm('Sign out?','You will go to the sign-in page; pets and demo content stay in this browser.',()=>{go('login');toast('Signed out');});break;
 case 'switch-account':go('login');toast('Use the demo sign-in flow to switch accounts');break;
 case 'like':{const p=state.posts.find(p=>p.id===id);if(p){p.liked=!p.liked;refresh();}break;}
 case 'bookmark':{const p=state.posts.find(p=>p.id===id);if(p){p.saved=!p.saved;refresh(p.saved?'Saved to the local demo':'Bookmark removed');}break;}
 case 'follow':state.following=state.following.includes(id)?state.following.filter(x=>x!==id):state.following.concat(id);refresh(state.following.includes(id)?'Followed · feed synced':'Unfollowed');break;
 case 'post-next':view.postImage++;render(true);break;
 case 'post-prev':{const p=state.posts.find(p=>p.id===param('id'));if(p)view.postImage=(view.postImage+postPhotos(p).length-1)%postPhotos(p).length;render(true);break;}
 case 'share':go('share?id='+id);break;
 case 'check-update':view.appUpdateState='latest';render(true);toast("You're on the latest version");break;
 case 'copy-contact':{const v=el.dataset.value||'';if(v&&navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).catch(()=>{});toast('Copied to clipboard');break;}
 case 'share-close':if(history.state&&history.state.mb){history.back();}else{go('post?id='+param('id'));}break;
 case 'share-style':view.shareStyle=v;render(true);break;
 case 'share-sticker':view.shareSticker=v;render(true);break;
 case 'share-social':toast('Opening '+v+' with your card…');break;
 case 'share-save':toast('Card saved to Photos');break;
 case 'ai-suggest':sendAi(b.dataset.text);break;
 case 'ai-attach':{view.aiMenu=!view.aiMenu;view.aiPetMenu=false;render(true);break;}
 case 'ai-pet':{view.aiPetMenu=!view.aiPetMenu;view.aiMenu=false;render(true);break;}
 case 'ai-pet-pick':{view.aiPetMenu=false;selectPet(id);refresh();break;}
 case 'ai-pick-photo':{view.aiMenu=false;render(true);const inp=$('#app-content').querySelector('[data-change="ai-photo"]');if(inp){inp.value='';inp.click();}break;}
 case 'ai-pick-camera':{view.aiMenu=false;render(true);const inp=$('#app-content').querySelector('[data-change="ai-camera"]');if(inp){inp.value='';inp.click();}break;}
 case 'ai-pick-file':{view.aiMenu=false;render(true);const inp=$('#app-content').querySelector('[data-change="ai-file"]');if(inp){inp.value='';inp.click();}break;}
 case 'ai-attach-report':{const g=state.geneticTests.find(x=>x.id===id);if(!g)break;view.aiAttach={kind:'report',id:g.id,kitId:g.kitId,label:'DNA report · '+g.kitId};view.aiMenu=false;render(true);const ta=$('#app-content .chat-compose input[name="message"]');if(ta)ta.focus();break;}
 case 'ai-detach':{if(view.aiAttach&&view.aiAttach.url)URL.revokeObjectURL(view.aiAttach.url);view.aiAttach=null;render(true);break;}
 case 'clear-ai':if(pet())confirm('Clear this pet’s chat?','Clears the local demo conversation for this pet only.',()=>{state.conversations[pet().id]=[];refresh('Conversation cleared');});break;
 case 'delete-pet':confirm('Delete this pet?','This removes the demo pet, its health records and feeding plan, and unlinks demo devices. Use Reset demo to restore the samples.',()=>{state.pets=state.pets.filter(p=>p.id!==id);state.devices.forEach(d=>{if(d.pet===id)d.pet='';});state.records=state.records.filter(r=>r.pet!==id);state.geneticTests=(state.geneticTests||[]).filter(g=>g.pet!==id);state.vaccinations=(state.vaccinations||[]).filter(v=>v.pet!==id);state.feeding=state.feeding.filter(f=>f.pet!==id);delete state.conversations[id];delete state.fences[id];delete state.healthChecks[id];state.selected=state.pets[0]?.id||'';save();go('pets');toast('Pet deleted');});break;
 case 'unbind-device':confirm('Unpair?','Removes the demo device from this browser only; real hardware is not affected.',()=>{state.devices=state.devices.filter(d=>d.id!==id);save();go('devices');toast('Device unpaired');});break;
 case 'listen':case 'talk':case 'sound':{const d=state.devices.find(d=>d.id===view.camera);if(!d?.online){toast('Device is offline — restore the demo online state in device details');break;}if(a!=='sound'){view[a]=!view[a];render(true);}toast(a==='sound'?'Simulated playing a sound to the pet':`${a==='listen'?'Listen':'Talk'}${view[a]?'on':'off'} (button state only, no audio captured)`);break;}
 case 'translation-type':{if(view.recording){toast('Stop the current demo recording first');break;}const old=(view.transDir&&view.transDir[view.translationType])||'human-pet',nv=(v==='Dog'||v==='Cat')?v:(view.translationType==='Dog'?'Cat':'Dog');if(nv===view.translationType)break;view.translationType=nv;view.transDir=view.transDir||{};view.transDir[nv]=old;view.translationDirection=old;view.translationStage='idle';view.translationResult='';render(true);break;}
 case 'trans-flip':{if(view.recording){toast('Stop the current demo recording first');break;}const t=view.translationType==='Cat'?'Cat':'Dog';view.transDir=view.transDir||{};const nd=(view.transDir[t]||'human-pet')==='human-pet'?'pet-human':'human-pet';view.transDir[t]=nd;view.translationDirection=nd;view.swapPulse=t;view.transTypeOpen=false;view.translationStage='idle';view.translationResult='';render(true);setTimeout(()=>{view.swapPulse=null;},420);break;}
 case 'trans-type-toggle':{if(view.recording){toast('Stop the current demo recording first');break;}view.transTypeOpen=!view.transTypeOpen;render(true);if(view.transTypeOpen){const el=$('#app-content [name="transText"]');if(el)el.focus();}break;}
 case 'trans-type-send':{
  if(view.recording){toast('Stop the current demo recording first');break;}
  const el=$('#app-content [name="transText"]'),raw=String(el?el.value:(view.transText||'')).trim();
  if(!raw){toast('Type a message first');if(el)el.focus();break;}
  const text=raw.slice(0,180),cat=view.translationType==='Cat';
  view.transText=text;view.transTypeOpen=false;view.translationStage='analyzing';view.translationResult='';render(true);
  clearTimeout(operationTimer);
  operationTimer=setTimeout(()=>{view.translationStage='generating';render(true);operationTimer=setTimeout(()=>{
   view.translationStage='done';
   view.translationResult=cat?`Meow... I heard you: “${text}”. A warm lap and a slow blink sound just right.`:`Woof! I heard you: “${text}”. Let’s play together!`;
   state.translations.unshift({type:view.translationType,direction:`Human → ${view.translationType}`,text:view.translationResult,time:now()});
   refresh('Translation ready');
  },900);},800);
  break;
 }
 case 'record':{
  if(!$('#modal-layer').hidden)break;
  if(view.translationStage==='analyzing'||view.translationStage==='generating')break;
  if(view.recording){
   transStopLive();view.recording=false;view.translationStage='analyzing';render(true);
   clearTimeout(operationTimer);
   operationTimer=setTimeout(()=>{
    view.translationStage='generating';render(true);
    operationTimer=setTimeout(()=>{
     const cat=view.translationType==='Cat',dir=view.translationDirection==='pet-human';
     view.translationStage='done';
     view.translationResult=dir?(cat?'I would like a warm quiet spot to curl up, and I want to stay close to you.':'I want to go for a walk! Let’s play together today.'):'Your tone came through gentle and reassuring, so your pet reads it as calm, safe and playful.';
     state.translations.unshift({type:view.translationType,direction:dir?`${view.translationType} → Human`:`Human → ${view.translationType}`,text:view.translationResult,time:now()});
     refresh('Translation ready');
    },1150);
   },950);
   break;
  }
  if(!view.translationPerm){showTransPerm();break;}
  transBegin();
  break;
 }
 case 'translation-delete':{const i=Number(v);if(Number.isInteger(i)&&state.translations[i]){state.translations.splice(i,1);refresh('Translation deleted');}break;}
 case 'translation-report':go('report');break;
 case 'trans-save-sound':transSaveSound(Number(v));break;
 case 'trans-sound-save':{
  const i=Number(b.dataset.i),t=state.translations[i];if(!t)break;
  const nm=String(($('#trans-sound-name')||{}).value||'').trim().slice(0,40);
  if(!nm){toast('Give this sound a title');break;}
  const sid=uid();
  (state.savedSounds||(state.savedSounds=[])).unshift({id:sid,name:nm,text:t.text,direction:t.direction,at:now()});
  t.soundId=sid;
  save();closeModal();render(true);toast('Saved · '+nm);break;
 }
 case 'trans-demo':{view.translationStage=v==='nosound'?'nosound':v==='error'?'error':'idle';view.recording=false;view.translationResult='';go('translation');render(true);break;}
 case 'translation-play':modal('Playback','Simulated pet voice plays here. This demo does not generate or play real audio.');break;
 case 'translation-clear':confirm('Clear translation history?','This removes the demo translations stored in this browser.',()=>{state.translations=[];refresh('History cleared');});break;
 case 'health-check':{if(!pet())break;clearInterval(operationTimer);const id=pet().id;view.healthProgress=10;render(true);operationTimer=setInterval(()=>{view.healthProgress=Math.min(100,view.healthProgress+15);if(view.healthProgress===100){clearInterval(operationTimer);state.healthChecks[id]=now();save();}render(true);if(view.healthProgress===100)toast('Demo health check complete · using sample data');},400);break;}
 case 'trail-play':{clearInterval(operationTimer);const path=$('#trail-path'),point=$('#trail-point'),len=path.getTotalLength();let progress=0;operationTimer=setInterval(()=>{progress+=.02;const p=path.getPointAtLength(Math.min(1,progress)*len);point.setAttribute('cx',p.x);point.setAttribute('cy',p.y);if(progress>=1){clearInterval(operationTimer);toast('Demo trail playback finished');}},50);break;}
 case 'download-report':downloadReport();break;
 case 'tp-delete':{
  confirm('Delete this training plan?','The schedule will be removed. Past reports stay in Training records.',()=>{state.trainingPlans=(state.trainingPlans||[]).filter(x=>x.id!==id);save();render(true);toast('Training plan deleted');});
  break;}
 case 'tp-pause':{
  const pl=(state.trainingPlans||[]).find(x=>x.id===id);
  if(pl){pl.paused=!pl.paused;save();render(true);toast(pl.paused?'Training plan paused':'Training plan resumed');}
  break;}
 case 'tp-copy':{
  const src=(state.trainingPlans||[]).find(x=>x.id===id);
  if(src){
   const span=(()=>{const a=new Date(String(src.start)+'T00:00:00'),b=new Date(String(src.end)+'T00:00:00');const n=Math.round((b-a)/864e5);return n>0?n:30;})();
   const copy=JSON.parse(JSON.stringify(src));
   copy.id=uid();
   copy.name=((src.name||'Training plan')+' copy').slice(0,24);
   copy.start=feDayISO(0);copy.end=feDayISO(span);
   copy.doneCount=0;
   delete copy.paused;
   state.trainingPlans=(state.trainingPlans||[]).concat([copy]);
   save();render(true);toast('Training plan copied');
  }
  break;}
 case 'th-filter':{view.thPet=id||'';render(true);break;}
 case 'training-share':toast('Training report link copied');break;
 case 'training-save':toast('Training report saved');break;
  case 'gf-report-reon':{modalOnClose=null;const g=gfById(id);if(g){g.enabled=true;g.sync='syncing';g.updatedAt=gfStamp();save();closeModal();gfSyncLater(g.id);render(true);toast('Fence alerts on');}break;}
 case 'fence-off':{
  const g=fzMainFence();if(!g){toast('No fence is on');break;}
  const nm=pet()?pet().name:'your pet';
  confirm('Turn off this fence?',`“${g.name}” stops watching ${nm} until you turn it back on.`,()=>{
   g.enabled=false;g.sync='draft';g.updatedAt=gfStamp();save();render(true);
   toast('Fence alerts off');
   gfUsageReport(g,()=>go('fences'));
  });
  break;}
 case 'fence-entry':fenceEntryPrompt();break;
 case 'fz-pick':{
  const pid=b.dataset.pet,fid=b.dataset.id;
  view.fzPick=view.fzPick||{};
  if(view.fzPick[pid]===fid)delete view.fzPick[pid];else view.fzPick[pid]=fid;
  fenceEntryPrompt();
  break;
 }
 case 'fz-go':{
  const picks=view.fzPick||{},pids=Object.keys(picks);
  pids.forEach(pid=>{
   const g=gfById(picks[pid]);if(!g)return;
   gfFor(pid).forEach(o=>{if(o.enabled&&o.id!==g.id){o.enabled=false;o.sync='draft';o.updatedAt=gfStamp();}});
   g.enabled=true;g.sync='syncing';g.updatedAt=gfStamp();
   // 置顶：控制台主围栏取该宠物列表第一张，置顶后立即成为正在使用的围栏
   const all=state.geofences,idx=all.findIndex(x=>x.id===g.id);
   if(idx>0){const [it]=all.splice(idx,1);const first=all.findIndex(x=>x.pet===g.pet);all.splice(first<0?0:first,0,it);}
   gfSyncLater(g.id,1200);
  });
  if(pids.length){const cur=(pet()||{}).id,target=pids.includes(cur)?cur:pids[0];if(target&&target!==cur)selectPet(target);}
  view.fzPick={};save();closeModal();toast('Fence alerts on');go('fence');
  break;
 }
 case 'fz-view':{view.fzPick={};closeModal();go('fences');break;}
 case 'delete-record':deleteBy('records',id,'Delete this local health record.');break;
 case 'end-consult':confirm('End this demo consultation?','The conversation is saved; you cannot send more messages afterwards.',()=>{const c=state.consultations.find(c=>c.id===param('id'));if(c){c.ended=true;refresh('Consultation ended, record saved');}});break;
 case 'read-notification':state.messagesRead=true;save();{const d=state.devices.find(d=>d.type==='camera');go(d?'device-detail?id='+d.id:'devices');}break;
 case 'friend-request':if(state.friends.includes(id)){toast('Already a demo friend');break;}if(state.sentRequests.includes(id)){toast('Demo request sent, please do not resubmit');break;}state.sentRequests.push(id);refresh('Local demo request sent');break;
 case 'accept-friend':case 'ignore-friend':{const r=state.requests.find(r=>r.author===id);if(r){r.status=a==='accept-friend'?'accepted':'ignored';if(a==='accept-friend'&&!state.friends.includes(id))state.friends.push(id);refresh(a==='accept-friend'?'Added as a demo friend':'Request ignored');}break;}
 case 'firmware-check':{const d=state.devices.find(d=>d.id===id);if(!d?.online){toast('Device is offline — restore the demo online state first');break;}view.firmwareStage='available';render(true);toast('New version found:  1.3.0');break;}
 case 'firmware-start':{const d=state.devices.find(d=>d.id===id);if(!d?.online){toast('Device is offline — restore the demo online state first');break;}view.firmwareStage='updating';view.firmwareProgress=0;clearInterval(operationTimer);operationTimer=setInterval(()=>{view.firmwareProgress+=10;if(view.firmwareProgress>=100){clearInterval(operationTimer);view.firmwareStage='done';state.firmware[id]='1.3.0';save();}render(true);if(view.firmwareStage==='done')toast('Firmware update complete');},300);render(true);break;}
 case 'delete-feeding':deleteBy('feeding',id,'Delete this local feeding plan.');break;
 case 'food-detail':{const f=state.foods.find(f=>f.id===id);if(f)modal(f.name,`Brand: ${f.brand}\nType: ${f.type}\nFoods can be picked in a feeding plan; no real product or order is involved.`);break;}
 case 'delete-food':confirm('Delete this food?','Feeding plans stay; the food selection is cleared.',()=>{state.foods=state.foods.filter(f=>f.id!==id);state.feeding.forEach(f=>{if(f.food===id)f.food='';});refresh('Food deleted');});break;
 case 'add-preset-food':{const [name,brand,type]=presetFoods[Number(b.dataset.index)];if(state.foods.some(f=>f.name===name)){toast('Already in my foods');break;}state.foods.push({id:uid(),name,brand,type});refresh('Added to my foods');break;}
 /* Genetic Test & Vaccination */
 case 'gt-scan':view.gtKit='MB-DNA-'+String(Date.now()).slice(-6);view.gtStep='info';render(true);break;
 case 'gt-back':view.gtStep='scan';render(true);break;
 case 'gt-track':{const g=state.geneticTests.find(x=>x.id===id);if(!g)break;
   modal('Tracking number','','Save',()=>{
    const car=document.querySelector('#gt-carrier'),inp=document.querySelector('#gt-track-input');
    const carrier=String(car?.value||'').trim(),val=String(inp?.value||'').trim();
    if(!val){toast('Enter a tracking number');return;}
    g.carrier=carrier;g.tracking=val;save();render(true);toast('Tracking details saved');
   },`<label class="field dev-field">Shipping company<input id="gt-carrier" value="${esc(g.carrier||'')}" maxlength="60" placeholder="e.g. FedEx, UPS, USPS"></label><label class="field dev-field">Tracking number<input id="gt-track-input" value="${esc(g.tracking||'')}" maxlength="60" placeholder="e.g. 9400 1102 3344 5566"></label>`);
   const pel=document.querySelector('#modal-layer .modal');if(pel)pel.classList.add('gt-track-modal');
   break;}
 case 'gt-advance':{const g=state.geneticTests.find(x=>x.id===id);if(!g)break;
   if(g.status==='submitted'){g.status='shipping';g.shippingAt=today();save();render(true);toast('Sample is in transit · add the tracking number');}
   else if(g.status==='shipping'){g.status='testing';g.testingAt=today();save();render(true);toast('Sample is now being tested · status read-only');}
   else if(g.status==='testing'){g.status='ready';g.reportAt=today();save();render(true);toast('Genetic test report is ready');}
   break;}
 case 'gt-toggle-track':{view.gtExpanded=view.gtExpanded||{};const cur=(view.gtExpanded[id]!==false);view.gtExpanded[id]=!cur;render(true);break;}
 case 'vac-delete':deleteBy('vaccinations',id,'Delete this local vaccination record.');break;
 }
});
document.addEventListener('change',async e=>{
 const el=e.target,a=el.dataset.change;if(!a)return;
 switch(a){
 case 'pet-photo':{const i=Number(el.dataset.index),file=el.files&&el.files[0];if(!file)break;if(!/^image\//.test(file.type)){toast('Please choose an image file');break;}if(petPhotoSlots[i])URL.revokeObjectURL(petPhotoSlots[i]);petPhotoSlots[i]=URL.createObjectURL(file);const label=el.closest('.pe-slot');if(label){const c=label.querySelector('.pe-cam-ic');if(c)c.remove();let im=label.querySelector('.pe-slot-img');if(!im){im=document.createElement('img');im.className='pe-slot-img';label.appendChild(im);}im.src=petPhotoSlots[i];}toast('Photo '+PET_ANGLES[i][1]+' added');break;}
 case 'bind-photo':{const i=Number(el.dataset.index),file=el.files&&el.files[0];if(!file)break;if(!/^image\//.test(file.type)){toast('Please choose an image file');break;}if(petPhotoSlots[i])URL.revokeObjectURL(petPhotoSlots[i]);petPhotoSlots[i]=URL.createObjectURL(file);const label=el.closest('.pe-slot');if(label){const c=label.querySelector('.pe-cam-ic');if(c)c.remove();let im=label.querySelector('.pe-slot-img');if(!im){im=document.createElement('img');im.className='pe-slot-img';label.appendChild(im);}im.src=petPhotoSlots[i];}toast('Photo '+PET_ANGLES[i][1]+' added');break;}
 case 'bind-type':{syncBindDraft();const w=bindWiz();w.draft.type=el.value==='Cat'?'Cat':'Dog';w.error='';render(true);break;}
 case 'bind-photos-add':{const files=[].slice.call(el.files||[]);if(!files.length)break;let added=0,full=false;for(let k=0;k<files.length;k++){const f=files[k];if(Object.keys(petPhotoSlots).length>=12){full=true;break;}if(!/^image\//.test(f.type))continue;let idx=0;while(petPhotoSlots[idx])idx++;petPhotoSlots[idx]=URL.createObjectURL(f);added++;}if(added){render(true);toast(added+(added>1?' photos':' photo')+' added');}else if(full){toast('Up to 12 photos');}break;}
 case 'select-pet':selectPet(el.value);refresh();break;
 case 'gf-toggle':{
  const g=gfById(el.dataset.id);if(!g)break;
  const wasInUse=!!g.enabled&&g.sync==='active';
  const on=!!el.checked;
  let off=null;
  if(on){
   // 同一宠物同一时刻只允许 1 个围栏启用，其余自动关闭
   gfFor(g.pet).forEach(o=>{
    if(o.id===g.id||!o.enabled)return;
    o.enabled=false;o.sync='draft';o.updatedAt=gfStamp();off=o;
   });
  }
  g.enabled=on;g.sync=on?'syncing':'draft';g.updatedAt=gfStamp();save();
  toast(on?(off?`“${off.name}” turned off · one fence per pet`:'Fence alerts on'):'Fence alerts off');
  gfSyncLater(g.id);
  render(true);
  if(wasInUse&&!g.enabled)gfUsageReport(g);
  break;
 }
 case 'avatar-file':{const file=el.files&&el.files[0];if(!file)break;if(!/^image\//.test(file.type)){toast('Please choose an image file');break;}const fr=new FileReader();fr.onload=()=>avatarCropStart(String(fr.result||''));fr.onerror=()=>toast('This photo could not be read');fr.readAsDataURL(file);break;}
 case 'ai-photo':{
  const file=el.files&&el.files[0];if(!file)break;
  if(!/^image\//.test(file.type)){toast('Please choose an image file');break;}
  if(view.aiAttach&&view.aiAttach.url)URL.revokeObjectURL(view.aiAttach.url);
  view.aiAttach={kind:'photo',url:URL.createObjectURL(file),label:file.name||'Photo'};
  render(true);toast('Photo attached — add a question, then send');break;
 }
 case 'ai-camera':{
  const file=el.files&&el.files[0];if(!file)break;
  if(!/^image\//.test(file.type)){toast('Please take a photo first');break;}
  if(view.aiAttach&&view.aiAttach.url)URL.revokeObjectURL(view.aiAttach.url);
  view.aiAttach={kind:'photo',from:'camera',url:URL.createObjectURL(file),label:file.name||'Camera photo'};
  render(true);toast('Photo attached — add a question, then send');break;
 }
 case 'ai-file':{
  const file=el.files&&el.files[0];if(!file)break;
  if(!/\.(pdf|docx?|txt|md|csv|rtf)$/i.test(file.name)){toast('Please choose a PDF, DOC, DOCX or TXT file');break;}
  if(view.aiAttach&&view.aiAttach.url)URL.revokeObjectURL(view.aiAttach.url);
  view.aiAttach={kind:'file',name:file.name,size:file.size,label:file.name};
  render(true);toast('File attached — add a question, then send');break;
 }
 case 'gt-pet':view.gtPet=el.value||'';render(true);break;
 case 'consult-pet':break;
case 'pet-wiz-device':{
 const w=wiz();w.deviceId=el.value||'';w.reassign=false;w.shockModule=false;render(true);
 const dev=state.devices.find(x=>x.id===w.deviceId);
 w.scanType=dev?dev.type:'harness';
 if(dev&&dev.pet&&dev.pet!==w.editId){
  confirm('Change device owner?',dev.name+' is already linked to '+petName(dev.pet)+'. Change the owner to this pet?',()=>{const ww=wiz();ww.reassign=true;render(true);toast('Owner will be changed on save');});
 }
 break;
}
 case 'tp-repeat':{
  view.tpRepeat=el.value||'weekly';
  const f=el.closest('form');if(!f)break;
  f.querySelectorAll('.tp-rep').forEach(b=>{b.hidden=b.dataset.rep!==view.tpRepeat;});
  if(view.tpRepeat==='custom')tpCustomRender(f);
  break;
 }
 case 'tp-range-date':{
  const f=el.closest('form');if(!f)break;
  const sd=(f.querySelector('[name="start"]')||{}).value||'',ed=(f.querySelector('[name="end"]')||{}).value||'';
  if(sd&&ed&&ed<sd){toast('End date must be after the start date.');break;}
  view.tpCustomDates=(view.tpCustomDates||[]).filter(d=>(!sd||d>=sd)&&(!ed||d<=ed));
  tpCustomRender(f);
  break;
 }
 case 'health-date':view.date=el.value||today();render(true);break;
 case 'trajectory-date':view.date=el.value||today();render(true);break;
 case 'device-online':{const d=state.devices.find(d=>d.id===el.dataset.id);if(d)d.online=el.checked;refresh(el.checked?'Device set to Online (demo)':'Device set to Offline (demo)');break;}
 case 'device-pet':{const d=state.devices.find(d=>d.id===el.dataset.id);if(d)d.pet=el.value;refresh('Linked pet updated');break;}
 case 'camera':view.camera=el.value;view.listen=false;view.talk=false;go('monitor?camera='+el.value);break;
 case 'overlay':view.overlay=el.checked;render(true);break;
  case 'lg-agree':view.lgAgreed=el.checked;if(el.checked){const box=$('#lg-agree-box');if(box)box.classList.remove('lg-warn');}break;
 case 'notifications':state.notifications=el.checked;save();toast(el.checked?'Notifications on':'Notifications off');if(current.page==='notifications')render(true);break;
 case 'notif-item':{const g=el.dataset.group,k=el.dataset.key;if(state.notif[g]){state.notif[g][k]=el.checked;save();toast('Notification preference saved');}break;}
 case 'language':state.language=el.value;save();toast('Language preference saved');break;
 case 'fb-reply':{const m=$('.fb-mail');if(m){m.disabled=!el.checked;m.style.opacity=el.checked?'1':'.45';}break;}
 case 'firmware-device':view.firmwareStage='ready';view.firmwareProgress=0;go('firmware?id='+el.value);break;
 case 'feeding-enabled':{const f=state.feeding.find(f=>f.id===el.dataset.id);if(f)f.enabled=el.checked;save();toast(el.checked?'Plan enabled (demo)':'Plan disabled (demo)');break;}
 case 'upload':{
  const f=el.closest('form');publishDraft={body:f.elements.body.value,tags:(publishDraft.tags||'')}; const files=[...el.files].slice(0,9),generation=++uploadGeneration;
  if(files.some(f=>!/^image\/(png|jpeg|webp|gif)$/.test(f.type)||f.size>8*1024*1024)){toast('Choose PNG, JPG, WebP or GIF, up to 8 MB each');el.value='';break;}
  const urls=files.map(file=>URL.createObjectURL(file));uploadReading=true;const submit=f.querySelector('[type=submit]');if(submit)submit.disabled=true;
  try {await Promise.all(urls.map(src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=resolve;i.onerror=reject;i.src=src;})));if(generation!==uploadGeneration){urls.forEach(u=>URL.revokeObjectURL(u));break;}pendingPhotos.forEach(u=>URL.revokeObjectURL(u));pendingPhotos=urls;const preview=$('#upload-preview');if(preview)preview.innerHTML=pendingPhotos.map(u=>img(u,'','Photo to publish')).join('');toast('Photos loaded for this session only');}catch(err){urls.forEach(u=>URL.revokeObjectURL(u));toast('Cannot read the image, please try another file');}finally{if(generation===uploadGeneration)uploadReading=false;if(submit)submit.disabled=false;}break;
 }
 }
});
document.addEventListener('input',e=>{const el=e.target;
 if(el.name==='healthOther'){const w=wiz();w.draft.healthOther=el.value;const card=$('.pw-ai');if(card){const adv=shockAdvice();card.className='pw-ai'+(adv.risk?' risk':'');const ic=card.querySelector('.pw-ai-ic');if(ic)ic.innerHTML=icon(adv.risk?'alert':'check');const t=card.querySelector('.pw-ai-title');if(t)t.textContent=adv.title;const s=card.querySelector('small');if(s)s.textContent=adv.text;}return;}
 if(el.dataset.input==='fe-place-search'){const q=String(el.value||'').trim().toLowerCase(),lst=$('#fe-place-list');if(lst){const ms=FE_PLACES.filter(x=>!q||x.name.toLowerCase().includes(q));lst.innerHTML=ms.length?ms.map(x=>`<button data-action="fe-place" data-value="${esc(x.id)}">${icon('pin')}<span>${esc(x.name)}</span></button>`).join(''):'<small>No place found</small>';lst.hidden=false;}return;}
 if(el.dataset.input==='fe-warn'){const d=gfDraft();if(d){d.warn=gfWarn(d.warn);d.levels=gfLevels(d.levels,d.warn);d.warn.on=!!el.checked;view.fePlanMode='choose';render(true);}return;}
 if(el.dataset.input==='fe-plan-select'){const d=gfDraft(),pr=(state.warningPresets||[]).find(x=>x.id===el.value);if(!d||!pr)return;d.warn=gfWarn(pr.warn);d.levels=gfLevels(pr.levels,pr.warn);d.warn.on=true;view.fePlanMode='existing';save();render(true);toast('Plan applied · '+pr.name);return;}
 if(el.dataset.input==='fe-auto'){view.feAutoMatch=!!el.checked;toast(view.feAutoMatch?'Auto-suggest on':'Auto-suggest off');return;}
 if(el.dataset.input==='fe-lvl-name'){const d=gfDraft(),i=Number(el.dataset.lv);if(d&&d.levels&&d.levels[i])d.levels[i].name=String(el.value||'').slice(0,24)||GF_LEVEL_DEF[i].name;return;}
 if(el.dataset.input==='fe-lvl-enabled'){const d=gfDraft(),i=Number(el.dataset.lv);if(d&&d.levels&&d.levels[i]&&i>=2)d.levels[i].enabled=!!el.checked;render(true);return;}
 if(el.dataset.input==='fe-lvl-dist'){const d=gfDraft(),i=Number(el.dataset.lv);if(d&&d.levels&&d.levels[i])d.levels[i].dist=Math.max(3,Math.min(2000,Number(el.value)||3));return;}
 if(el.dataset.input==='fe-lvl-every'){const d=gfDraft(),i=Number(el.dataset.lv);if(d&&d.levels&&d.levels[i])d.levels[i].every=Math.max(1,Math.min(60,Number(el.value)||5));return;}
 if(el.dataset.input==='fe-shock-level'){const d=gfDraft(),i=Number(el.dataset.lv);if(d&&d.levels&&d.levels[i]){const sh=d.levels[i].params.shock;sh.level=Math.max(1,Math.min(3,Number(el.value)||1));if(sh.level===3)sh.duration=Math.min(sh.duration,1000);}render(true);return;}
 {const fi=el.dataset.input||'';
  if(fi.indexOf('fe-vib-')===0||fi.indexOf('fe-shock-')===0){
   const d=gfDraft(),i=Number(el.dataset.lv),isVib=fi.indexOf('fe-vib-')===0;
   if(d&&d.levels&&d.levels[i]){const pv=d.levels[i].params&&d.levels[i].params[isVib?'vibrate':'shock'],field=fi.slice(isVib?7:8);
    if(pv&&Object.prototype.hasOwnProperty.call(pv,field)){const min=field==='dist'?5:field==='every'?1:field==='repeat'?1:100,max=field==='dist'?200:field==='every'?60:field==='repeat'?5:(pv.level===3?1000:3000);pv[field]=Math.max(min,Math.min(max,Number(el.value)||min));}}
   return;}}
 if(el.dataset.input==='fe-lvl-act'){const d=gfDraft(),i=Number(el.dataset.lv),k=el.dataset.act;if(d&&d.levels&&d.levels[i]){const a=d.levels[i].actions,at=a.indexOf(k);if(el.checked&&at<0)a.push(k);else if(!el.checked&&at>=0)a.splice(at,1);if(k==='shock'&&el.checked&&!state.shockEnabled){el.checked=false;toast('Set up Shock on the live view first');}}render(true);return;}
 if(el.dataset.input==='fe-warn-chk'){const d=gfDraft();if(d){d.warn=gfWarn(d.warn);d.warn[el.dataset.act].on=!!el.checked;render(true);}return;}
 if(el.dataset.input==='fe-warn-dist'){const d=gfDraft();if(d){d.warn=gfWarn(d.warn);d.warn[el.dataset.act].dist=Math.max(5,Math.min(200,Number(el.value)||10));}}
 if(el.dataset.input==='fe-warn-every'){const d=gfDraft();if(d){d.warn=gfWarn(d.warn);d.warn[el.dataset.act].every=Math.max(1,Math.min(60,Number(el.value)||5));}}
 if(el.dataset.input==='fence-master'){const g=fzMainFence();if(!g){el.checked=false;return;}if(el.checked&&gfFor(g.pet).filter(x=>x.enabled&&x.id!==g.id).length>=GF_MAX){el.checked=false;toast(`All ${GF_MAX} device slots are in use. Turn one off first.`);return;}g.enabled=el.checked;g.sync=el.checked?'syncing':'draft';g.updatedAt=gfStamp();save();render(true);if(el.checked)gfSyncLater(g.id,1200);else toast('Fence alerts off for '+g.name);}
 if(el.dataset.input==='fz-away-demo'){view.fenceAwayDemo=!!el.checked;const st=fzAwayState();Object.keys(st).forEach(k=>{if(el.checked){st[k].since=0;st[k].held=0;st[k].reminds=0;st[k].done=false;st[k].pending=false;}else{st[k].since=0;st[k].held=0;st[k].pending=false;}});if(!el.checked&&!$('#modal-layer').hidden)closeModal();render(true);toast(el.checked?'Away mode demo on · owner taking pet out':'Away mode demo off');return;}
 if(el.dataset.input==='fz-shock-ms'){view.fenceShockMs=Number(el.value)||400;const s=$('#fz-ms');if(s)s.textContent=view.fenceShockMs;}
 if(el.dataset.input==='gf-toggle'){const g=gfById(el.dataset.id);if(g){if(el.checked&&gfFor(g.pet).filter(x=>x.enabled&&x.id!==g.id).length>=GF_MAX){el.checked=false;toast(`All ${GF_MAX} device slots are in use. Turn one off first.`);return;}g.enabled=el.checked;g.sync=el.checked?'syncing':'draft';g.updatedAt=gfStamp();save();render(true);if(el.checked)gfSyncLater(g.id,1200);}}if(el.closest('[data-form="publish"]')){const f=el.closest('form');publishDraft={body:f.elements.body.value,tags:(publishDraft.tags||'')};const c=$('#pub-count');if(c)c.textContent=f.elements.body.value.length;}});
document.addEventListener('change',e=>{const el=e.target,key=el.dataset.voiceFile;if(!key||!el.files||!el.files[0])return;const f=el.files[0];if(!/^audio\//.test(f.type)){toast('Please choose an audio file');return;}const d=gfDraft(),t=gfVoiceTarget(d,key);if(!t)return;const name=f.name.slice(0,40);(view.feVoiceUrls||(view.feVoiceUrls={}))[key+':'+name]=URL.createObjectURL(f);t.voice={kind:'file',name};render(true);toast('Voice file attached · '+name);});
document.addEventListener('wheel',e=>{
 const map=e.target.closest&&e.target.closest('#fz-map, #fe-map');if(!map)return;
 const edit=map.id==='fe-map';
 if(edit?!['fence-edit','training-plan'].includes(current.page):current.page!=='fence')return;
 if(e.cancelable)e.preventDefault();
 const r=map.getBoundingClientRect();
 const ox=Math.round(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)));
 const oy=Math.round(Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100)));
 if(edit){
  const k=Math.max(1,Math.min(2.8,(view.feZoom??1)+(e.deltaY>0?-0.15:0.15)));
  view.feZoom=Math.round(k*100)/100;view.feOx=ox;view.feOy=oy;
  gfZoomApply();
  if(gfDrag){const cv=$('#fe-canvas');if(cv)gfDrag.rect=cv.getBoundingClientRect();}
  if(gfMove){const cv=$('#fe-canvas');if(cv)gfMove.rect=cv.getBoundingClientRect();}
  return;
 }
 const w=$('#fz-world');if(!w)return;
 const k=Math.max(1,Math.min(2.8,(view.fzZoom||1)+(e.deltaY>0?-0.15:0.15)));
 view.fzZoom=Math.round(k*100)/100;
 view.fzOx=ox;view.fzOy=oy;
 w.style.transformOrigin=view.fzOx+'% '+view.fzOy+'%';
 w.style.setProperty('--z',view.fzZoom);
 w.style.transform='scale('+view.fzZoom+')';
},{passive:false});
document.addEventListener('keydown',e=>{
 if(!$('#modal-layer').hidden){if(e.key==='Escape'){closeModal();e.preventDefault();}if(e.key==='Tab'){const els=[...$('#modal-layer').querySelectorAll('button,a,input')];const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}return;}
});
let gfDrag=null;
const gf1=v=>Number(v.toFixed(1));
document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('[data-gf-handle]');if(!h)return;const cv=$('#fe-canvas'),d=gfDraft();if(!cv||!d)return;gfDrag={i:Number(h.dataset.gfHandle),r:Number(h.dataset.gfRect||view.feRectSel||0),rect:cv.getBoundingClientRect(),pts:(d.rects[Number(h.dataset.gfRect||view.feRectSel||0)]||[]).map(q=>({x:q.x,y:q.y}))};try{h.setPointerCapture(e.pointerId);}catch(err){}if(e.cancelable)e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!gfDrag)return;const d=gfDraft();if(!d||!d.rects[gfDrag.r])return;const r=gfDrag.rect;if(!r.width||!r.height)return;const x=gf1(Math.max(2,Math.min(98,(e.clientX-r.left)/r.width*100))),y=gf1(Math.max(2,Math.min(98,(e.clientY-r.top)/r.height*100))),b=gfRectBounds(gfDrag.pts),i=gfDrag.i;let x1=(i===0||i===3)?x:b.x1,x2=(i===1||i===2)?x:b.x2,y1=(i===0||i===1)?y:b.y1,y2=(i===2||i===3)?y:b.y2;if(x1>x2){const t=x1;x1=x2;x2=t;}if(y1>y2){const t=y1;y1=y2;y2=t;}d.rects[gfDrag.r]=gfRectPts({x1,y1,x2,y2});gfSyncDraft(d);gfPaint();if(e.cancelable)e.preventDefault();});
let gfMove=null;
document.addEventListener('pointerdown',e=>{if(!['fence-edit','training-plan'].includes(current.page))return;if(e.target.closest&&e.target.closest('[data-gf-handle]'))return;const cv=e.target.closest&&e.target.closest('#fe-canvas'),d=gfDraft();if(!cv||!d)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100,rs=gfRects(d);let pick=-1;
 for(let i=rs.length-1;i>=0;i--){const b=gfRectBounds(rs[i]);if(x>=b.x1&&x<=b.x2&&y>=b.y1&&y<=b.y2){pick=i;break;}}
 if(pick<0){const badge=e.target.closest&&e.target.closest('[data-fe-no]');pick=badge?Number(badge.dataset.feNo):(Number(view.feRectSel)||0);}
 view.feRectSel=Math.max(0,Math.min(rs.length-1,pick));gfPaint();
 gfMove={rect:r,x:e.clientX,y:e.clientY,pts:rs[view.feRectSel].map(q=>({x:q.x,y:q.y})),i:view.feRectSel};
 cv.classList.add('moving');try{cv.setPointerCapture(e.pointerId);}catch(err){}if(e.cancelable)e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!gfMove)return;const d=gfDraft(),r=gfMove.rect;if(!d||!d.rects[gfMove.i]||!r.width)return;const dx=(e.clientX-gfMove.x)/r.width*100,dy=(e.clientY-gfMove.y)/r.height*100,xs=gfMove.pts.map(q=>q.x+dx),ys=gfMove.pts.map(q=>q.y+dy);let x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);const sx=x1<2?2-x1:x2>98?98-x2:0,sy=y1<2?2-y1:y2>98?98-y2:0;x1=gf1(Math.max(2,x1+sx));x2=gf1(Math.min(98,x2+sx));y1=gf1(Math.max(2,y1+sy));y2=gf1(Math.min(98,y2+sy));d.rects[gfMove.i]=gfRectPts({x1,y1,x2,y2});gfSyncDraft(d);gfPaint();if(e.cancelable)e.preventDefault();});
const gfDragEnd=()=>{gfDrag=null;gfMove=null;const cv=$('#fe-canvas');if(cv)cv.classList.remove('moving');};
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('[data-talk-hold]');if(!t)return;fzTalkAt=Date.now();t.classList.add('on');const s=$('#fz-talk-state');if(s)s.textContent='Recording… release to send';try{t.setPointerCapture(e.pointerId);}catch(err){}if(e.cancelable)e.preventDefault();});
document.addEventListener('pointerup',e=>{if(!fzTalkAt)return;const sec=Math.min(10,Math.max(0.4,(Date.now()-fzTalkAt)/1000));fzTalkAt=0;const t=document.querySelector('[data-talk-hold]');if(t)t.classList.remove('on');const s=$('#fz-talk-state');if(s)s.textContent=`Sent · ${sec.toFixed(1)} s · device is playing`;setTimeout(()=>{if(t)closeModal();toast('Voice message sent to the device');},900);});
document.addEventListener('pointerup',gfDragEnd);
document.addEventListener('pointercancel',gfDragEnd);
document.addEventListener('submit',e=>{
 const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const d=new FormData(f),s=k=>String(d.get(k)||'').trim(),error=t=>{f.querySelector('.form-error').textContent=t;},kind=f.dataset.form;
 if(!f.reportValidity())return;
 switch(kind){
 case 'lg-login':{
   if(!lgGate())break;
   const acct=s('account'),code=s('code');
   const ok=view.lgMode==='phone'?/^[\d\s()\-]{10,20}$/.test(acct):/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(acct);
   if(!ok){error(view.lgMode==='phone'?'Enter a valid US mobile number.':'Enter a valid email address.');return;}
   if(!/^\d{6}$/.test(code)){error('Enter the 6-digit verification code.');return;}
   if(code!=='123456'){error('Demo verification code is 123456.');return;}
  f.reset();go('setup-choice');toast('Signed in (demo)');break;
 }
 case 'login':case 'register':case 'forgot':{
  if(view.loginMode==='phone'&&!/^\+?[\d\s-]{6,20}$/.test(s('account'))){error('Enter a valid phone number, e.g. +1 415 555 0132.');return;}
  if(view.loginMode==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s('account'))){error('Enter a valid email address.');return;}
  if(s('password').length<6){error('Password must be at least 6 characters.');return;}
  if(kind==='register'&&s('password')!==s('confirm')){error('The passwords do not match.');return;}
  if(kind==='forgot'&&s('code')!=='123456'){error('The verification code is 123456.');return;}
  f.reset();go(kind==='forgot'?'login':'setup-choice');toast(kind==='forgot'?'Demo reset complete; no real password changed':kind==='register'?'Demo sign-up complete':'Signed in with the demo account');break;
 }
 case 'pet':{
  if(!s('name')){error('Enter a pet name.');return;}
  if(!Number.isFinite(Number(s('weight')))||Number(s('weight'))<=0){error('Enter a valid weight.');return;}
  if(!param('id')&&Object.keys(petPhotoSlots).length<8){error('Please upload all 8 pet photos.');return;}
  let p=state.pets.find(p=>p.id===param('id'));
  if(!p){p={id:uid(),photo:'home_pet_coco.jpg',scene:'real_coco_sleep.jpg',status:'Resting now'};state.pets.push(p);}
  Object.assign(p,{name:s('name'),type:s('type')||'Dog',breed:s('breed')||'Mixed breed',sex:s('sex'),weight:Number(s('weight')),age:s('age'),height:s('height'),emotional:s('emotional'),owner:s('owner'),contact:s('contact'),deviceId:s('deviceId'),photoCount:Object.keys(petPhotoSlots).length||8});
  Object.keys(petPhotoSlots).forEach(k=>{URL.revokeObjectURL(petPhotoSlots[k]);delete petPhotoSlots[k];});
  state.selected=p.id;save();go('pet-detail?id='+p.id);toast('Pet profile saved');break;
 }
 case 'device':{
  if(!s('name')||!s('serial')){error('Please fill in the device name and serial.');return;}if(state.devices.some(x=>x.serial===s('serial'))){error('That demo serial already exists, please use another.');return;}
  const item={id:uid(),name:s('name'),type:s('type'),serial:s('serial'),pet:s('pet'),online:true,battery:100};if(item.type==='harness')item.collarBattery=100;state.devices.push(item);save();go('device-detail?id='+item.id);toast('Demo device paired');break;
 }
 case 'checkin':if(!s('place')){error('Please enter a check-in place.');return;}state.checkins.unshift({pet:pet().id,place:s('place'),time:now()});refresh('Checked in (demo)');break;
 case 'ai':if(s('message')||view.aiAttach)sendAi(s('message'));else error('Please enter a message, or attach a photo or DNA report.');break;
 case 'comment':{const p=state.posts.find(p=>p.id===param('id'));if(p&&s('comment')){const rp=view.replyTo,tg=(rp&&rp.post===p.id)?p.comments[rp.index]:null,to=tg?tg.name:null,root=tg?(tg.parent==null?rp.index:tg.parent):null;if(to){p.comments.push({name:state.profile.name,text:s('comment'),replyTo:to,parent:root});}else{p.comments.push({name:state.profile.name,text:s('comment')});}view.replyTo=null;refresh(to?'Reply added to the local demo':'Comment added to the local demo');}else error('Please enter a comment.');break;}
 case 'event':{
  const d=view.evDraft||{};
  if(!s('title')){error('Enter an event title.');return;}
  const existing=state.events.find(x=>x.id===param('id'));
  let ev=existing;
  if(!ev){ev={id:uid()};state.events.push(ev);}
  const type=EV_TYPES.some(t=>t.k===d.type)?d.type:'other';
  const petId=s('pet')||d.pet||pet()?.id||state.pets[0]?.id;
  if(!petId){error('Pick a pet first.');return;}
  if(d.mode==='repeat'){
   const times=(d.times||[]).map(t=>t||'').filter(Boolean);
   if(!times.length){error('Add at least one time.');return;}
   const start=s('startDate')||d.date||today();
   if(!/^\d{4}-\d{2}-\d{2}$/.test(start)){error('Pick a start date.');return;}
   const interval=Math.max(1,parseInt(s('interval'),10)||1);
   const endType=d.endType==='date'?'date':d.endType==='days'?'days':'never';
   let end={type:'never'};
   if(endType==='days')end={type:'days',days:Math.max(1,parseInt(s('endDays'),10)||1)};
   if(endType==='date'){const ds=(d.endDates||[]).map(x=>String(x||'').trim()).filter(Boolean);const uniq=ds.filter((x,i)=>ds.indexOf(x)===i).sort();if(!uniq.length){error('Pick at least one end date.');return;}if(uniq.some(x=>x<start)){error('End dates cannot be earlier than the start date.');return;}end={type:'date',dates:uniq};}
   const wds=d.freq==='weekly'?((d.weekdays||[]).slice().sort((x,y)=>((x+6)%7)-((y+6)%7))):[];
   if(d.freq==='weekly'&&!wds.length)wds.push(evParse(start).getDay());
   ev.repeat={freq:['daily','weekly','monthly','yearly'].includes(d.freq)?d.freq:'daily',interval,weekdays:wds,times:times.slice().sort(),start,end};
   ev.date='';ev.time='';ev.done=false;ev.result='';ev.doneAt='';delete ev.snoozes;
  }else{
   const date=s('date')||d.date||today();
   if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){error('Pick a date.');return;}
   ev.repeat=null;ev.date=date;ev.time=s('time')||'';
  }
  Object.assign(ev,{pet:petId,type,title:s('title'),note:s('note'),reminder:s('reminder')||'none',
   reminderCustom:(d.reminderCustom||{n:30,u:'m'}),
   dose:(type==='vaccine'||type==='medication')?s('dose'):'',
   vet:type==='vaccine'?s('vet'):'',
   symptom:type==='health'?s('symptom'):'',
   nextDues:type==='vaccine'?evDues({nextDues:(d.nextDues||[]).map(evDueObj).filter(o=>o.date)}).map(o=>({date:o.date,time:o.time})):[]});
  delete ev.nextDue;
  if(!existing){ev.auto=false;ev.source='manual';}
  save();view.evDraft=null;go('events');toast(existing?'Event updated':'Event added');break;
 }
  case 'record':{
  if(!s('name')){error('Please name the record.');return;}if(s('next')&&s('next')<s('date')){error('The next date cannot be earlier than the record date.');return;}
  let r=state.records.find(r=>r.id===param('id'));if(!r){r={id:uid(),pet:pet().id};state.records.push(r);}Object.assign(r,{name:s('name'),date:s('date'),next:s('next'),note:s('note')});save();go('records');toast('Health record saved');break;
 }
 case 'consult-start':{
  const p=state.pets.find(p=>p.id===s('pet'));if(!p){error('Please pick a pet first.');return;}const c={id:uid(),vet:param('id',vetsData[0].id),pet:p.id,petName:p.name,share:d.has('share'),time:now(),ended:false,messages:[{role:'assistant',text:`Hi, this is the consultation for ${p.name}. Tell us what you’d like to know.`}]};state.consultations.push(c);save();go('consult?id='+c.id);break;
 }
 case 'consult':{const c=state.consultations.find(c=>c.id===param('id'));if(c&&!c.ended&&s('message')){c.messages.push({role:'user',text:s('message')},{role:'assistant',text:`Noted your note on ${c.petName}. A professional vet should review the full picture before advising.${c.share?'Report sharing is enabled for this session.':'Report sharing is off for this session.'}`});refresh();$('#app-content').scrollTop=$('#app-content').scrollHeight;}else error('Please enter a message.');break;}
 case 'chat':{const a=author(param('id'));if(!s('message')){error('Please enter a message.');return;}const msgs=state.chats[a.id]||(state.chats[a.id]=[{role:'assistant',text:'Hi! How is your pet doing? 🐾'}]);msgs.push({role:'user',text:s('message')},{role:'assistant',text:'Thanks for sharing! Wishing you and your little companion a lovely day. 🐾'});refresh();$('#app-content').scrollTop=$('#app-content').scrollHeight;break;}
 case 'publish':{
  if(uploadReading){error('Photos are still loading, please publish shortly.');return;}
  if(!s('body')){error('Please write something for your post.');return;}const p={id:uid(),author:'me',body:s('body'),tags:[...new Set((publishDraft.tags||'').split(/[,\s]+/).map(t=>t.replace(/^#/,'')).filter(Boolean))].slice(0,8),photos:pendingPhotos.slice(0,9),likes:0,liked:false,saved:false,comments:[],time:'Just now'};
  if(pendingPhotos.length){uploadedPhotos[p.id]=pendingPhotos;pendingPhotos=[];}state.posts.unshift(p);publishDraft={body:'',tags:''};view.feed='for-you';save();go('discover');toast('Posted to the local demo · your profile is updated');break;
 }
 case 'friend-search':view.friendSearch=s('keyword');render();break;
 case 'cart':state.cart+=Number(s('quantity'));refresh('Added to cart · '+state.cart+' items');break;
 case 'personal':if(!s('name')){error('Display name cannot be empty.');return;}state.profile=Object.assign({},state.profile,{name:s('name'),location:s('location'),bio:s('bio')});save();go('profile');toast('Profile updated');break;
 case 'password':if(s('password')!==s('confirm')){error('The new passwords do not match.');return;}if(s('password')===s('old')){error('The new password must differ from the current one.');return;}f.reset();modal('Demo change complete','The form is cleared; no real account or password was changed.');break;
 case 'feedback':{const subj=s('subject'),body=s('body'),mail=s('email'),cb=$('[name="reply"]'),reply=!!(cb&&cb.checked);if(!subj){error('Please enter a subject.');return;}if(body.length<5){error('Please write at least 5 characters.');return;}if(reply&&!mail){error('Please enter your email.');return;}state.feedback.push({subject:subj,body:body,email:reply?mail:'',time:now()});refresh('Feedback sent');break;}
 case 'training-plan':{
  if(!s('name')){error('Please name the plan.');return;}
  const start=s('start'),end=s('end'),from=s('from'),to=s('to');
  if(!start||!end||!from||!to){error('Pick a start and end date and time.');return;}
  if(end<start){error('End date must be after the start date.');return;}
  if(to<=from){error('Ends must be after Starts.');return;}
  const a=from.split(':'),b=to.split(':'),mins=(Number(b[0])*60+Number(b[1]))-(Number(a[0])*60+Number(a[1]));
  if(mins>30){error('A training window can be 30 minutes at most.');return;}
  const rep=s('repeat');if(rep==='weekly'&&!d.getAll('day').length){error('Pick at least one day.');return;}
  const customDates=(view.tpCustomDates||[]).filter(x=>x>=start&&x<=end).sort();
  if(rep==='custom'&&!customDates.length){error('Pick at least one training date.');return;}
  const dr=gfDraft();if(!dr||!Array.isArray(dr.rects)){error('Set a training area on the map.');return;}
  const chk=gfCheckRects(dr.rects);if(!chk.ok){error(chk.msg);return;}
  const areaName=s('name');
  const id=f.dataset.id,pl=(state.trainingPlans||[]).find(x=>x.id===id)||{id:id||uid()};
  Object.assign(pl,{name:s('name'),pet:s('pet'),start,end,from,to,repeat:rep,days:rep==='weekly'?d.getAll('day').map(Number).sort((x,y)=>x-y):[],every:Math.max(1,Math.min(30,Number(s('every'))||2)),customDates:rep==='custom'?customDates:[],doneCount:Math.max(0,Number(pl.doneCount)||0),totalCount:Math.max(1,Number(pl.totalCount)||12),rects:dr.rects.map(r=>r.map(q=>({x:Number(q.x.toFixed(1)),y:Number(q.y.toFixed(1))}))),center:Object.assign({},dr.center||{}),areaName,warn:gfWarn(dr.warn),levels:gfLevels(dr.levels,dr.warn)});
  if(!(state.trainingPlans||[]).some(x=>x.id===pl.id))state.trainingPlans.push(pl);
  view.fenceDraft=null;view.feDraftKey='';save();go('training');toast('Training plan saved with its area');break;
 }
 case 'feeding':{
  if(!s('name')){error('Please name the plan.');return;}let f=state.feeding.find(f=>f.id===param('id'));if(!f){f={id:uid(),pet:pet().id,enabled:true};state.feeding.push(f);}Object.assign(f,{name:s('name'),time:s('time'),grams:Number(s('grams')),food:s('food')});save();go('feeding');toast('Feeding plan saved; no hardware command is sent');break;
 }
 case 'food':if(!s('name')||!s('brand')){error('Please fill in the food name and brand.');return;}state.foods.push({id:uid(),name:s('name'),brand:s('brand'),type:s('type')});save();go('foods');toast('Food saved');break;
 case 'gt-info':{
   if(!s('pet')){error('Pick a pet.');return;}
   const p0=state.pets.find(x=>x.id===s('pet'))||pet();const kit=view.gtKit||'MB-DNA-'+String(Date.now()).slice(-6);
   const rec={id:uid(),pet:s('pet'),kitId:kit,petInfo:{name:p0.name,type:s('type')||'Dog',breed:s('breed')||'Mixed breed',sex:s('sex'),birth:s('birth'),weight:Number(s('weight'))||p0.weight},status:'submitted',carrier:'',tracking:'',submittedAt:today(),shippingAt:'',testingAt:'',reportAt:''};
   state.geneticTests.unshift(rec);view.gtStep='scan';view.gtKit='';view.gtPet='';save();go('genetic');toast('Genetic test created · status: Sample submitted');break;
 }
 case 'vaccine':{
   if(!s('name')){error('Enter the vaccine name.');return;}
   if(s('next')&&s('next')<s('date')){error('The next due date cannot be earlier than the administered date.');return;}
   state.vaccinations.unshift({id:uid(),pet:pet().id,name:s('name'),date:s('date'),next:s('next'),dose:s('dose'),vet:s('vet'),note:s('note')});
   save();go('vaccines');toast('Vaccination record saved');break;
 }
 }
});
function downloadReport(){const p=pet(),m=metrics();if(!p)return;const content=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(p.name)} · Health summary</title><style>body{font:16px/1.8 sans-serif;max-width:760px;margin:50px auto;padding:24px;color:#273b52}table{width:100%;border-collapse:collapse}td{padding:12px;border-bottom:1px solid #ddd}small{color:#7a8793}</style><h1>MoonBack · ${esc(p.name)} · health summary</h1><p>${esc(p.breed)} · ${p.weight} kg</p><p>Exported: ${esc(now())}</p><table>${Object.entries(metricInfo).map(([k,v])=>`<tr><td>${v[0]}</td><td>${m[k]} ${v[1]}</td></tr>`).join('')}</table><p><small>This HTML summary is exported from a local prototype. All metrics are samples, not a medical report.</small></p></html>`;const blob=new Blob([content],{type:'text/html;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='MoonBack-'+p.name.replace(/[^\p{L}\p{N}_-]/gu,'_')+'-health-summary.html';a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);toast('Exported this pet’s HTML summary');}
$('#page-picker').innerHTML=modules.map(([g,t])=>`<optgroup label="${t}">${docs.filter(d=>d.dataset.group===g).map(d=>`<option value="${d.dataset.page}">${esc(d.querySelector('h2').textContent)}</option>`).join('')}</optgroup>`).join('');
$('#page-picker').addEventListener('change',e=>{const page=e.target.value,defaults={'pet-detail':pet()?.id,'device-detail':state.devices[0]?.id,post:state.posts[0]?.id,share:state.posts[0]?.id,author:authors[0].id,consult:state.consultations.slice(-1)[0]?.id};go(defaults[page]?query(page,{id:defaults[page]}):page);});
document.addEventListener('input',e=>{const el=e.target;if(el.name!=='comment')return;const f=el.closest('form'),b=f&&f.querySelector('.cmt-send');if(b)b.hidden=!String(el.value||'').trim();});
document.addEventListener('input',e=>{const el=e.target;if(el.name==='transText')view.transText=el.value;});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.input!=='topic-input')return;const q=String(el.value||'').trim().replace(/^#/,'').toLowerCase();document.querySelectorAll('#app-content .topic-item').forEach(it=>{it.hidden=!!q&&!String(it.dataset.value).toLowerCase().includes(q);});});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const el=e.target;if(el.dataset.input!=='topic-input')return;e.preventDefault();const v=String(el.value||'').trim().replace(/^#/,'');if(!v)return;const cur=String(publishDraft.tags||'').split(/[,\s]+/).filter(Boolean);if(!cur.includes(v))cur.push(v);publishDraft.tags=cur.join(' ');render(true);});
/* ===== Family Account（2026-12-24） ===== */
const FAM_MAX=10;
const FAM_TIERS={free:{chats:0,consults:0,history:30,full:false},plus:{chats:5000,consults:50,history:180,full:true},pro:{chats:5000,consults:200,history:365,full:true}};
const FAM_CANDIDATES=[
 {id:'u_liam',name:'Liam',tier:'free',pets:[{id:'coco',name:'Coco'},{id:'bobo',name:'Bobo'}]},
 {id:'u_olivia',name:'Olivia',tier:'plus',pets:[{id:'hamm',name:'Hamm'}]},
 {id:'u_noah',name:'Noah',tier:'pro',pets:[{id:'daisy',name:'Daisy'}]}
];
function famSeed(){
 return {
  name:'MoonBack Family',owner:'u_me',inviteCode:'MB-FAM-8421',dissolved:false,
  members:[
   {id:'u_me',name:(state.profile&&state.profile.name)||'Kevin',tier:'plus',chats:3280,consults:38},
   {id:'u_emma',name:'Emma',tier:'free',chats:0,consults:0},
   {id:'u_alex',name:'Alex',tier:'plus',chats:0,consults:0},
   {id:'u_sofia',name:'Sofia',tier:'pro',chats:1200,consults:200}
  ],
  sharedPets:[
   {id:'lucky',name:'Lucky',origin:'u_me'},
   {id:'milo',name:'Milo',origin:'u_me'},
   {id:'daisy0',name:'Daisy',origin:'u_emma'}
  ],
  personalPets:[
   {id:'bobo0',name:'Bobo',owner:'u_me'},
   {id:'rocky',name:'Rocky',owner:'u_alex'},
   {id:'coco0',name:'Coco',owner:'u_emma'}
  ],
  dataServices:[
   {device:'Smart Harness · Lucky',payer:'You',plan:'$9 / mo'},
   {device:'Smart Harness · Milo',payer:'Emma',plan:'$108 / yr'}
  ],
  logs:[
   'Daisy was added to sharing by Emma; ownership moved to Owner.',
   'Emma joined the family with a Free plan.'
  ]
 };
}
function famInit(){if(!state.family||!Array.isArray(state.family.members)||!state.family.members.length){state.family=famSeed();save();}}
function famLog(t){const f=state.family;f.logs=f.logs||[];f.logs.unshift(t);f.logs=f.logs.slice(0,20);}
function famMember(id){return (state.family.members||[]).find(m=>m.id===id)||{id:'',name:'Unknown',tier:'free',chats:0,consults:0};}
function famActor(){return famMember(view.famActor||state.family.owner);}
function famIsOwner(){return famActor().id===state.family.owner;}
function famLimitText(){return state.family.members.length+' / '+FAM_MAX+' members';}
function famQuota(m){const t=FAM_TIERS[m.tier]||FAM_TIERS.free;return m.tier==='free'?'Free':(m.chats+' / '+t.chats+' chats · '+m.consults+' / '+t.consults+' consults');}
function famBtn(label,act,cls='fam-btn',extra=''){return `<button class="${cls}" data-action="${act}" ${extra}>${esc(label)}</button>`;}
function famOwnerActions(){
 const f=state.family,me=famActor(),isOwner=me.id===f.owner;
 const others=f.members.filter(m=>m.id!==f.owner);
 return `<div class="fam-foot">
 ${isOwner?`<label class="fam-sel">Transfer to <select data-action="fam-transfer-sel">${others.map(m=>`<option value="${esc(m.id)}" ${view.famTransferTo===m.id?'selected':''}>${esc(m.name)}</option>`).join('')}</select></label>${famBtn('Transfer ownership','fam-transfer','fam-btn primary')}${famBtn('Dissolve family','fam-dissolve','fam-btn danger')}`:famBtn('Leave family','fam-leave','fam-btn danger')}
 </div>`;
}
function famEmptyState(ic,title,desc,action=''){
 return `<div class="fam-empty"><span class="fam-empty-ic">${icon(ic)}</span><b>${esc(title)}</b><p>${esc(desc)}</p>${action}</div>`;
}
function famNoFamilyView(){
 return `<div class="fam-hero fam-hero-empty"><div class="fam-hero-top"><span class="fam-tag">FAMILY ACCOUNT</span></div>
  <div class="fam-empty"><span class="fam-empty-ic">${icon('home')}</span><b>No family yet</b><p>Create a family to share pets and devices, or join one with an invite code.</p></div>
  <div class="fam-hero-actions">${famBtn('Create a family','fam-create','fam-btn primary')}${famBtn('Join a family','fam-go-join','fam-btn')}</div></div>`;
}
function family(){
 famInit();const f=state.family;
 if(view.famEmpty==='no-family')return famNoFamilyView();
 if(f.dissolved){return `<div class="fam-hero"><div class="fam-hero-top"><span class="fam-tag">FAMILY ACCOUNT</span></div><h2>Not in a family</h2><p>Family dissolved. All merged pets belong to the Owner; private pets are unchanged.</p><div class="fam-hero-actions">${famBtn('Create a family','fam-create','fam-btn primary')}${famBtn('Join with a code','fam-go-join','fam-btn')}</div></div>`;}
 const me=famActor(),isOwner=me.id===f.owner,shared=view.famEmpty==='no-pets'?[]:(f.sharedPets||[]),personal=(f.personalPets||[]).filter(p=>p.owner===me.id),members=view.famEmpty==='no-members'?[]:(f.members||[]);
 return `<div class="fam-name-row"><h2>${esc(f.name)}${isOwner?`<button class="fam-name-edit" data-action="fam-edit-name" aria-label="Edit family name" title="Edit family name">${icon('edit')}</button>`:''}</h2></div>
 <div class="fam-stats"><div class="fam-stat"><b>${members.length}</b><span>members</span></div><div class="fam-stat"><b>${shared.length}</b><span>pets</span></div></div>
 <div class="fam-card"><div class="fam-card-h"><b>Members</b><span class="fam-count">${members.length} / ${FAM_MAX}</span></div>
  ${members.length?members.map(m=>famSwipeRow(`<div class="fam-row-left">${img(famAvatar(m.id),'fam-ava',m.name)}<div class="fam-who"><div class="fam-name-line"><b>${esc(m.name)}${m.id==='u_me'?' (Me)':''}</b>${famTierIcon(m.tier)}</div>${m.id===f.owner?'<span class="fam-pill owner">Owner</span>':''}</div></div>`,isOwner&&m.id!==f.owner?famBtn('Remove','fam-remove-member','fam-btn mini','data-id="'+esc(m.id)+'"'):'')).join(''):famEmptyState('profile','No members yet','Invite people to share pets, devices and care together.',isOwner?famBtn('Invite member','fam-menu-invite','fam-btn primary'):'')}
 </div>
 <div class="fam-card"><div class="fam-card-h"><b>Family pets</b></div>
  ${shared.length?shared.map(p=>famSwipeRow(`<div class="fam-row-left">${img(famPetPic(p),'fam-pet-ava',p.name)}<div class="fam-who"><b>${esc(p.name)}</b><small>Owned by ${esc(famMember(f.owner).name)} · Added by ${esc(famMember(p.origin).name)}</small></div></div>`,isOwner?famBtn('Remove sharing','fam-remove-pet','fam-btn mini','data-id="'+esc(p.id)+'"'):'','data-action="fam-pet-profile" data-id="'+esc(p.id)+'"')).join(''):famEmptyState('paw','No family pets yet','Share one of your pets to see its data with the family.',famBtn('Share Pet','fam-menu-share-pet','fam-btn primary'))}
 </div>
`;
}
function famQrMatrix(code){
 const n=25,m=Array.from({length:n},()=>Array(n).fill(0));
 let h=2166136261;
 for(const ch of String(code)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}
 const rnd=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296;};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)m[y][x]=rnd()>0.5?1:0;
 const finder=(ox,oy)=>{
  for(let y=0;y<7;y++)for(let x=0;x<7;x++){
   const edge=x===0||y===0||x===6||y===6,core=x>=2&&x<=4&&y>=2&&y<=4;
   m[oy+y][ox+x]=edge||core?1:0;
  }
  for(let y=-1;y<=7;y++)for(let x=-1;x<=7;x++){
   if(x!==-1&&y!==-1&&x!==7&&y!==7)continue;
   const yy=oy+y,xx=ox+x;if(yy>=0&&yy<n&&xx>=0&&xx<n)m[yy][xx]=0;
  }
 };
 finder(0,0);finder(n-7,0);finder(0,n-7);
 return m;
}
function famQrSvg(code){
 const m=famQrMatrix(code),n=m.length,q=2,size=n+q*2;let d='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])d+='M'+(x+q)+' '+(y+q)+'h1v1h-1z';
 return `<svg class="fam-qr" viewBox="0 0 ${size} ${size}" role="img" aria-label="Family invite QR code"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#1b2735"/></svg>`;
}
function famSaveQr(){
 const code=state.family.inviteCode,m=famQrMatrix(code),n=m.length,q=2,cell=10,size=(n+q*2)*cell;
 const cv=document.createElement('canvas');cv.width=cv.height=size;
 const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,size,size);c.fillStyle='#1b2735';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])c.fillRect((x+q)*cell,(y+q)*cell,cell,cell);
 try{
  const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='MoonBack-invite-'+code+'.png';
  document.body.appendChild(a);a.click();a.remove();toast('QR code image saved');
 }catch(err){toast('Could not save the QR code image');}
}
function famCopyCode(){
 const code=state.family.inviteCode;let ok=false;
 const ta=document.createElement('textarea');ta.value=code;ta.style.position='fixed';ta.style.opacity='0';
 document.body.appendChild(ta);ta.select();
 try{ok=document.execCommand('copy');}catch(err){}
 ta.remove();
 if(navigator.clipboard&&navigator.clipboard.writeText)try{navigator.clipboard.writeText(code).catch(()=>{});}catch(err){}
 toast(ok?'Invite code copied':'Invite code: '+code);
}
function familyJoin(){
 const code=view.famJoinCode||'';
 return `<div class="fam-join">
  <div class="fam-card fam-join-card"><b class="fam-join-h">Invite code</b>
   <p class="fam-note">Enter the invite code shared by the family Owner.</p>
   <label class="fam-sel block">Invite code <span class="fam-join-input-wrap"><input id="famJoinCode" type="text" maxlength="24" autocomplete="off" placeholder="e.g. MB-FAM-8421" value="${esc(code)}"><button class="fam-join-scan-btn" data-action="fam-join-scan" aria-label="Scan QR code" title="Scan QR code">${icon('scan')}</button></span></label>
   ${famBtn('Join family','fam-join-submit','fam-btn primary fam-join-btn')}
  </div>
 </div>`;
}
function famJoinDone(code){
 famInit();const f=state.family;
 view.famEmpty='';view.famJoinCode='';f.dissolved=false;
 famLog('Joined family with invite code '+code+'.');
 closeModal();go('family');toast('Joined '+f.name);
}
function familyInvite(){
 famInit();const f=state.family,left=Math.max(0,FAM_MAX-f.members.length);
 return `<div class="fam-hero fam-hero-sm"><div class="fam-hero-top"><span class="fam-tag">INVITE & JOIN</span><span class="fam-count">${famLimitText()}</span></div>
  <h2>Invite code</h2><div class="fam-code">${esc(f.inviteCode)}</div>
  <p>Valid for 24h · ${left} spot${left===1?'':'s'} left · New members use their existing account.</p>
 </div>
 <div class="fam-card fam-qr-card">
  <div class="fam-qr-frame">${famQrSvg(f.inviteCode)}</div>
  <p class="fam-qr-tip">Scan the QR code or send the invite code to invite someone.</p>
  <div class="fam-qr-actions">${famBtn('Save image','fam-save-qr','fam-btn primary fam-qr-btn')}${famBtn('Copy code','fam-copy-code','fam-btn fam-qr-btn')}</div>
 </div>`;
}
function familyBenefits(){
 famInit();const f=state.family,me=famActor(),owner=famMember(f.owner);
 return `<div class="fam-hero fam-hero-sm"><div class="fam-hero-top"><span class="fam-tag">BENEFITS & USAGE</span><span class="fam-pill">${esc(me.tier)}</span></div>
  <h2>One-way sharing</h2><p>Personal plan first. Owner plan only when yours runs out. Members' plans are never shared with the Owner.</p>
 </div>
 <div class="fam-card"><div class="fam-card-h"><b>Simulate an action</b></div>
  <label class="fam-sel block">Action <select data-action="fam-sim-op">${[['chat','AI chat (quota)'],['consult','Vet consult (quota)'],['report','Full report (feature)'],['history','365-day history (feature)']].map(x=>`<option value="${x[0]}" ${(view.famSimOp||'chat')===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>
  ${famBtn('Run simulation','fam-run-sim','fam-btn primary')}
  ${view.famSimResult?`<div class="fam-result">${view.famSimResult}</div>`:''}
 </div>
 <div class="fam-card"><div class="fam-card-h"><b>Benefit sources</b></div>
  <div class="fam-row"><div class="fam-who"><b>${esc(me.name)} · personal</b><small>${esc(famQuota(me))}</small></div><span class="fam-pill">First</span></div>
  <div class="fam-row"><div class="fam-who"><b>${esc(owner.name)} · shared pool</b><small>${esc(famQuota(owner))}</small></div><span class="fam-pill owner">Fallback</span></div>
  <p class="fam-note">Shared pool is one pool for the whole family, never multiplied by member count.</p>
 </div>
 <div class="fam-card"><div class="fam-card-h"><b>Data service</b><span class="fam-count">Follows device</span></div>
  ${f.dataServices.map(d=>`<div class="fam-row"><div class="fam-who"><b>${esc(d.device)}</b><small>Paid by ${esc(d.payer)} · ${esc(d.plan)}</small></div></div>`).join('')}
  ${famBtn('Simulate pet handover','fam-handover','fam-btn')}
  ${view.famHandover?'<p class="fam-note">Data service stays with the device and its payer. No rebilling, transfer or suspension.</p>':''}
  <p class="fam-note">Owner transfer, member leave, pet merge or family dissolve never change Data service.</p>
 </div>
 <div class="fam-foot">${famBtn('Reset family demo','fam-reset','fam-btn')}${famBtn('Back to family','fam-go-family','fam-btn')}</div>`;
}
function famSimulate(){
 const f=state.family,me=famActor(),owner=famMember(f.owner),op=view.famSimOp||'chat';
 const isOwner=me.id===owner.id,t=FAM_TIERS[me.tier]||FAM_TIERS.free,ot=FAM_TIERS[owner.tier]||FAM_TIERS.free;
 let src='',msg='';
 if(op==='chat'||op==='consult'){
  const key=op==='chat'?'chats':'consults',label=op==='chat'?'AI chat':'Vet consult';
  if(isOwner){
   if(owner[key]>0){owner[key]--;src='Owner shared pool';msg=label+' used from your plan (shared pool).';}
   else{src='Free';msg='No quota left. Upgrade to Plus or Pro.';}
  }else if(me[key]>0){
   me[key]--;src='Personal plan';msg=label+' used from '+me.name+'\'s '+me.tier+' plan.';
  }else if(owner[key]>0){
   owner[key]--;src='Owner shared pool';msg=label+' fell back to '+owner.name+'\'s shared pool.';
  }else{src='Free';msg='Personal quota exhausted and Owner pool empty. Upgrade to continue.';}
 }else{
  const need=op==='report'?'full':'365';
  const okPerson=need==='full'?t.full:(t.history>=365);
  const okOwner=need==='full'?ot.full:(ot.history>=365);
  const feat=op==='report'?'Full report':'365-day history';
  if(okPerson){src='Personal plan';msg=feat+' unlocked by '+me.name+'\'s '+me.tier+' plan.';}
  else if(!isOwner&&okOwner){src='Owner shared pool';msg=feat+' unlocked by Owner\'s '+owner.tier+' plan for '+me.name+' only.';}
  else{src='Free';msg=feat+' not available. Owner\'s plan is '+owner.tier+'.';}
 }
 famLog(me.name+': '+op+' -> '+src);
 view.famSimResult=`<div class="fam-res-top"><b>${esc(src)}</b><span>${esc(op)}</span></div><p>${esc(msg)}</p><p class="fam-note">Your plan: ${esc(famQuota(me))} · Owner pool: ${esc(famQuota(owner))}</p>`;
 save();render(true);
}
Object.assign(renderers,{'family':family,'family-invite':familyInvite,'family-benefits':familyBenefits});
Object.assign(titles,{'family':'My Family','family-invite':'Invite & Join','family-benefits':'Benefits & usage'});
document.addEventListener('click',e=>{
 if(view.famMoreOpen&&!e.target.closest('.fam-menu')&&!e.target.closest('[data-action="fam-more"]')){view.famMoreOpen=false;render(true);}
 const b=e.target.closest('[data-action^="fam-"]');if(!b)return;
 const a=b.dataset.action,id=b.dataset.id,f=state.family,me=famActor(),isOwner=me.id===f.owner;
 switch(a){
 case 'fam-go-invite':view.famEmpty='';go('family-invite');break;
 case 'fam-go-benefits':go('family-benefits');break;
 case 'fam-go-family':go('family');break;
 case 'fam-pet-profile':{
  const row=b.closest('.fam-swipe');
  if(row&&row.classList.contains('open')){row.classList.remove('open');break;}
  famOpenPetProfile(id);break;
 }
 case 'fam-more':view.famMoreOpen=!view.famMoreOpen;render(true);break;
 case 'fam-edit-name':{
  if(!isOwner){toast('Only the Owner can rename the family');break;}
  modal('Edit family name','',null,null,
   `<label class="fam-sel block">Family name <input id="famNameInput" type="text" maxlength="32" value="${esc(f.name)}"></label>
    <div class="fam-foot">${famBtn('Save','fam-save-name','fam-btn primary')}${famBtn('Cancel','fam-menu-close','fam-btn')}</div>`);
  famTidyModal();
  break;
 }
 case 'fam-save-name':{
  const el=document.querySelector('#famNameInput'),v=el?String(el.value||'').trim():'';
  if(!v){toast('Enter a family name');break;}
  f.name=v;famLog('Family renamed to '+v+' by Owner.');closeModal();refresh('Family name updated');break;
 }
 case 'fam-menu-close':closeModal();view.famMoreOpen=false;render(true);break;
 case 'fam-menu-invite':view.famMoreOpen=false;go('family-invite');break;
 case 'fam-menu-share-pet':{
  view.famMoreOpen=false;render(true);
  const mine=(f.personalPets||[]).filter(p=>p.owner===me.id);
  if(!mine.length){
   modal('Share Pet','You have no unshared pets to share.',null,null,`<div class="fam-foot">${famBtn('Got it','fam-menu-close','fam-btn primary')}</div>`);
  famTidyModal();break;
  }
  modal('Share Pet','Select unshared pets to add to Family pets. Shared pets belong to the Owner.',null,null,
   `<div class="fam-share-list">${mine.map(p=>`<label class="fam-check"><input type="checkbox" data-fam-share value="${esc(p.id)}">${img(famPetPic(p),'fam-share-ava',p.name)}<span>${esc(p.name)}</span></label>`).join('')}</div>
    <div class="fam-foot">${famBtn('Share to my family','fam-do-share-pet','fam-btn primary share-submit')}</div>`);
  famTidyModal();
  break;
 }
 case 'fam-do-share-pet':{
  const ids=[...document.querySelectorAll('#modal-layer [data-fam-share]:checked')].map(i=>i.value);
  if(!ids.length){toast('Select a pet first');break;}
  const chosen=ids.map(id=>(f.personalPets||[]).find(p=>p.id===id)).filter(Boolean);
  chosen.forEach(p=>{
   f.sharedPets.push({id:p.id,name:p.name,origin:p.owner});
   f.personalPets=(f.personalPets||[]).filter(x=>x.id!==p.id);
   famLog(p.name+' shared by '+famMember(p.owner).name+'; ownership moved to Owner.');
  });
  view.famEmpty='';closeModal();refresh(chosen.length+' pet(s) shared with the family');break;
 }
 case 'fam-menu-transfer':{
  view.famMoreOpen=false;
  if(!isOwner){toast('Only the Owner can transfer ownership');render(true);break;}
  const others=f.members.filter(m=>m.id!==f.owner);if(!others.length){render(true);break;}
  modal('Transfer owner','Choose a member to become the new Owner. You will become a Member.',null,null,
   `<label class="fam-sel block">New Owner <select id="famOwnerPick">${others.map(m=>`<option value="${esc(m.id)}">${esc(m.name)}</option>`).join('')}</select></label>
    <div class="fam-foot">${famBtn('Confirm transfer','fam-transfer-confirm','fam-btn primary')}${famBtn('Cancel','fam-menu-close','fam-btn')}</div>`);
  famTidyModal();
  render(true);break;
 }
 case 'fam-transfer-confirm':famDoTransfer((document.querySelector('#famOwnerPick')||{}).value);break;
 case 'fam-menu-dissolve':{
  view.famMoreOpen=false;
  if(!isOwner){toast('Only the Owner can dissolve the family');render(true);break;}
  confirm('Dissolve family','All merged pets stay with the Owner. Members keep their private pets.',()=>{
   f.dissolved=true;famLog('Family dissolved; merged pets kept by Owner.');refresh('Family dissolved');});break;
 }
 case 'fam-menu-leave':{
  view.famMoreOpen=false;render(true);
  if(isOwner){toast('Owner must transfer ownership before leaving');break;}
  const leaving=me;confirm('Leave family','You can only take your private pets. Merged pets stay with the Owner.',()=>{
   f.members=f.members.filter(x=>x.id!==leaving.id);famLog(leaving.name+' left the family; private pets kept.');
   view.famActor=f.owner;go('family');toast('You left the family');});break;
 }
 case 'fam-create':{
  modal('Create a family','Start a new family with you as Owner.',null,null,
   `<label class="fam-sel block">Family Name <input id="famCreateName" type="text" maxlength="32" autocomplete="off" placeholder="e.g. MoonBack Family"></label>
    <div class="fam-foot">${famBtn('Cancel','fam-menu-close','fam-btn')}${famBtn('Confirm','fam-do-create','fam-btn primary')}</div>`);
  famTidyModal();break;
 }
 case 'fam-do-create':{
  const el=document.querySelector('#famCreateName'),name=el?String(el.value||'').trim():'';
  state.family=famSeed();state.family.name=name||'MoonBack Family';
  view.famActor='u_me';view.famJoined=[];view.famEmpty='';
  famLog('Family created as '+state.family.name+'.');
  closeModal();refresh('Family created');break;
 }
 case 'fam-go-join':view.famEmpty='';view.famJoinCode='';go('family-join');break;
 case 'fam-join-submit':{
  const el=document.querySelector('#famJoinCode'),code=el?String(el.value||'').trim():'';
  if(!code){toast('Enter an invite code');break;}
  famJoinDone(code);break;
 }
 case 'fam-join-scan':view.famJoinCode='MB-FAM-8421';render(true);toast('QR code scanned');break;
 case 'fam-regen':if(!isOwner){toast('Only the Owner can regenerate the invite code');break;}f.inviteCode='MB-FAM-'+String(Math.floor(1000+Math.random()*9000));famLog('Invite code regenerated by Owner.');refresh('Invite code updated');break;
 case 'fam-save-qr':famSaveQr();break;
 case 'fam-copy-code':famCopyCode();break;
 case 'fam-pick':{const v=b.value,picks=Array.isArray(view.famPicks)?view.famPicks.slice():[];if(b.checked){if(!picks.includes(v))picks.push(v);}else{const i=picks.indexOf(v);if(i>=0)picks.splice(i,1);}view.famPicks=picks;break;}
 case 'fam-do-join':{
  if(f.members.length>=FAM_MAX){toast('Family is full (10 / 10)');break;}
  const avail=FAM_CANDIDATES.filter(c=>!(view.famJoined||[]).includes(c.id));
  const cand=avail.find(c=>c.id===view.famCand)||avail[0];if(!cand)break;
  const t=FAM_TIERS[cand.tier]||FAM_TIERS.free;
  f.members.push({id:cand.id,name:cand.name,tier:cand.tier,chats:t.chats,consults:t.consults});
  const picks=Array.isArray(view.famPicks)?view.famPicks:[],merged=cand.pets.filter(p=>picks.includes(p.id));
  merged.forEach(p=>{f.sharedPets.push({id:p.id+'_'+cand.id,name:p.name,origin:cand.id});const k=(f.personalPets||[]).findIndex(x=>x.id===p.id);if(k>=0)f.personalPets.splice(k,1);});
  view.famJoined=(view.famJoined||[]).concat([cand.id]);view.famPicks=[];view.famCand='';
  famLog(cand.name+' joined with '+cand.tier+'; merged '+merged.length+' pet(s) to Owner.');
  view.famEmpty='';go('family');toast(cand.name+' joined · '+merged.length+' pet(s) merged');break;
 }
 case 'fam-remove-member':{
  if(!isOwner){toast('Only the Owner can remove members');break;}
  const m=famMember(id);confirm('Remove '+m.name,'They will lose access to shared pets and Owner benefits. Private pets stay with them.',()=>{
   f.members=f.members.filter(x=>x.id!==id);famLog(m.name+' was removed by Owner.');
   if(view.famActor===id)view.famActor=f.owner;refresh(m.name+' removed');});break;
 }
 case 'fam-remove-pet':{
  if(!isOwner){toast('Only the Owner can remove a shared pet');break;}
  const p=(f.sharedPets||[]).find(x=>x.id===id);if(!p)break;
  const orig=famMember(p.origin);confirm('Remove '+p.name+' from sharing','This pet returns to '+orig.name+'. Data service stays with its device.',()=>{
   f.sharedPets=f.sharedPets.filter(x=>x.id!==id);
   f.personalPets=f.personalPets||[];if(!f.personalPets.some(x=>x.id===p.id))f.personalPets.push({id:p.id,name:p.name,owner:p.origin});
   famLog(p.name+' removed from sharing; returned to '+orig.name+'.');refresh(p.name+' returned to '+orig.name);});break;
 }
 case 'fam-transfer':{
  if(!isOwner){toast('Only the Owner can transfer ownership');break;}
  const nextId=view.famTransferTo||(f.members.find(m=>m.id!==f.owner)||{}).id;if(!nextId)break;
  const next=famMember(nextId),old=famMember(f.owner);
  confirm('Transfer ownership','New Owner: '+next.name+'. You will become a Member; your plan will no longer be the shared source.',()=>{
   f.owner=nextId;view.famActor=old.id;view.famTransferTo='';
   famLog(old.name+' transferred Owner to '+next.name+'; '+old.name+' is now a Member.');
   refresh(next.name+' is now Owner');});break;
 }
 case 'fam-dissolve':{
  if(!isOwner){toast('Only the Owner can dissolve the family');break;}
  confirm('Dissolve family','All merged pets stay with the Owner. Members keep their private pets.',()=>{
   f.dissolved=true;famLog('Family dissolved; merged pets kept by Owner.');refresh('Family dissolved');});break;
 }
 case 'fam-leave':{
  if(isOwner){toast('Owner must transfer ownership before leaving');break;}
  const leaving=me;confirm('Leave family','You can only take your private pets. Merged pets stay with the Owner.',()=>{
   f.members=f.members.filter(x=>x.id!==leaving.id);famLog(leaving.name+' left the family; private pets kept.');
   view.famActor=f.owner;go('family');toast('You left the family');});break;
 }
 case 'fam-run-sim':famSimulate();break;
 case 'fam-handover':view.famHandover=!view.famHandover;render(true);break;
 case 'fam-reset':confirm('Reset family demo','Restore the initial family data.',()=>{state.family=famSeed();view.famActor='u_me';view.famJoined=[];view.famPicks=[];view.famSimResult='';view.famHandover=false;view.famEmpty='';refresh('Family demo reset');});break;
 }
});
document.addEventListener('change',e=>{
 const el=e.target,a=el.dataset&&el.dataset.action;
 if(a==='fam-actor'){view.famActor=el.value;view.famSimResult='';view.famMoreOpen=false;render(true);}
 else if(a==='fam-cand'){view.famCand=el.value;view.famPicks=[];render(true);}
 else if(a==='fam-transfer-sel')view.famTransferTo=el.value;
 else if(a==='fam-sim-op')view.famSimOp=el.value;
});

function famMoreIcon(){return `<svg class="icon fam-dots" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>`;}
function famMoreMenu(){
 const f=state.family,me=famActor(),isOwner=me.id===f.owner;
 return `<div class="fam-menu" role="menu">
 ${isOwner?`<button class="fam-menu-item" role="menuitem" data-action="fam-menu-invite">Invite member</button><button class="fam-menu-item" role="menuitem" data-action="fam-menu-share-pet">Share Pet</button><button class="fam-menu-item" role="menuitem" data-action="fam-menu-transfer">Transfer owner</button><button class="fam-menu-item danger" role="menuitem" data-action="fam-menu-dissolve">Dissolve family</button>`:`<button class="fam-menu-item" role="menuitem" data-action="fam-menu-share-pet">Share Pet</button><button class="fam-menu-item danger" role="menuitem" data-action="fam-menu-leave">Leave family</button>`}
 </div>`;
}
function famDoTransfer(nextId){
 const f=state.family,old=famMember(f.owner),next=famMember(nextId);
 if(!next||!next.id||next.id===f.owner)return;
 f.owner=nextId;view.famActor=old.id;view.famTransferTo='';view.famMoreOpen=false;
 famLog(old.name+' transferred Owner to '+next.name+'; '+old.name+' is now a Member.');
 closeModal();refresh(next.name+' is now Owner');
}

function syncFamRoleBtns(){
 const f=state.family,cur=famActor();
 document.querySelectorAll('[data-fam-role]').forEach(b=>{
  const want=b.dataset.famRole==='owner'?(cur.id===f.owner):(cur.id!==f.owner);
  b.classList.toggle('active',want);
 });
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-fam-role]');if(!b)return;
 famInit();const f=state.family,role=b.dataset.famRole;
 if(role==='owner')view.famActor=f.owner;
 else{
  const m=f.members.find(x=>x.id!==f.owner&&x.id==='u_emma')||f.members.find(x=>x.id!==f.owner);
  if(m)view.famActor=m.id;
 }
 if(role==='member'&&view.famEmpty==='no-members')view.famEmpty='';
 view.famMoreOpen=false;view.famSimResult='';render(true);syncFamRoleBtns();syncFamEmptyBtns();
});
function syncFamEmptyBtns(){
 const cur=view.famEmpty||'default';
 document.querySelectorAll('[data-fam-empty]').forEach(b=>b.classList.toggle('active',b.dataset.famEmpty===cur));
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-fam-empty]');if(!b)return;
 famInit();const k=b.dataset.famEmpty;
 view.famEmpty=k==='default'?'':k;
 if(k==='no-members')view.famActor=state.family.owner;
 view.famMoreOpen=false;
 if(current.page!=='family')go('family');else render(true);
 syncFamEmptyBtns();
});

const FAM_AVATARS={u_me:'profile_avatar.jpg',u_emma:'vet_1.png',u_alex:'vet_2.png',u_sofia:'vet_3.png',u_liam:'vet_4.png',u_olivia:'vet_5.png',u_noah:'profile_avatar.jpg'};
const FAM_PET_PICS={lucky:'home_pet_lucky.jpg',milo:'home_pet_milo.jpg',coco:'home_pet_coco.jpg',daisy:'profile_pet1.jpg',rocky:'profile_pet2.jpg',bobo:'profile_pet3.jpg',hamm:'lucky_b2.jpg'};
function famAvatar(id){return FAM_AVATARS[id]||'profile_avatar.jpg';}
function famPetPic(p){return FAM_PET_PICS[String(p.name||'').toLowerCase()]||FAM_PET_PICS[p.id]||'profile_pet1.jpg';}

function famTierIcon(tier){
 const t=tier==='pro'?'pro':tier==='plus'?'plus':'free';
 const shape=t==='free'?'<circle cx="12" cy="12" r="8"/>':t==='plus'?'<path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>':'<path d="m12 2 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20l1.2-6.5L2.5 8.9 9.1 8z"/>';
 return `<span class="fam-tier-ic ${t}" title="${esc(tier)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shape}</svg></span>`;
}
function famSwipeRow(body,act,extra=''){return `<div class="fam-swipe" data-fam-swipe>${act?`<div class="fam-swipe-act">${act}</div>`:''}<div class="fam-swipe-body" ${extra}>${body}</div></div>`;}

let famSwipeState=null;
document.addEventListener('pointerdown',e=>{
 if(current.page!=='family')return;
 const row=e.target.closest('[data-fam-swipe]');if(!row||e.target.closest('.fam-swipe-act'))return;
 famSwipeState={row,x0:e.clientX,y0:e.clientY,open:row.classList.contains('open'),vertical:false};
});
document.addEventListener('pointermove',e=>{
 if(!famSwipeState)return;
 const dx=e.clientX-famSwipeState.x0,dy=e.clientY-famSwipeState.y0;
 if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){famSwipeState.vertical=true;return;}
 if(famSwipeState.vertical)return;
 famSwipeState.row.classList.toggle('open',famSwipeState.open?dx<25:dx<-25);
});
document.addEventListener('pointerup',()=>{
 if(!famSwipeState)return;
 const row=famSwipeState.row;
 document.querySelectorAll('#app-content .fam-swipe.open').forEach(r=>{if(r!==row)r.classList.remove('open');});
 famSwipeState=null;
});
document.addEventListener('click',e=>{
 if(current.page!=='family')return;
 if(!e.target.closest('[data-fam-swipe]'))document.querySelectorAll('#app-content .fam-swipe.open').forEach(r=>r.classList.remove('open'));
});
function famTidyModal(){const g=[...document.querySelectorAll('#modal-layer button[data-action="close-modal"]')].find(b=>b.textContent.trim()==='Got it');if(g)g.remove();}
function famIsSharedPet(p){
 const f=state.family;if(!f||!Array.isArray(f.sharedPets)||!p)return false;
 const n=String(p.name||'').toLowerCase();
 return f.sharedPets.some(x=>x&&String(x.name||'').toLowerCase()===n);
}
function famOpenPetProfile(key){
 const f=state.family,p=(f.sharedPets||[]).find(x=>x.id===key);if(!p)return;
 let rec=state.pets.find(x=>x.id===p.id||String(x.name||'').toLowerCase()===String(p.name||'').toLowerCase());
 if(!rec){
  rec={id:p.id,name:p.name,type:'Dog',breed:'Mixed Breed',sex:'Male',birth:'2024-01-01',weight:12,photo:famPetPic(p),scene:'real_lucky_rest.jpg',status:'Resting now'};
  state.pets.push(rec);save();
 }
 selectPet(rec.id);go('pet-detail?id='+encodeURIComponent(rec.id));
}
famInit();

window.addEventListener('hashchange',readRoute);
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.input!=='discover-search')return;const q=String(el.value||'').trim().toLowerCase();let shown=0;document.querySelectorAll('#app-content .ds-card').forEach(c=>{const hit=!q||String(c.dataset.search||'').includes(q);c.hidden=!hit;if(hit)shown++;});const note=$('#app-content .ds-no-result');if(note)note.hidden=q===''||shown>0;});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.input!=='gf-search')return;const q=String(el.value||'').trim().toLowerCase();let shown=0;document.querySelectorAll('#app-content .gf-item').forEach(it=>{const hit=!q||String(it.dataset.search||'').includes(q);it.hidden=!hit;if(hit)shown++;});const note=$('#app-content .gf-no-result');if(note)note.hidden=q===''||shown>0;});
if(!location.hash){try{history.replaceState(null,'','#home');}catch(e){location.hash='home';}}readRoute();
})();
