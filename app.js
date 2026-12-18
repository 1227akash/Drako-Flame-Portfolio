'use strict';

    // ===== DATA =====
    const MARQUEE_IMAGES = [
      'assets/motion1.mp4',
      'assets/motion2.mp4',
      'assets/motion3.mp4',
      'assets/motion4.mp4',
      'assets/motion5.mp4',
      'assets/motion6.mp4',
      'assets/motion7.mp4',
      'assets/motion8.mp4',
      'assets/motion9.mp4',
      'assets/motion10.mp4',
      'assets/motion11.mp4',
      'assets/motion12.mp4',
      'assets/motion13.mp4',
      'assets/motion14.mp4',
      'assets/motion15.mp4',
      'assets/motion16.mp4',
      'assets/motion17.mp4',
      'assets/motion18.mp4',
      'assets/motion19.mp4',
      'assets/motion20.mp4',
      'assets/motion21.mp4',
    ];

    const SERVICES = [
      { number: '01', name: '3D Modeling', description: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.' },
      { number: '02', name: 'Rendering', description: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.' },
      { number: '03', name: 'Motion Design', description: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.' },
      { number: '04', name: 'Branding', description: 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.' },
      { number: '05', name: 'Web Design', description: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.' },
    ];

    const PROJECTS = [
      {
        number: '01', category: 'Client', name: 'Nextlevel Studio', href: '',
        images: {
          col1: [
            'assets/project1.webp',
            'assets/project2.webp',
          ],
          col2: 'assets/project3.webp',
        },
      },
      {
        number: '02', category: 'Personal', name: 'Aura Brand Identity', href: '',
        images: {
          col1: [
            'assets/project4.webp',
            'assets/project5.webp',
          ],
          col2: 'assets/project6.webp',
        },
      },
      {
        number: '03', category: 'Client', name: 'Solaris Digital', href: '',
        images: {
          col1: [
            'assets/project7.webp',
            'assets/project8.webp',
          ],
          col2: 'assets/project9.webp',
        },
      },
    ];

    const ABOUT_TEXT = "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let’s build something incredible together!";

    // ===== RENDER MARQUEE =====
    const row1Images = MARQUEE_IMAGES.slice(0, 11);
    const row2Images = MARQUEE_IMAGES.slice(11);
    const row1El = document.getElementById('marqueeRow1');
    const row2El = document.getElementById('marqueeRow2');

    function createMarqueeTiles(images, container) {
      const tripled = [...images, ...images, ...images];
      tripled.forEach(src => {
        const div = document.createElement('div');
        div.className = 'marquee-tile';
        const video = document.createElement('video');
        video.muted = true;
        video.loop = video.playsInline = true;
        video.preload = 'none';
        video.dataset.src = src;
        div.append(video);
        mediaObserver.observe(video);
        container.appendChild(div);
      });
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    // Animated backlight, flame turbulence and rising sparks behind the portrait.
    (function dragonFire(){
      const canvas=document.querySelector('#fire');
      const c=canvas.getContext('2d');
      if(!c)return;
      const layer=document.createElement('canvas');
      const w=layer.width=416,h=layer.height=288;
      const g=layer.getContext('2d'), pixels=g.createImageData(w,h);
      const noise=new Float32Array(256*256);
      for(let i=0;i<noise.length;i++)noise[i]=Math.random();
      function sample(x,y){
        const ix=Math.floor(x),iy=Math.floor(y);
        let a=x-ix,b=y-iy;
        a*=a*(3-2*a); b*=b*(3-2*b);
        const l=ix&255,r=(ix+1)&255,u=(iy&255)<<8,v=((iy+1)&255)<<8;
        return (noise[u+l]*(1-a)+noise[u+r]*a)*(1-b)+(noise[v+l]*(1-a)+noise[v+r]*a)*b;
      }
      const sparks=Array.from({length:78},(_,i)=>({
        side:i%2?1:-1, seed:Math.random(),speed:.18+Math.random()*.28,
        radius:100+Math.random()*169, size:.6+Math.random()*1.65
      }));
      const field=[];
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const x=i*2-w,y=j*2;
        if(y<58||y>550||Math.abs(x)>388||Math.abs(x)<70)continue;
        const z=(y-353)/197;
        const radial=Math.hypot(x/282,z);
        if(radial<.49||radial>1.69)continue;
        const u=(1.06-radial)*2.2;
        field.push([4*(j*w+i),x,y,u,Math.min(1,(550-y)/66,(y-58)/105,(388-Math.abs(x))/65)]);
      }
      function draw(t){
        const buf=pixels.data;
        for(let i=0;i<field.length;i++){
          const f=field[i],k=f[0],x=f[1],y=f[2];
          const drift=sample(x*.012,y*.009+t*1.32);
          const a=x+(drift-.5)*91+Math.sign(x)*(y-350)*.19;
          const b=y+t*117;
          const n=sample(a*.028,b*.012)*.57+sample(a*.057,b*.021+t*.42)*.29+sample(a*.119,b*.05)*.14;
          const heat=f[3]+(n-.52)*1.32+(drift-.48)*.64;
          buf[k]=255;buf[k+1]=53+heat*255;buf[k+2]=6+Math.max(0,heat-.43)*340;
          buf[k+3]=Math.min(248,Math.max(0,heat+.08)*560)*f[4];
        }
        g.putImageData(pixels,0,0);
        c.setTransform(1,0,0,1,416,0);
        c.clearRect(-416,0,832,576);
        c.drawImage(layer,-416,0,832,576);
        for(const p of sparks){
          const life=(t*p.speed+p.seed)%1;
          const y=486-life*441;
          const x=p.side*(p.radius+life*88+22*Math.sin(7*life+p.seed*38));
          c.globalAlpha=Math.sin(Math.PI*life)*.9;
          c.fillStyle=p.seed>.45?'#ff550b':'#ffad16';
          c.beginPath();c.ellipse(x,y,p.size,p.size*(1.2+p.seed*1.8),p.side*.47,0,Math.PI*2);c.fill();
        }
        c.globalAlpha=1;
      }
      let running=false,visible=false,id=0,last=-100;
      function loop(now){
        if(now-last>=32){draw(now/1000);last=now}
        id=requestAnimationFrame(loop);
      }
      function sync(){
        const play=visible&&!document.hidden&&!reduced.matches;
        if(play===running)return;
        running=play;
        if(play)id=requestAnimationFrame(loop);else cancelAnimationFrame(id);
      }
      new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
      reduced.addEventListener('change',sync);
      document.addEventListener('visibilitychange',sync);
    })();

    const mediaObserver = new IntersectionObserver(entries => {
      for(const {target:v,isIntersecting} of entries){
        if(!isIntersecting){v.pause(); continue}
        if(!v.src){v.preload='auto';v.src=v.dataset.src}
        if(!reduced.matches) v.play().catch(()=>{});
      }
    },{rootMargin:'100px'});
    createMarqueeTiles(row1Images, row1El);
    createMarqueeTiles(row2Images, row2El);

    // ===== RENDER ANIMATED TEXT =====
    const textContainer = document.getElementById('animatedText');
    textContainer.setAttribute('aria-label',ABOUT_TEXT);
    let word = document.createElement('span');
    word.style.whiteSpace='nowrap';
    textContainer.append(word);
    ABOUT_TEXT.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.dataset.index = i;
      const placeholder = document.createElement('span');
      placeholder.className = 'char-placeholder';
      placeholder.textContent = char === ' ' ? ' ' : char;
      const visible = document.createElement('span');
      visible.className = 'char-visible';
      visible.textContent = char === ' ' ? ' ' : char;
      span.appendChild(placeholder);
      span.appendChild(visible);
      if(char===' '){
        textContainer.append(' ');
        word = word.cloneNode(false);
        textContainer.append(word);
      }else word.append(span);
    });


    // Build cards as text and DOM nodes, without parsing editable content as HTML.
    function node(parent, cls, tag='div', label=''){
      const el=document.createElement(tag);
      el.className=cls;
      el.textContent=label;
      parent.append(el);
      return el;
    }
    const servicesList=document.getElementById('servicesList');
    SERVICES.forEach((s,i)=>{
      const wrap=node(servicesList,'service-item-wrap fade-in');
      wrap.dataset.delay=String(i*100);
      if(i)node(wrap,'service-divider');
      const row=node(wrap,'service-item');
      node(row,'service-number','span',s.number);
      const info=node(row,'service-info');
      node(info,'service-name','span',s.name);
      node(info,'service-desc','span',s.description);
    });
    function artwork(path){
      if(!/^assets\/[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g)$/.test(path))throw Error('Invalid artwork path');
      return path;
    }
    function destination(url,fallback){
      try{
        const parsed=new URL(url);
        if(parsed.protocol==='https:'&&!parsed.username&&!parsed.password)return parsed.href;
      }catch{}
      return artwork(fallback);
    }
    const stack=document.getElementById('projectCards');
    PROJECTS.forEach((p,i)=>{
      const card=node(node(stack,'project-card-container'),'project-card');
      card.style.top=i*28+'px';
      card.dataset.projectIndex=String(i);
      const header=node(card,'project-card-header');
      const meta=node(header,'project-card-meta');
      node(meta,'project-card-number','span',p.number);
      const info=node(meta,'project-card-info');
      node(info,'project-card-category','span',p.category);
      node(info,'project-card-name','span',p.name);
      const link=node(header,'live-project-btn','a','Live Project');
      link.href=destination(p.href,p.images.col2);
      link.target='_blank';
      link.rel='noopener noreferrer';
      const grid=node(card,'project-card-images');
      const left=node(grid,'project-card-col1'), right=node(grid,'project-card-col2');
      [...p.images.col1,p.images.col2].forEach((path,j)=>{
        const img=node(j<2?left:right,'','img');
        img.alt=p.name+(j<2?' preview '+(j+1):' main');
        img.loading='lazy';
        img.src=artwork(path);
      });
    });
    // ===== FADE-IN OBSERVER =====
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '50px', threshold: 0 });

    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    // ===== MARQUEE SCROLL =====
    const marqueeSection = document.getElementById('marqueeSection');
    function handleMarqueeScroll() {
      if (!marqueeSection) return;
      const rect = marqueeSection.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrolled = window.scrollY - sectionTop + window.innerHeight;
      const offset = scrolled * 0.3;
      row1El.style.transform = `translateX(${offset - 200 - row1Images.length*432}px)`;
      row2El.style.transform = `translateX(${200 - offset - row2Images.length*432}px)`;
    }

    // ===== ANIMATED TEXT SCROLL =====
    function handleTextScroll() {
      const rect = textContainer.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.8;
      const end = viewH * 0.2;
      const totalHeight = rect.height + (start - end);
      const scrolled = start - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

      const chars = textContainer.querySelectorAll('.char-visible');
      const total = chars.length;
      chars.forEach((charEl, i) => {
        const charProgress = i / total;
        const charStart = Math.max(0, charProgress - 0.1);
        const charEnd = Math.min(1, charProgress + 0.05);
        let opacity;
        if (progress <= charStart) opacity = 0.2;
        else if (progress >= charEnd) opacity = 1;
        else opacity = 0.2 + (0.8 * (progress - charStart) / (charEnd - charStart));
        charEl.style.opacity = opacity;
      });
    }

    // ===== PROJECT CARDS SCALE =====
    const projectsSection = document.getElementById('projects');
    function handleProjectScale() {
      if (!projectsSection) return;
      const rect = projectsSection.getBoundingClientRect();
      const sectionHeight = projectsSection.scrollHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / (sectionHeight - window.innerHeight)));

      const totalCards = PROJECTS.length;
      document.querySelectorAll('.project-card').forEach(card => {
        const index = parseInt(card.dataset.projectIndex, 10);
        const rangeStart = index / totalCards;
        const targetScale = 1 - (totalCards - 1 - index) * 0.03;
        let scale;
        if (progress <= rangeStart) scale = 1;
        else scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
        scale = Math.max(targetScale, Math.min(1, scale));
        card.style.transform = `scale(${scale})`;
      });
    }

    // Eye coordinates are relative to the 740 x 230 region of the portrait.
    const frame = document.querySelector('#magnetWrap');
    const head = document.querySelector('.dragon-head');
    const portrait = head.querySelector('img');
    const eyes = head.querySelector('canvas');
    const ctx = eyes.getContext('2d');
    const sockets = [
      new Path2D('M26 126 Q28 33 121 35 C204 34 276 113 257 202 Q254 206 245 205 C161 215 28 207 26 126Z'),
      new Path2D('M708 126 Q705 33 613 35 C532 34 463 116 481 203 Q483 207 492 206 C572 218 706 210 708 126Z')
    ];
    // Cache the original amber irises. Complete the occluded edges beneath the lids.
    function makeIris(right){
      const tile=document.createElement('canvas');
      tile.width=184; tile.height=198;
      const c=tile.getContext('2d');
      c.beginPath(); c.ellipse(92,99,91,98,0,0,Math.PI*2); c.clip();
      c.fillStyle='#100303'; c.fillRect(0,0,184,198);
      c.save();
      c.beginPath(); c.ellipse(92,99,86,94,0,0,Math.PI*2); c.clip();
      c.drawImage(portrait,358,787,92,195,0,0,92,195);
      c.drawImage(portrait,826,787,92,195,92,0,92,195);
      c.beginPath(); c.ellipse(92,96,54,64,0,0,Math.PI*2); c.clip();
      c.drawImage(portrait,right?729:360,787,184,198,0,0,184,198);
      c.restore();
      const shade=c.createLinearGradient(0,0,0,58);
      shade.addColorStop(0,'#0f0202'); shade.addColorStop(0.6,'#110202ea'); shade.addColorStop(1,'#10000000');
      c.fillStyle=shade;c.fillRect(0,0,184,58);
      return tile;
    }
    let irises,active=false,px=0,py=0,raf=0,last=0;
    let gazeX=0,gazeY=0,yaw=0,pitch=0;
    function paint(x,y){
      ctx.clearRect(0,0,740,230);
      sockets.forEach((path,i)=>{
        const cx=i?593:142;
        ctx.save();ctx.clip(path);
        const white=ctx.createRadialGradient(cx,125,44,cx,122,133);
        white.addColorStop(0,'#fff7ea');white.addColorStop(.71,'#f7d7bc');white.addColorStop(1,'#a14c32');
        ctx.fillStyle=white;ctx.fillRect(0,0,740,230);
        ctx.drawImage(irises[i],cx+(i?-12:12)+x*42-92,14+y*28);
        ctx.lineWidth=5;ctx.strokeStyle='#4a1107';ctx.shadowColor='#400e08';ctx.shadowBlur=18;ctx.shadowOffsetY=6;
        ctx.stroke(path);
        ctx.restore();
      });
    }
    function tick(now){
      raf=0;
      if(!irises || reduced.matches)return;
      const r=frame.getBoundingClientRect();
      const dx=active?px-r.left-r.width/2:0;
      const dy=active?py-r.top-r.height*.615:0;
      const d=Math.hypot(dx,dy,r.width*.24);
      const dt=Math.min(50,now-last); last=now;
      const fast=1-Math.exp(-dt/58),slow=1-Math.exp(-dt/145);
      gazeX+=(dx/d-gazeX)*fast; gazeY+=(dy/d-gazeY)*fast;
      yaw+=(dx/d-yaw)*slow; pitch+=(dy/d-pitch)*slow;
      head.style.transform='perspective(950px) translate3d('+yaw*12+'px,'+pitch*8+'px,0) rotateY('+yaw*12+'deg) rotateX('+(-pitch*9)+'deg) rotateZ('+yaw*3+'deg)';
      paint(gazeX,gazeY);
      if(Math.abs(yaw-dx/d)+Math.abs(pitch-dy/d)>.0008) wake();
    }
    function wake(){if(!raf)raf=requestAnimationFrame(tick)}
    function rest(){active=false;wake()}
    portrait.decode().then(()=>{
      irises=[makeIris(false),makeIris(true)];
      wake();
    }).catch(()=>eyes.hidden=true);
    window.addEventListener('pointermove',e=>{
      px=e.clientX;py=e.clientY;active=true;wake();
    },{passive:true});
    window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')rest()});
    window.addEventListener('pointercancel',rest);
    document.documentElement.addEventListener('pointerleave',rest);
    window.addEventListener('blur',rest);
    window.addEventListener('scroll',()=>{if(active)wake()},{passive:true});
    window.addEventListener('resize',wake);
    reduced.addEventListener('change',()=>{head.style.transform='';rest()});
    let pending=false;
    function update(){
      pending=false;
      if(reduced.matches)return;
      handleMarqueeScroll();
      handleTextScroll();
      handleProjectScale();
    }
    function schedule(){
      if(!pending){ pending=true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.fonts.ready.then(schedule);
    update();
  