/* Keeps the rentals page in step with the To Have & Hold Booqable store.
   The page already holds a saved copy of every piece. This reads the store and
   updates prices, names and photos, adds new pieces, and removes retired ones.
   If the store can't be reached, the saved copy stays up and the page says so. */
(function(){
  "use strict";
  var SHOP="https://to-have-hold.booqableshop.com";
  var HIDE={"reserve-my-day":1};
  var GUESS=[
    ["sea",/sofa|love ?seat|chair|pew|bench|settee|lounge/i],
    ["sig",/sign|seating|welcome|menu|mirror|vinyl/i],
    ["lig",/lantern|candle|candelabra|light|led|neon|letters/i],
    ["flo",/floral|flower|greenery|hydrangea|swag|urn/i],
    ["arch",/\barch|backdrop|fence|altar/i],
    ["bar",/\bbar\b|champagne|dessert|donut|cake|drink/i],
    ["tab",/vase|centerpiece|table|linen|runner|goblet|growler|charger|napkin/i]
  ];
  var status=document.getElementById("status"), none=document.getElementById("none");
  var buttons=[].slice.call(document.querySelectorAll("[data-filter]"));
  var groups=[].slice.call(document.querySelectorAll(".group"));
  var search=document.getElementById("search");
  var filter="all", source="Prices are for one week.";

  function pieces(){ return [].slice.call(document.querySelectorAll(".piece")); }
  function tidy(n){ return n.replace(/\s+/g," ").trim(); }
  function price(cents,label){
    var d=cents/100;
    return "$"+d.toLocaleString("en-US",{minimumFractionDigits:d%1?2:0,maximumFractionDigits:2})+(label?" for "+label.replace(/^1 /,"a "):"");
  }
  function groupFor(name){
    for(var i=0;i<GUESS.length;i++) if(GUESS[i][1].test(name)) return GUESS[i][0];
    return "ext";
  }
  function show(){
    var q=search.value.trim().toLowerCase(), n=0;
    groups.forEach(function(g){
      var any=false, on=filter==="all"||g.id===filter;
      [].forEach.call(g.querySelectorAll(".piece"),function(p){
        var hit=on&&(!q||p.textContent.toLowerCase().indexOf(q)>-1);
        p.hidden=!hit; if(hit){any=true;n++;}
      });
      g.hidden=!any;
    });
    none.hidden=n>0;
    status.textContent=n+(n===1?" piece. ":" pieces. ")+source;
  }
  function pick(id){
    filter=id;
    buttons.forEach(function(b){ b.setAttribute("aria-pressed",String(b.dataset.filter===id)); });
    show();
  }
  function add(a,photo){
    var li=document.createElement("li"); li.className="piece"; li.dataset.slug=a.slug; li.style.setProperty("--r","1");
    var link=document.createElement("a"); link.target="_blank"; link.rel="noopener"; link.href=SHOP+"/products/"+encodeURIComponent(a.slug);
    var img=document.createElement("img"); img.alt=""; img.loading="lazy"; swap(img,li,photo);
    var label=document.createElement("span"); label.className="label";
    var name=document.createElement("span"); name.className="name";
    var cost=document.createElement("span"); cost.className="cost";
    label.append(name,cost); if(photo) link.append(img); link.append(label); li.append(link);
    document.querySelector("#"+groupFor(a.name)+" .wall").prepend(li);
    return li;
  }
  function swap(img,li,url){
    img.addEventListener("load",function(){ if(img.naturalHeight) li.style.setProperty("--r",(img.naturalWidth/img.naturalHeight).toFixed(3)); });
    img.src=url;
  }

  buttons.forEach(function(b){ b.addEventListener("click",function(){
    pick(b.dataset.filter);
    history.replaceState(null,"",filter==="all"?location.pathname:"#"+filter);
  }); });
  search.addEventListener("input",show);
  function fromHash(){ var h=location.hash.slice(1); if(buttons.some(function(b){return b.dataset.filter===h;})) pick(h); }
  addEventListener("hashchange",fromHash);
  show(); fromHash();

  fetch(SHOP+"/api/3/items?include=photo&page[size]=200",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filter:{}})})
  .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
  .then(function(j){
    if(!j.data||!j.data.length) throw new Error("empty");
    var photos={}, live={}, have={};
    (j.included||[]).forEach(function(p){ var a=p.attributes||{}; photos[p.id]=a.large_url||a.original_url||""; });
    pieces().forEach(function(p){ have[p.dataset.slug]=p; });
    j.data.forEach(function(d){
      var a=d.attributes||{};
      if(!a.slug||!a.name||HIDE[a.slug]||a.show_in_store===false) return;
      live[a.slug]=1;
      var url=photos[a.photo_id]||"", li=have[a.slug]||add(a,url);
      li.querySelector(".name").textContent=tidy(a.name);
      if(typeof a.price_each_in_cents==="number") li.querySelector(".cost").textContent=price(a.price_each_in_cents,a.charge_label);
      /* A new photo in the store has a new folder id, so show that one instead of the saved copy. */
      if(li.dataset.photo&&a.photo_id&&li.dataset.photo!==a.photo_id&&url){ li.dataset.photo=a.photo_id; swap(li.querySelector("img"),li,url); }
    });
    /* Only retire pieces when the store sent its whole list. */
    var total=j.meta&&j.meta.total_count;
    if(!total||j.data.length>=total) Object.keys(have).forEach(function(s){ if(!live[s]) have[s].remove(); });
    source="Prices come straight from the rental store.";
    show();
  })
  .catch(function(){ source="These are our most recent saved prices. The store shows the current ones."; show(); });
})();
