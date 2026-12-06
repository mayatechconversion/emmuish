window.EMM={"brand":"Emmuish","wa":"","items":{"medjool":{"name":"Premium Jumbo Size Medjool Dates","cls":"medjool","img":"medjool-date.webp","packs":{"250 g":899,"500 g":1699,"1 kg":3199}},"mabroom":{"name":"Premium Jumbo Size Mabroom Dates","cls":"mabroom","img":"mabroom-date.webp","packs":{"250 g":699,"500 g":1299,"1 kg":2399}},"ajwa":{"name":"Premium Jumbo Size Ajwa Dates","cls":"ajwa","img":"ajwa-date.webp","packs":{"250 g":749,"500 g":1399,"1 kg":2599}},"safawi":{"name":"Premium Jumbo Size Safawi Dates","cls":"safawi","img":"safawi-date.webp","packs":{"250 g":599,"500 g":1099,"1 kg":1999}},"quartet":{"name":"The Quartet","cls":"quartet","img":"medjool-date.webp","packs":{"1 kg":2499}},"taste":{"name":"First Taste","cls":"taste","img":"mabroom-date.webp","packs":{"200 g":599}}},"o":{"freeDeliveryFrom":999,"deliveryFee":79,"giftWrap":199,"tasteCredit":250,"bulk25":2249,"bulk100":1999}};
(function(){
  var C=window.EMM,KEY='emmuish-bag';
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  var inr=function(n){return '₹'+n.toLocaleString('en-IN')};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

  // Bag, kept only in this browser
  function load(){
    try{var b=JSON.parse(localStorage.getItem(KEY));
      if(b&&Array.isArray(b.items)){b.items=b.items.filter(function(i){return C.items[i.id]&&C.items[i.id].packs[i.pack]&&i.qty>0});return b}
    }catch(e){}
    return {items:[],gift:false,note:''};
  }
  var bag=load();
  function count(){var n=bag.items.reduce(function(a,i){return a+i.qty},0);all('[data-count]').forEach(function(e){e.textContent='('+n+')'});all('[data-badge]').forEach(function(e){e.textContent=n;e.hidden=!n})}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(bag))}catch(e){}count()}
  function add(id,pack,q){
    var f=bag.items.filter(function(i){return i.id===id&&i.pack===pack})[0];
    if(f)f.qty=Math.min(20,f.qty+q);else bag.items.push({id:id,pack:pack,qty:q});
    save();document.dispatchEvent(new Event('emm:added'));
  }
  function totals(){
    var s=bag.items.reduce(function(a,i){return a+C.items[i.id].packs[i.pack]*i.qty},0);
    var g=bag.gift&&s?C.o.giftWrap:0,d=!s||s>=C.o.freeDeliveryFrom?0:C.o.deliveryFee;
    return {s:s,g:g,d:d,t:s+g+d};
  }
  count();
  window.addEventListener('storage',function(){bag=load();count();if($('#bagitems'))draw()});

  all('[data-add]').forEach(function(b){b.addEventListener('click',function(){
    if(b.busy)return;
    var pack=b.dataset.pack,q=1,f=b.closest('form');
    if(f){var r=$('[name=pack]:checked',f);if(r)pack=r.value;q=+$('output',f).textContent}
    add(b.dataset.add,pack,q);
    var o=b.textContent;b.busy=1;b.textContent='Added';
    setTimeout(function(){b.busy=0;if(b.textContent==='Added')b.textContent=b.dataset.label||o},1400);
  })});

  // Lazy photos: fade in once loaded
  all('img[loading=lazy]').forEach(function(m){
    if(m.complete&&m.naturalWidth)return;
    m.classList.add('wait');
    var ok=function(){m.classList.remove('wait')};m.addEventListener('load',ok);m.addEventListener('error',ok);
  });
  // Homepage photos 2 to 4 load on hover, focus or tap, or quietly once the page is idle
  function wake(s){var m=s&&$('img[data-src]',s);if(m){m.src=m.dataset.src;m.removeAttribute('data-src')}}
  window.addEventListener('load',function(){setTimeout(function(){all('.slide').forEach(wake)},2500)});

  // Homepage date picker
  var picks=all('.pick button'),slides=all('.slide'),h=$('#hadd');
  picks.forEach(function(b,i){['pointerenter','focus'].forEach(function(v){b.addEventListener(v,function(){wake(slides[i])})});b.addEventListener('click',function(){
    picks.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);slides[j].classList.toggle('on',i===j)});
    var ln=$('#line');ln.textContent='';ln.appendChild(el('b','',b.dataset.f));ln.appendChild(document.createTextNode(' '+b.dataset.l));wake(slides[i]);
    h.dataset.add=b.dataset.id;h.dataset.label='Add '+b.dataset.n+', '+inr(C.items[b.dataset.id].packs['250 g']);h.textContent=h.dataset.label;
    $('#hsee').href=b.dataset.id+'.html';
  })});

  // Product form
  var pf=$('#pform');
  if(pf){
    var n=1,out=$('output',pf);
    all('#pform .qty button').forEach(function(b){b.onclick=function(){n=Math.max(1,Math.min(20,n+(+b.dataset.d)));out.textContent=n}});
    var sync=function(r){all('#amt,[data-amt]').forEach(function(e){e.textContent=inr(+r.dataset.p)});$('#per').textContent=r.dataset.u;all('[data-net]').forEach(function(e){e.textContent=r.value})};
    all('#pform [name=pack]').forEach(function(r){r.onchange=function(){sync(r)};if(r.checked)sync(r)});
    pf.onsubmit=function(e){e.preventDefault()};
  }

  // Bag page
  var bx=$('#bagitems');
  function drawSum(){
    var t=totals();
    all('[data-s]').forEach(function(e){e.textContent=inr(t.s)});
    all('[data-d]').forEach(function(e){e.textContent=t.d?inr(t.d):'Free'});
    all('[data-g]').forEach(function(e){e.textContent=inr(t.g);e.parentNode.hidden=!t.g});
    all('[data-t]').forEach(function(e){e.textContent=inr(t.t)});
  }
  function step(q,i,k,c,sign,d,label){
    var b=el('button','',sign);b.type='button';b.setAttribute('aria-label',label+' '+c.name);
    b.onclick=function(){
      i.qty=Math.min(20,i.qty+d);if(i.qty<1)bag.items.splice(k,1);save();draw();
      var row=bx.querySelectorAll('.item')[k];if(row)row.querySelectorAll('button')[d>0?1:0].focus();
    };q.appendChild(b);
  }
  function draw(){
    bx.textContent='';$('#empty').hidden=!!bag.items.length;$('#full').hidden=!bag.items.length;
    bag.items.forEach(function(i,k){
      var c=C.items[i.id],r=el('li','item '+c.cls),t=el('div','thumb'),m=el('img'),d=el('div'),q=el('div','qty');
      m.src='img/'+c.img;m.alt='';t.appendChild(m);
      d.appendChild(el('h2','',c.name));d.appendChild(el('span','small',i.pack));
      q.setAttribute('role','group');q.setAttribute('aria-label',c.name+' quantity');
      step(q,i,k,c,'−',-1,'One less');q.appendChild(el('output','',i.qty));step(q,i,k,c,'+',1,'One more');
      d.appendChild(q);r.appendChild(t);r.appendChild(d);r.appendChild(el('strong','',inr(c.packs[i.pack]*i.qty)));bx.appendChild(r);
    });
    $('#up').hidden=bag.items.some(function(i){return i.id==='quartet'});
    drawSum();
  }
  if(bx){
    var g=$('#gift'),nt=$('#note');g.checked=bag.gift;nt.value=bag.note||'';$('#notebox').hidden=!bag.gift;
    g.onchange=function(){bag.gift=g.checked;$('#notebox').hidden=!g.checked;save();drawSum()};
    nt.oninput=function(){bag.note=nt.value;save()};
    draw();
  }

  // Gift card writer
  var cf=$('#cardform');
  if(cf){
    var show=function(){
      $('#pmsg').textContent=$('#cmsg').value||'Your words go here.';
      $('#pto').textContent=$('#cto').value?'Dear '+$('#cto').value+',':'Dear Ayesha,';
      $('#pby').textContent=$('#cby').value?'From '+$('#cby').value:'From Imaan';
    };
    ['#cmsg','#cto','#cby'].forEach(function(k){$(k).addEventListener('input',show)});
    all('.chips button').forEach(function(b){b.onclick=function(){all('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#cmsg').value=b.dataset.m;$('#desk').className='desk '+b.dataset.c;show()}});
    all('[data-choose]').forEach(function(a){a.addEventListener('click',function(){$('[name=g][value='+a.dataset.choose+']',cf).checked=true})});
    cf.onsubmit=function(e){
      e.preventDefault();var r=$('[name=g]:checked',cf);add(r.value,r.dataset.pack,1);bag.gift=true;
      bag.note=[$('#cto').value&&'Dear '+$('#cto').value+',',$('#cmsg').value,$('#cby').value&&'From '+$('#cby').value].filter(Boolean).join(String.fromCharCode(10));save();
      var d=$('#cdone');d.textContent='Wrapped and in your bag, with your card. ';var a=el('a','','See my bag');a.href='bag.html';d.appendChild(a);
    };
    show();
  }

  // Bulk price calculator
  var bn=$('#boxes');
  if(bn){
    var br=$('#boxr'),calc=function(n){
      var q=n>=500,ok=n>=25,each=n>=100?C.o.bulk100:C.o.bulk25,one=C.items.quartet.packs['1 kg']+C.o.giftWrap;
      $('#beach').textContent=q?'Let’s talk':ok?inr(each):'25 or more';
      $('#beachl').textContent=q?'We’ll make a price for you':ok?'per box, gift wrapped':'boxes for these prices';
      $('#bsum').hidden=q||!ok;$('#btot').textContent=inr(each*n);$('#bsave').textContent=inr((one-each)*n);
      var f=$('#qboxes');if(f&&n)f.value=n;
    };
    br.oninput=function(){bn.value=br.value;calc(+br.value)};
    bn.oninput=function(){var n=Math.floor(+bn.value)||0;br.value=n;calc(n)};
    calc(+bn.value);
  }

  // Checkout summary
  var u=$('#cosum');
  if(u){
    if(!bag.items.length)u.appendChild(el('li','small','Your bag is empty.'));
    bag.items.forEach(function(i){var c=C.items[i.id],l=el('li','ln');l.appendChild(el('span','',c.name+', '+i.pack+' × '+i.qty));l.appendChild(el('span','',inr(c.packs[i.pack]*i.qty)));u.appendChild(l)});
    drawSum();
  }

  // Order and gifting forms write a WhatsApp message. They exist only when ordering is open.
  all('form[data-wa]').forEach(function(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var order=f.dataset.wa==='order',er=$('.err',f),box=$('.ready',f.parentNode),L=[(order?'New order for ':'Gifting enquiry for ')+C.brand];
    er.textContent='';
    if(order&&!bag.items.length){er.textContent='Your bag is empty. Add something first.';return}
    if(order){
      bag.items.forEach(function(i){L.push(C.items[i.id].name+', '+i.pack+' x '+i.qty)});
      if(bag.gift)L.push('Gift wrap: yes'+(bag.note?'. Note: '+bag.note:''));
      L.push('Total: '+inr(totals().t));
    }
    [].slice.call(f.elements).forEach(function(x){if(x.name&&x.value)L.push(x.dataset.l+': '+x.value)});
    box.textContent='';box.hidden=false;
    box.appendChild(el('h2','','One last tap'));box.appendChild(el('p','','Your message is ready. Open WhatsApp and press send.'));
    var a=el('a','cta solid','Open WhatsApp');a.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent(L.join('\n'));a.target='_blank';a.rel='noopener';
    box.appendChild(a);box.scrollIntoView({block:'center'});a.focus();
  })});
})();

