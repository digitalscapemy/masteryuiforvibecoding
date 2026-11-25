// Auto-fit: every [data-fit] box grows (or shrinks) its text so the content fills the box,
// no big empty gap at the bottom and no overflow. data-fit="1.4" = largest scale allowed.
// Children with position:absolute (a pinned tip / footer) stay put and their space is kept free.
(function(){
  function fit(box){
    var cs = getComputedStyle(box);
    var kids = [].slice.call(box.children);
    var pinned = kids.filter(function(c){ return getComputedStyle(c).position === 'absolute'; });
    var w = box.querySelector(':scope > .fit-in');
    if(!w){
      w = document.createElement('div'); w.className = 'fit-in';
      kids.forEach(function(c){ if(pinned.indexOf(c) < 0) w.appendChild(c); });
      box.insertBefore(w, box.firstChild);
    }
    var padT = parseFloat(cs.paddingTop), padB = parseFloat(cs.paddingBottom);
    var padL = parseFloat(cs.paddingLeft), padR = parseFloat(cs.paddingRight);
    var availH = box.clientHeight - padT - padB;
    pinned.forEach(function(p){ availH = Math.min(availH, p.offsetTop - padT - 20); });
    var availW = box.clientWidth - padL - padR;
    var s = box.getBoundingClientRect().height / box.offsetHeight || 1;   // deck scales the stage
    function ok(k){
      w.style.zoom = k; w.style.width = (availW / k) + 'px';
      return w.getBoundingClientRect().height <= availH * s + .5 && w.scrollWidth <= w.clientWidth + 1;
    }
    var lo = .75, hi = parseFloat(box.dataset.fit) || 1.35;
    var k = hi;
    if(!ok(hi)){
      for(var i = 0; i < 14; i++){ var m = (lo + hi) / 2; if(ok(m)) lo = m; else hi = m; }
      ok(lo); k = lo;
    }
    // what is still empty goes between the items (list points or table rows), not at the bottom
    var left = (availH * s - w.getBoundingClientRect().height) / (s * k);
    var lis = w.querySelectorAll('li'), rows = w.querySelectorAll('tbody tr');
    var items = lis.length > 1 ? lis : rows;
    if(left > 8 && items.length > 1){
      var per = Math.min(48, left / (items === lis ? items.length - 1 : items.length));
      [].forEach.call(items, function(it, j){
        if(items === lis){ if(j < items.length - 1) it.style.marginBottom = (parseFloat(getComputedStyle(it).marginBottom) + per) + 'px'; }
        else [].forEach.call(it.children, function(td){ var c = getComputedStyle(td);
          td.style.paddingTop = (parseFloat(c.paddingTop) + per / 2) + 'px'; td.style.paddingBottom = (parseFloat(c.paddingBottom) + per / 2) + 'px'; });
      });
    }
  }
  function all(){ document.querySelectorAll('[data-fit]').forEach(fit); }
  var css = document.createElement('style');
  css.textContent = '.fit-in{display:flow-root}.fit-in > :last-child,.fit-in > :last-child > li:last-child{margin-bottom:0!important}';
  document.head.appendChild(css);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(all);
})();
