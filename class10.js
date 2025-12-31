// class10.js
// Dynamic Class 10 merged page — 10 sections, 25 questions each, harder difficulty

// ---------- XP setup ----------
let xp = parseInt(localStorage.getItem("xp")) || 0;
const xpEl = document.getElementById("xp");
if (xpEl) xpEl.innerText = xp;

// ---------- config ----------
const QUESTIONS_PER_SECTION = 25;
const SECTIONS = [
  { id: "quadratics",   title: "Quadratic Equations & Roots" },
  { id: "trigonometry", title: "Trigonometry & Identities" },
  { id: "coordgeo",     title: "Coordinate Geometry (Advanced)" },
  { id: "circles",      title: "Circles & Tangents" },
  { id: "mensuration",  title: "Mensuration (Complex)" },
  { id: "surfvol",      title: "Surface Areas & Volumes (3D)" },
  { id: "statsprob",    title: "Statistics & Probability (Advanced)" },
  { id: "polynomials",  title: "Polynomials & Factorization" },
  { id: "inequalities", title: "Linear Inequalities & Systems" },
  { id: "numtheory",    title: "Number Theory & Sequences" }
];

// ---------- helpers ----------
function randInt(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr; }
function approx(v, digits=2){ return parseFloat(parseFloat(v).toFixed(digits)) + (Number.isInteger(v)? "" : "") }
function pushXP(amount){
  xp += amount;
  localStorage.setItem("xp", xp);
  if (xpEl) xpEl.innerText = xp;
}

// ---------- option creation helper ----------
function makeOptions(correct, distractorGenerator){
  // create 3 distractors using generator function; ensure uniqueness and not equal to correct
  const opts = new Set();
  opts.add(String(correct));
  while(opts.size < 4){
    let d = distractorGenerator(correct);
    opts.add(String(d));
  }
  const arr = Array.from(opts);
  return shuffle(arr);
}

// ---------- question object: {q: string, a: string, o: [optStrings]} ----------

