(() => {
  const $ = id => document.getElementById(id);
  const day = 86400000;
  const zone = 'America/Detroit';
  const local = new Intl.DateTimeFormat('en-US', {
    timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
  });
  const calendar = new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric'});
  const label = stamp => calendar.format(stamp);
  const stamp = iso => Date.parse(iso + 'T00:00:00Z');
  // Calendar arithmetic uses UTC day numbers. Convert each deadline separately
  // so the live clocks account for daylight saving in Michigan.
  function wall(ms) {
    const p = Object.fromEntries(local.formatToParts(ms).map(x => [x.type,x.value]));
    return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);
  }
  function eastern(date) {
    let ms = date;
    for (let i=0;i<2;i++) ms += date-wall(ms);
    return ms;
  }
  const target = eastern(stamp('2030-04-30'));
  const terms = [];
  for (const {year,fall,winter,estimated=false} of window.MICHIGAN_YEARS) {
    for (const season of ['Fall','Winter']) {
      const win = season === 'Winter';
      const y = year + Number(win);
      const [start,holiday,recess,special,last,exam,end,ceremony] =
        (win ? winter : fall).map(d => d && stamp(y+'-'+d));
      const events = [];
      const add = (name,from,to=from,noon=false) => {
        const range = label(from) + (to===from ? '' : ' – '+label(to));
        events.push({name, date:range+(noon?' · noon start':''), start:eastern(from+(noon?day/2:0)), end:eastern(to+day)});
      };
      add('First day of classes',start);
      add(win?'MLK Day · No regular classes':'Labor Day',holiday);
      if (win) {
        add('Spring break',recess,recess+8*day,true);
        add('Classes resume',recess+9*day);
        if (special) add('Honors Convocation',special);
      } else {
        add('Fall study break',recess,recess+day);
        add('Thanksgiving recess',special,special+2*day);
      }
      add('Last day of classes',last);
      add(win?'Study day':'Study days',last+day,exam-day);
      if (win) {
        add('Final exams',exam,exam+day);
        add('Study weekend',exam+2*day,exam+3*day);
        add('Final exams resume',exam+4*day,end);
        if (ceremony) add('Commencement activities',end,ceremony);
      } else {
        add('Final exams',exam,exam+4*day);
        add('Last day of finals',end);
      }
      const classes = [];
      for (let d=start;d<=last;d+=day) {
        const weekday = new Date(d).getUTCDay();
        if (!weekday || weekday===6 || d===holiday) continue;
        if (d>=recess && d<recess+(win?9:2)*day) continue;
        if (!win && d>=special && d<special+3*day) continue;
        classes.push(d);
      }
      terms.push({name:season+' '+y,estimated,events,classes,start:eastern(start),end:eastern(end+day),
        range:label(start)+' – '+label(end)+', '+y});
    }
  }
  const start = terms[0].start;
  const pct = (now,a,b) => Math.max(0,Math.min(100,100*(now-a)/(b-a)));
  const pad = n => String(n).padStart(2,'0');
  function clock(ms) {
    const s = Math.max(0,Math.ceil(ms/1000));
    return [Math.floor(s/86400).toLocaleString('en-US'),pad(Math.floor(s/3600)%24),pad(Math.floor(s/60)%60),pad(s%60)];
  }
  const write = (id,value) => {
    if ($(id).textContent !== value) $(id).textContent = value;
  };
  const select = $('terms');
  const defaultIndex = now => {
    // Start on the requested winter term, then advance after each finals period.
    const index = terms.findIndex((term,i) => i>=1 && term.end>now);
    return index<0 ? terms.length-1 : index;
  };
  let index = defaultIndex(Date.now());
  let pinned = null, showPast = false, lastUpdate = '', manual = false;
  terms.forEach((term,i) => select.add(new Option(term.name+(term.estimated?' · Est.':''),i)));
  function choose(i) {
    index=i;
    manual=true;
    pinned=null;
    showPast=false;
    tick(true);
  }
  select.onchange = () => choose(+select.value);
  $('auto').onclick = () => { pinned=null;tick(true); };
  $('past').onclick = () => { showPast=!showPast;tick(true); };
  const yearCards = ['First year','Sophomore','Junior','Senior'].map((name,i) => {
    const button = document.createElement('button');
    button.innerHTML = '<span>'+name+'</span><strong>'+(2026+i)+'–'+(27+i)+'</strong><progress max="100" aria-label="'+name+' progress"></progress><small></small>';
    button.onclick = () => {
      const fall = i*2;
      choose(Date.now()<terms[fall].end ? fall : fall+1);
      select.focus({preventScroll:true});
      select.scrollIntoView({block:'center'});
    };
    $('year-grid').append(button);
    return button;
  });
  function renderTerm(now,today,term,focus) {
    select.value=String(index);
    write('term-name',term.name);
    write('range',term.range);
    write('status',term.estimated?'Estimated':'U-M dates');
    const percent=pct(now,term.start,term.end);
    $('semester').value=percent;
    write('term-value',percent.toFixed(1)+'%');
    const count=term.classes.filter(d=>d<today).length;
    write('class-value',count+' / '+term.classes.length);
    const left=term.classes.length-count;
    write('class-left',left ? left+' class day'+(left===1?'':'s')+' left before study days.' : 'Classes finished for this term.');
    $('day-map').replaceChildren(...term.classes.map(d=>{
      const tile=document.createElement('i');
      tile.className=d<today?'done':d===today?'today':'';
      tile.title=label(d);
      return tile;
    }));
    const finished=term.events.every(e=>now>=e.end);
    $('past').hidden=finished || now<term.events[0].end;
    $('past').setAttribute('aria-expanded',String(showPast));
    write('past',showPast?'Hide past':'Show past');
    $('events').replaceChildren();
    for (const event of term.events) {
      const past=now>=event.end;
      if (past && !showPast && !finished) continue;
      const button=document.createElement('button');
      button.disabled=past;
      button.setAttribute('aria-pressed',String(event===focus));
      const info=document.createElement('span');
      info.textContent=event.name;
      const date=document.createElement('small');
      date.textContent=event.date;
      info.append(date);
      const badge=document.createElement('b');
      const days=(Math.floor(wall(event.start)/day)*day-today)/day;
      badge.textContent=past?'Done':now>=event.start?'Now':days===0?'Today':days===1?'Tomorrow':days+' days';
      button.append(info,badge);
      button.onclick=()=>{
        pinned=event===pinned?null:event;
        tick(true);
        const selected=$('events').querySelector('[aria-pressed=true]');
        selected?.focus({preventScroll:true});
        if (matchMedia('(max-width: 780px)').matches) $('focus-label').scrollIntoView({block:'center'});
      };
      $('events').append(button);
    }
    yearCards.forEach((card,i)=>{
      const from=terms[i*2], to=terms[i*2+1];
      const progress=pct(now,from.start,i===3?target:to.end);
      card.querySelector('progress').value=progress;
      card.querySelector('small').textContent=progress.toFixed(1)+'%'+(from.estimated?' · Estimated':'');
      card.setAttribute('aria-pressed',String(Math.floor(index/2)===i));
    });
  }

  function tick(force=false) {
    const now=Date.now(), here=wall(now), today=Math.floor(here/day)*day;
    if (!manual) index=defaultIndex(now);
    const term=terms[index];
    if (pinned && now>=pinned.end) pinned=null;
    const focus=pinned || term.events.find(e=>now<e.end);
    const live=focus && now>=focus.start;
    const state=[index,today,focus?.start,live,Math.floor(now/60000)].join();
    if (force || state!==lastUpdate) {
      renderTerm(now,today,term,focus);
      lastUpdate=state;
      const h=new Date(here).getUTCHours(), m=new Date(here).getUTCMinutes();
      write('local',(h%12||12)+':'+pad(m)+(h>=12?' PM':' AM'));
      $('minute-hand').setAttribute('transform','rotate('+6*m+')');
      $('hour-hand').setAttribute('transform','rotate('+(30*h+.5*m)+')');
    }
    const elapsed=pct(now,start,target);
    $('degree').value=elapsed;
    write('percent',elapsed.toFixed(4)+'% elapsed');
    write('target',now>=target?'Congratulations, Class of 2030!':'Until graduation · Estimated April 30, 2030');
    clock(target-now).forEach((v,i)=>write(['days','hours','minutes','seconds'][i],v));
    $('auto').hidden=!pinned;
    write('focus-label',!focus?'Complete':live?'Happening now':pinned?'Selected date':'Up next');
    write('focus-name',focus?.name || term.name);
    write('focus-date',focus?focus.date+(term.estimated?' · Estimated':''):'This semester has ended.');
    const [d,h,m,s]=clock(focus?(live?focus.end:focus.start)-now:0);
    write('remaining',focus?(live?'Ends in ':'')+d+'d '+h+'h '+m+'m '+s+'s':'');
  }
  $('stars').innerHTML=Array.from({length:48},(_,i)=>'<circle cx="'+(i*113%431)+'" cy="'+(i*i*17%270)+'" r="'+(.6+i%4*.3)+'"/>').join('');
  tick();
  setInterval(tick,1000);
  document.addEventListener('visibilitychange',()=>tick(true));
})();