// Moving light. Reads the creases in a photo and relights them as a lamp travels across.
// Used live on the site and to render the films. Falls back to the plain photo without WebGL2.
window.EMMLight = function (canvas, img) {
  var g = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true, antialias: false });
  if (!g) return null;
  canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  var V = '#version 300 es\nin vec2 p;out vec2 u;void main(){u=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}';
  var F = '#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 s;uniform vec3 l;' +
    'float h(vec2 q,float m){return dot(textureLod(t,q,m).rgb,vec3(.3,.59,.11));}' +
    'vec2 d(float m,float r){vec2 e=r/s;return vec2(h(u+vec2(e.x,0),m)-h(u-vec2(e.x,0),m),h(u+vec2(0,e.y),m)-h(u-vec2(0,e.y),m));}' +
    'void main(){vec4 c=texture(t,u);if(c.a<.004){o=vec4(0);return;}' +
    'vec3 n=normalize(vec3(-(d(1.2,1.6)*2.2+d(3.,5.)*2.6),1.));' +
    'vec2 v=(l.xy-u)*vec2(1.,s.y/s.x);float f=1./(1.+9.*dot(v,v));' +
    'vec3 L=normalize(vec3(v,.28));vec3 H=normalize(L+vec3(0,0,1));' +
    'float k=1.-smoothstep(.34,.6,h(u,4.));' +                       // the dates shine, the gloves do not
    'float q=pow(max(dot(n,H),0.),30.)*f*k*l.z;' +
    'vec3 b=c.rgb*(mix(.88,.66,k)+mix(.3,.8,k)*max(dot(n,L),0.)*f*l.z);' +
    'o=vec4(min(b+vec3(1.,.83,.62)*q*.42*c.a,vec3(c.a)),c.a);}';
  function sh(type, src) { var x = g.createShader(type); g.shaderSource(x, src); g.compileShader(x); return x; }
  var P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, V)); g.attachShader(P, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(P);
  if (!g.getProgramParameter(P, g.LINK_STATUS)) return null;
  g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW);
  var a = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
  g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  g.uniform2f(g.getUniformLocation(P, 's'), canvas.width, canvas.height);
  var U = g.getUniformLocation(P, 'l');
  g.viewport(0, 0, canvas.width, canvas.height);
  return function (x, y, power) { g.uniform3f(U, x, y, power == null ? 1 : power); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
};