// ---------- Generators for each section ----------
const generators = {

  // 1) Quadratics: discriminant, roots, factorization evaluations, vertex
  quadratics: ()=>{
    const out = [];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      // pick integers a,b,c with a != 0 and discriminant nice sometimes
      let a = randInt(1,5);
      let b = randInt(-15,15);
      let c = randInt(-15,15);
      // ensure not degenerate
      if (a === 0) a = 1;
      const disc = b*b - 4*a*c;
      // choose type randomly
      const type = randInt(1,3);
      if (type===1){
        // discriminant question
        const q = `Discriminant of ${a}x² ${b>=0?'+':'-'} ${Math.abs(b)}x ${c>=0?'+':'-'} ${Math.abs(c)} is:`;
        const correct = String(disc);
        const distractorGen = (corr)=> String(parseInt(corr)+randInt(-10,10));
        out.push({q, a: correct, o: makeOptions(correct,distractorGen)});
      } else if (type===2){
        // sum/product of roots
        const sum = -b/a;
        const prod = c/a;
        if (randInt(0,1)===0){
          const q = `Sum of roots of ${a}x² ${b>=0?'+':'-'} ${Math.abs(b)}x ${c>=0?'+':'-'} ${Math.abs(c)} is:`;
          const correct = String(sum);
          const distractorGen = (corr)=> String(parseFloat(corr)+randInt(-5,5));
          out.push({q,a: correct,o: makeOptions(correct,distractorGen)});
        } else {
          const q = `Product of roots of ${a}x² ${b>=0?'+':'-'} ${Math.abs(b)}x ${c>=0?'+':'-'} ${Math.abs(c)} is:`;
          const correct = String(prod);
          const distractorGen = (corr)=> String(parseFloat(corr)+randInt(-6,6));
          out.push({q,a: correct,o: makeOptions(correct,distractorGen)});
        }
      } else {
        // evaluate quadratic at given x
        const x0 = randInt(-5,7);
        const val = a*x0*x0 + b*x0 + c;
        const q = `Value of ${a}x² ${b>=0?'+':'-'} ${Math.abs(b)}x ${c>=0?'+':'-'} ${Math.abs(c)} at x=${x0} is:`;
        const correct = String(val);
        const distractorGen = (corr)=> String(parseInt(corr)+randInt(-12,12));
        out.push({q,a: correct,o: makeOptions(correct,distractorGen)});
      }
    }
    return out;
  },

  // 2) Trigonometry: evaluate standard angles, identities, degree-radian, simple equation
  trigonometry: ()=>{
    const angles = [0,30,45,60,90,120,135,150,180];
    const table = {0:0,30:0.5,45:Math.SQRT2/2,60:Math.sqrt(3)/2,90:1,120:Math.sqrt(3)/2 * -1,135:Math.SQRT2/2 * -1,150:0.5 * -1,180:0};
    const out = [];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type = randInt(1,3);
      if (type===1){
        // sin or cos at standard angle
        const ang = angles[randInt(0,angles.length-1)];
        const fn = randInt(0,1)===0?'sin':'cos';
        const val = fn==='sin' ? table[ang] : (ang===0?1:(ang===180?-1: (ang===90?0: (fn==='cos'? ( (ang===120||ang===135||ang===150)? -Math.cos(ang*Math.PI/180):Math.cos(ang*Math.PI/180) ):0))));
        // compute via Math to be safe:
        let computed;
        if (fn==='sin') computed = Math.sin(ang*Math.PI/180);
        else computed = Math.cos(ang*Math.PI/180);
        const display = computed;
        const q = `Value of ${fn}(${ang}°) (rounded to 3 dp) is:`;
        const correct = String(display.toFixed(3));
        const distractorGen = (corr)=> (parseFloat(corr) + (Math.random()*2-1)).toFixed(3);
        out.push({q,a: correct,o: makeOptions(correct,distractorGen)});
      } else if (type===2){
        // identity recognition
        const idType = randInt(1,3);
        if (idType===1){
          const q = `Which identity equals ${'sin²θ + cos²θ'} ?`;
          const correct = "1";
          const distractorGen = ()=> String(randInt(0,3));
          out.push({q,a: correct,o: makeOptions(correct,distractorGen)});
        } else {
          const q = `Convert 150° to radians (in terms of π, rounded to 3 dp):`;
          const rad = (150*Math.PI/180).toFixed(3);
          const distractorGen = (c)=> (parseFloat(c)+ (Math.random()*1.5-0.75)).toFixed(3);
          out.push({q,a:String(rad),o:makeOptions(String(rad),distractorGen)});
        }
      } else {
        // simple trig equation like sinθ=1/2 -> θ in [0,360)
        const q = `One solution in degrees to sinθ = 1/2 in [0,360) is:`;
        const correct = "30";
        const distractorGen = ()=> String([150,210,330][randInt(0,2)]);
        out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
      }
    }
    return out;
  },

  // 3) Coordinate geometry: distance, slope, midpoints, line eqns
  coordgeo: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      const x1=randInt(-10,10), y1=randInt(-10,10), x2=randInt(-10,10), y2=randInt(-10,10);
      if (type===1){
        // distance
        const dx=x2-x1, dy=y2-y1;
        const dist = Math.sqrt(dx*dx+dy*dy);
        const q=`Distance between (${x1},${y1}) and (${x2},${y2}) (rounded 2 dp):`;
        const correct = String(dist.toFixed(2));
        const distractorGen=(c)=> (parseFloat(c)+randInt(-5,5)+Math.random()).toFixed(2);
        out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
      } else if (type===2){
        // slope
        if (x2===x1){
          const q=`Slope of line joining (${x1},${y1}) & (${x2},${y2}) is:`;
          const correct = "undefined";
          const distractorGen=()=> String(randInt(-5,5));
          out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
        } else {
          const slope = (y2-y1)/(x2-x1);
          const q=`Slope of line joining (${x1},${y1}) & (${x2},${y2}) (rounded 2 dp):`;
          const correct = String(slope.toFixed(2));
          const distractorGen=(c)=> (parseFloat(c)+ (Math.random()*2-1)).toFixed(2);
          out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
        }
      } else if (type===3){
        // midpoint
        const mx=(x1+x2)/2, my=(y1+y2)/2;
        const q=`Midpoint of (${x1},${y1}) & (${x2},${y2}) is:`;
        const correct = `(${mx},${my})`;
        const distractorGen=(c)=> `(${mx+randInt(-2,2)},${my+randInt(-2,2)})`;
        out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
      } else {
        // equation of line: y = mx + c given two points -> produce m,c rounded
        if (x2===x1){
          const q=`Equation of vertical line through x=${x1} is:`;
          const correct = `x=${x1}`;
          const distractorGen=()=> `y=${randInt(-5,5)}x+${randInt(-5,5)}`;
          out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
        } else {
          const m = (y2-y1)/(x2-x1);
          const c = y1 - m*x1;
          const q = `Equation (y=mx+c) through (${x1},${y1}) & (${x2},${y2}), m & c rounded to 2 dp:`;
          const correct = `y=${m.toFixed(2)}x+${c.toFixed(2)}`;
          const distractorGen=(cstr)=> {
            const mm=(m+(Math.random()*2-1)).toFixed(2);
            const cc=(c+(Math.random()*4-2)).toFixed(2);
            return `y=${mm}x+${cc}`;
          };
          out.push({q,a:correct,o:makeOptions(correct,distractorGen)});
        }
      }
    }
    return out;
  },

  // 4) Circles & tangents: arc lengths, chord lengths, angle subtended
  circles: ()=>{
    const out=[];
    const PI = Math.PI;
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      const r=randInt(3,20);
      if (type===1){
        const q=`Circumference of circle radius ${r} cm (use π ≈ 3.14) rounded to 2 dp:`;
        const val = (2*3.14*r).toFixed(2);
        const distractorGen=(c)=> (parseFloat(c)+randInt(-10,10)).toFixed(2);
        out.push({q,a:String(val),o:makeOptions(String(val),distractorGen)});
      } else if (type===2){
        const theta = randInt(20,300); // degrees
        const arc = (theta/360)*2*3.14*r;
        const q=`Arc length of circle radius ${r}cm for central angle ${theta}° (π≈3.14), rounded 2 dp:`;
        const val = arc.toFixed(2);
        const dgen=(c)=> (parseFloat(c)+randInt(-8,8)).toFixed(2);
        out.push({q,a:String(val),o:makeOptions(String(val),dgen)});
      } else if (type===3){
        // chord length = 2r sin(theta/2)
        const theta = randInt(20,160);
        const chord = 2*r*Math.sin(theta*Math.PI/360);
        const q = `Chord length of circle r=${r}cm subtending ${theta}° at center (rounded 2 dp):`;
        const val = chord.toFixed(2);
        const dgen=(c)=> (parseFloat(c)+Math.random()*6-3).toFixed(2);
        out.push({q,a:String(val),o:makeOptions(String(val),dgen)});
      } else {
        const q=`Area of circle radius ${r} cm (π≈3.14) rounded 2 dp:`;
        const val = (3.14*r*r).toFixed(2);
        const dgen=(c)=> (parseFloat(c)+randInt(-50,50)).toFixed(2);
        out.push({q,a:String(val),o:makeOptions(String(val),dgen)});
      }
    }
    return out;
  },

  // 5) Mensuration Advanced: composite shapes, triangle areas using Heron, etc.
  mensuration: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      if (type===1){
        // triangle area via base*height or Heron
        const a=randInt(6,20), b=randInt(6,20), c=randInt(6,20);
        // ensure triangle inequality by tweaking c
        if (a+b<=c) c = a + b -1;
        const s=(a+b+c)/2;
        const area=Math.sqrt(Math.max(0,s*(s-a)*(s-b)*(s-c)));
        const q=`Area of triangle with sides ${a}, ${b}, ${c} (Heron's formula), rounded 2 dp:`;
        const dgen=(c)=> (parseFloat(c)+randInt(-10,10)).toFixed(2);
        out.push({q,a:String(area.toFixed(2)),o:makeOptions(String(area.toFixed(2)),dgen)});
      } else if (type===2){
        const l=randInt(6,30), b=randInt(5,25);
        const area = l*b;
        const q=`Area of rectangle ${l}cm × ${b}cm is:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-30,30));
        out.push({q,a:String(area),o:makeOptions(String(area),dgen)});
      } else if (type===3){
        const base=randInt(6,25), height=randInt(4,20);
        const area=(base*height)/2;
        const q=`Area of triangle with base ${base}cm and height ${height}cm is:`;
        const dgen=(c)=> String(parseFloat(c)+randInt(-20,20));
        out.push({q,a:String(area),o:makeOptions(String(area),dgen)});
      } else {
        // perimeter of composite shape (semi-circle + rectangle)
        const w=randInt(4,15), h=randInt(4,12);
        const per = 2*h + Math.PI*w;
        const q=`Perimeter of shape: rectangle ${w}×${h} with semicircle (diameter=${w}) attached — use π≈3.14, rounded 2 dp:`;
        const val=(2*h+3.14*w).toFixed(2);
        const dgen=(c)=> (parseFloat(c)+randInt(-15,15)).toFixed(2);
        out.push({q,a:String(val),o:makeOptions(String(val),dgen)});
      }
    }
    return out;
  },

  // 6) Surface areas & volumes (3D) — cubes, cones, cylinders, sphere
  surfvol: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      if (type===1){
        const s=randInt(3,12);
        const sa=6*s*s;
        const q=`Surface area of cube side ${s} cm is:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-40,40));
        out.push({q,a:String(sa),o:makeOptions(String(sa),dgen)});
      } else if (type===2){
        const r=randInt(3,12);
        const h=randInt(4,20);
        const vol = Math.round(3.14*r*r*h);
        const q=`Volume of cylinder r=${r}cm,h=${h}cm (π≈3.14) rounded to nearest integer:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-200,200));
        out.push({q,a:String(vol),o:makeOptions(String(vol),dgen)});
      } else if (type===3){
        const r=randInt(2,10);
        const vol=Math.round((4/3)*Math.PI*r*r*r);
        const q=`Volume of sphere radius ${r}cm (rounded nearest integer):`;
        const dgen=(c)=> String(parseInt(c)+randInt(-200,200));
        out.push({q,a:String(vol),o:makeOptions(String(vol),dgen)});
      } else {
        const r=randInt(2,10), l=randInt(4,15), w=randInt(4,15);
        const vol = l*w*r; // intentionally a composite prompt (prism-like)
        const q=`A prism-like solid with triangular cross-section base radius ${r} (approx) and length ${l} and width ${w} — approximate volume:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-100,100));
        out.push({q,a:String(vol),o:makeOptions(String(vol),dgen)});
      }
    }
    return out;
  },

  // 7) Statistics & Probability (advanced): conditional probs, mean/variance
  statsprob: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      if (type===1){
        // mean
        const arr = Array.from({length:5},()=>randInt(5,50));
        const mean = (arr.reduce((s,v)=>s+v,0)/arr.length);
        const q=`Mean of ${arr.join(", ")} (rounded 2 dp):`;
        const dgen=(c)=> (parseFloat(c)+randInt(-5,5)).toFixed(2);
        out.push({q,a:String(mean.toFixed(2)),o:makeOptions(String(mean.toFixed(2)),dgen)});
      } else if (type===2){
        // probability simple
        const n=randInt(2,8), m=randInt(1,n);
        const q=`A bag has ${n} red and ${m} blue balls. Probability of picking blue (single draw) is:`;
        const correct = `${m}/${n+m}`;
        const dgen=(c)=> `${randInt(1,Math.max(1,n))}/${randInt(1,n+m+2)}`;
        out.push({q,a:correct,o:makeOptions(correct,dgen)});
      } else if (type===3){
        // conditional-ish but simple: given die
        const q=`Probability of getting a number divisible by 3 when a fair die is rolled:`;
        out.push({q,a:"1/3",o:makeOptions("1/3",()=>["1/6","1/3","1/2","2/3"][randInt(0,3)])});
      } else {
        // variance-ish (small list)
        const arr = Array.from({length:4},()=>randInt(1,10));
        const mean = arr.reduce((s,v)=>s+v,0)/arr.length;
        const variance = arr.reduce((s,v)=>s+Math.pow(v-mean,2),0)/arr.length;
        const q=`Variance of ${arr.join(", ")} (rounded 2 dp):`;
        out.push({q,a:String(variance.toFixed(2)),o:makeOptions(String(variance.toFixed(2)),(c)=> (parseFloat(c)+Math.random()*4-2).toFixed(2))});
      }
    }
    return out;
  },

  // 8) Polynomials & factorization: remainder theorem, factor, degree
  polynomials: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,3);
      if (type===1){
        // remainder theorem: f(1) etc simple poly
        const a=randInt(-5,5), b=randInt(-5,5), c=randInt(-5,5);
        const q=`If f(x) = ${a}x² ${b>=0?'+':'-'} ${Math.abs(b)}x ${c>=0?'+':'-'} ${Math.abs(c)}, then f(1) =`;
        const val = a + b + c;
        const dgen=(c)=> String(parseInt(c)+randInt(-6,6));
        out.push({q,a:String(val),o:makeOptions(String(val),dgen)});
      } else if (type===2){
        // degree question
        const deg = randInt(1,5);
        const q=`Degree of polynomial with highest power x^${deg} is:`;
        out.push({q,a:String(deg),o:makeOptions(String(deg),()=>String(randInt(1,7)))});
      } else {
        // factor simple: a^2 - b^2 pattern
        const p=randInt(2,9), qv=randInt(2,9);
        const qtxt = `Factorize: ${p}^2 - ${qv}^2 ?`;
        const correct = `(${p}-${qv})(${p}+${qv})`;
        const dgen=(c)=> `(${p+1}-${qv})(${p+1}+${qv})`;
        out.push({q:qtxt,a:correct,o:makeOptions(correct,dgen)});
      }
    }
    return out;
  },

  // 9) Inequalities & systems: solve for x (simple numeric answers or ranges)
  inequalities: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,3);
      if (type===1){
        const a=randInt(1,8), b=randInt(1,15);
        const q=`Solve inequality: ${a}x - ${b} > 0. Which is true?`;
        const val = (b/a).toFixed(2);
        const correct = `x > ${val}`;
        const dgen=(c)=> `x > ${(parseFloat(val)+randInt(-3,3)).toFixed(2)}`;
        out.push({q,a:correct,o:makeOptions(correct,dgen)});
      } else if (type===2){
        const a=randInt(1,8), b=randInt(-10,10);
        const q=`Solve: ${a}x + ${b} ≤ ${randInt(1,50)} . Provide answer in form x ≤ ? (rounded 2 dp)`;
        const rhs = randInt(1,50);
        const sol = ((rhs - b)/a).toFixed(2);
        const correct = `x ≤ ${sol}`;
        const dgen=(c)=> `x ≤ ${(parseFloat(sol)+randInt(-5,5)).toFixed(2)}`;
        out.push({q,a:correct,o:makeOptions(correct,dgen)});
      } else {
        // system small
        const A=randInt(1,5), B=randInt(1,5), C=randInt(1,20), D=randInt(1,5), E=randInt(1,5), F=randInt(1,20);
        // Solve: Ax+By=C and Dx+Ey=F using cramer (small)
        const det = A*E - B*D;
        let correct = "No unique solution";
        if (det!==0){
          const x = (C*E - B*F)/det;
          const y = (A*F - C*D)/det;
          correct = `(${x.toFixed(2)},${y.toFixed(2)})`;
        }
        const dgen=(c)=> `(${randInt(-5,15)},${randInt(-5,15)})`;
        const q = `Solve system: ${A}x + ${B}y = ${C} , ${D}x + ${E}y = ${F}`;
        out.push({q,a:correct,o:makeOptions(correct,dgen)});
      }
    }
    return out;
  },

  //10) Number theory & sequences: AP/GP, LCM/GCD, divisibility, primes
  numtheory: ()=>{
    const out=[];
    for(let i=0;i<QUESTIONS_PER_SECTION;i++){
      const type=randInt(1,4);
      if (type===1){
        // AP nth term
        const a=randInt(2,10), d=randInt(1,8), n=randInt(5,25);
        const an = a + (n-1)*d;
        const q = `In AP with a=${a}, d=${d}, the ${n}th term is:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-10,10));
        out.push({q,a:String(an),o:makeOptions(String(an),dgen)});
      } else if (type===2){
        // LCM/GCD
        const x=randInt(10,80), y=randInt(10,80);
        const gcd = (a,b)=> b?gcd(b,a%b):a;
        const g = gcd(x,y);
        const l = (x*y)/g;
        const q = `GCD of ${x} and ${y} is:`;
        const dgen=(c)=> String(Math.max(1,parseInt(c)+randInt(-10,10)));
        out.push({q,a:String(g),o:makeOptions(String(g),dgen)});
      } else if (type===3){
        // prime test: smallest prime factor
        const n = [91, 143, 169, 221, 187, 203, 247, 299, 323, 391][randInt(0,9)]; // composite numbers
        const spf = (n)=>{ for(let i=2;i<=Math.sqrt(n);i++) if(n%i===0) return i; return n};
        const q=`Smallest prime factor of ${n} is:`;
        const dgen=(c)=> String(Math.max(2,parseInt(c)+randInt(-3,7)));
        out.push({q,a:String(spf(n)),o:makeOptions(String(spf(n)),dgen)});
      } else {
        // GP sum
        const a=randInt(2,6), r=randInt(2,5), n=randInt(3,6);
        const sum = (a*(Math.pow(r,n)-1))/(r-1);
        const q=`Sum of GP with a=${a}, r=${r}, n=${n} is:`;
        const dgen=(c)=> String(parseInt(c)+randInt(-50,50));
        out.push({q,a:String(Math.round(sum)),o:makeOptions(String(Math.round(sum)),dgen)});
      }
    }
    return out;
  }

}; // end generators

// ---------- render section cards ----------
const grid = document.getElementById("sectionGrid");
SECTIONS.forEach(s=>{
  const el = document.createElement("div");
  el.className="card";
  el.textContent = s.title;
  el.onclick = ()=> startSection(s.id, s.title);
  grid.appendChild(el);
});

// ---------- game state ----------
let currentQuestions = [];
let currentIndex = 0;
let currentCorrect = 0;
let currentSectionId = null;
const gameArea = document.getElementById("gameArea");
const qEl = document.getElementById("question");
const optsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const finishBtn = document.getElementById("finishBtn");

// ---------- start section ----------
function startSection(sectionId, title){
  currentSectionId = sectionId;
  // generate
  if (!generators[sectionId]) { alert("Section not ready"); return; }
  currentQuestions = generators[sectionId]();
  currentIndex = 0;
  currentCorrect = 0;
  gameArea.style.display = "block";
  finishBtn.style.display = "none";
  renderQuestion();
}

// ---------- render question ----------
function renderQuestion(){
  const obj = currentQuestions[currentIndex];
  qEl.innerText = `(${currentIndex+1}/${currentQuestions.length}) ` + obj.q;
  // build option buttons
  optsEl.innerHTML = "";
  obj.o.forEach(opt=>{
    const b = document.createElement("button");
    b.className="optBtn";
    b.textContent = opt;
    b.onclick = ()=> selectOption(opt);
    optsEl.appendChild(b);
  });
  progressEl.innerText = `Score: ${currentCorrect}  —  Question ${currentIndex+1} of ${currentQuestions.length}`;
}

// ---------- selection ----------
function selectOption(choice){
  const correct = currentQuestions[currentIndex].a;
  if (String(choice) === String(correct)) currentCorrect++;
  currentIndex++;
  if (currentIndex >= currentQuestions.length){
    // show summary and enable finish
    qEl.innerText = `Section complete — you answered ${currentCorrect} / ${currentQuestions.length} correctly.`;
    optsEl.innerHTML = "";
    finishBtn.style.display = "inline-block";
    progressEl.innerText = "Press Finish to collect XP (XP = correct * 15)";
  } else {
    renderQuestion();
  }
}

// ---------- finish logic ----------
function finishGame(){
  const reward = currentCorrect * 15; // Class 10 heavy XP
  pushXP(reward);
  alert(`You earned ${reward} XP for finishing "${currentSectionId}" — Great job!`);
  gameArea.style.display = "none";
  finishBtn.style.display = "none";
  currentQuestions = [];
  currentIndex = 0;
  currentCorrect = 0;
  currentSectionId = null;
}