// App feel, films and the live light
(function () {
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); }, $ = function (s) { return document.querySelector(s); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, save = navigator.connection && navigator.connection.saveData;

  // Toast after adding
  var t = $('.toast'), timer;
  document.addEventListener('emm:added', function () { if (!t) return; t.firstChild.textContent = 'Added to your bag'; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('on'); }, 3200); });

  // Sticky buy bar presses the real button on the page
  all('[data-press]').forEach(function (b) { b.onclick = function () { $(b.dataset.press).click(); }; });

  // Back arrow returns to where you were
  all('.back').forEach(function (a) { a.onclick = function (e) { if (history.length > 1 && document.referrer.indexOf(location.origin) === 0) { e.preventDefault(); history.back(); } }; });

  // Swipe between dates on the homepage
  var hero = $('.hero'), sx = null, sy;
  if (hero) {
    hero.addEventListener('touchstart', function (e) { sx = e.target.closest('button,a,summary') ? null : e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      var p = all('.pick button'), i = p.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; }); p[(i + (dx < 0 ? 1 : 3)) % 4].click();
    }, { passive: true });
  }

  // Films load only when near the screen, and pause when they leave it
  all('.reel').forEach(function (r) {
    var v = r.querySelector('video'), b = r.querySelector('button'), own = still || save, ready;
    function load() { if (ready) return; ready = 1; v.src = r.dataset.tall && matchMedia('(max-width:859px) and (orientation:portrait)').matches ? r.dataset.tall : r.dataset.wide; }
    function mark() { r.classList.toggle('paused', v.paused); b.setAttribute('aria-label', v.paused ? 'Play film' : 'Pause film'); }
    function play() { load(); var p = v.play(); if (p) p.catch(function () { mark(); }); }
    v.poster = r.dataset.tall && matchMedia('(max-width:859px) and (orientation:portrait)').matches ? r.dataset.tall.replace('.mp4', '.webp') : r.dataset.wide.replace('.mp4', '.webp');
    v.onplay = v.onpause = mark; mark();
    b.onclick = function () { if (v.paused) { own = false; play(); } else { own = true; v.pause(); } };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (!own) play(); } else if (!v.paused) v.pause(); }, { threshold: .25 }).observe(r);
  });

  // Live light: a lamp drifts across the date, and follows the mouse on a computer
  if (save || !window.EMMLight) return; // with animations off, the light moves only when the mouse does
  var lamps = [], px = null, py, seen = true;
  var spots = { 'medjool-hand': [.52, .45], 'mabroom-hand': [.55, .5], 'ajwa-hand': [.37, .4], 'safawi-date': [.5, .5] };
  function lamp(m) {
    if (m.lamp || !m.naturalWidth) return; m.lamp = 1;
    var c = document.createElement('canvas'), draw; c.className = m.className + ' lamp'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = m.style.cssText;
    try { draw = EMMLight(c, m); } catch (e) {} if (!draw) return;
    var s = spots[(m.currentSrc.match(/([\w-]+)\.webp/) || [])[1]] || [.5, .45]; draw(s[0] - .2, s[1] - .1, 1.1);
    c.addEventListener('webglcontextlost', function () { m.classList.remove('lit'); c.remove(); lamps = lamps.filter(function (l) { return l.c !== c; }); });
    m.after(c); m.classList.add('lit'); lamps.push({ c: c, m: m, s: s, draw: draw, x: s[0], y: s[1], solo: m.classList.contains('solo') });
  }
  all('.slide img,.stage>img').forEach(function (m) { if (m.complete && m.naturalWidth) lamp(m); else m.addEventListener('load', function () { lamp(m); }); });
  var box = $('.hero,.stage'); if (!box) return;
  if (matchMedia('(hover:hover)').matches) { box.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }); box.addEventListener('pointerleave', function () { px = null; }); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(box);
  var last = 0;
  requestAnimationFrame(function tick(now) {
    requestAnimationFrame(tick); if (!seen || document.hidden || now - last < 32) return; last = now;
    lamps.forEach(function (l) {
      var sl = l.m.closest('.slide'); if (sl && !sl.classList.contains('on') || still && px === null) return;
      var a = now / 2400, x = l.s[0] + Math.cos(a) * (l.solo ? .42 : .24), y = l.s[1] - (l.solo ? .08 : .1) + Math.sin(a) * (l.solo ? .3 : .05);
      if (px !== null) { var r = l.c.getBoundingClientRect(); x = (px - r.left) / r.width; y = (py - r.top) / r.height; }
      l.x += (x - l.x) * .09; l.y += (y - l.y) * .09; l.draw(l.x, l.y, 1.05);
    });
  });
})();
