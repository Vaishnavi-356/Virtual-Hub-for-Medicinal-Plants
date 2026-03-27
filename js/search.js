var searchInput  = document.querySelector('#searchInput');
var resultsGrid  = document.querySelector('#resultsGrid');
var searchCount  = document.querySelector('#searchCount');
var pillButtons  = document.querySelectorAll('.pill');
var emptyState   = document.querySelector('#emptyState');
var currentQuery    = '';
var currentCategory = 'all';
var debounceTimer;

if (searchInput) {
  searchInput.addEventListener('input', function(e) {
    currentQuery = e.target.value.trim();
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runSearch, 320);
  });
}

pillButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {
    pillButtons.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentCategory = btn.dataset.category || 'all';
    runSearch();
  });
});

function runSearch() {
  showSkeleton();
  var filters = currentCategory !== 'all' ? { category: currentCategory } : {};
  searchPlants(currentQuery, filters).then(renderResults).catch(showError);
}

function renderResults(plants) {
  if (!resultsGrid) return;
  if (!plants || !plants.length) {
    resultsGrid.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    if (searchCount) searchCount.innerHTML = 'No results found';
    return;
  }
  if (emptyState) emptyState.style.display = 'none';
  if (searchCount) searchCount.innerHTML = 'Found <strong>' + plants.length + '</strong> plant' + (plants.length !== 1 ? 's' : '');
  resultsGrid.innerHTML = plants.map(function(plant, i) {
    var tags = (plant.tags || []).slice(0,3).map(function(t) {
      return '<span class="plant-card__tag">' + t + '</span>';
    }).join('');
    return '<a href="plant-detail.html?id=' + plant._id + '" class="plant-card animate-cardReveal" style="animation-delay:' + (i * 0.08) + 's">' +
      '<div class="plant-card__img-wrap">' +
        '<img class="plant-card__img" src="' + (plant.imageUrl || '../assets/images/placeholder.jpg') + '" alt="' + plant.commonName + '" loading="lazy">' +
        '<span class="plant-card__badge">' + (plant.category || 'Plant') + '</span>' +
      '</div>' +
      '<div class="plant-card__body">' +
        '<div class="plant-card__name">' + plant.commonName + '</div>' +
        '<div class="plant-card__sci">'  + plant.scientificName + '</div>' +
        '<div class="plant-card__tags">' + tags + '</div>' +
      '</div>' +
    '</a>';
  }).join('');
}

function showSkeleton() {
  if (!resultsGrid) return;
  var s = '<div class="plant-card" style="pointer-events:none">' +
    '<div style="height:220px;background:var(--surface-2);animation:borderGlow 1.5s ease infinite"></div>' +
    '<div style="padding:var(--space-lg)">' +
      '<div style="height:18px;background:var(--surface-2);border-radius:4px;margin-bottom:8px"></div>' +
      '<div style="height:13px;background:var(--surface-2);border-radius:4px;width:60%"></div>' +
    '</div></div>';
  resultsGrid.innerHTML = Array(6).fill(s).join('');
}

function showError() {
  if (resultsGrid) resultsGrid.innerHTML =
    '<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--muted)">⚠️ Could not load plants. Please connect the backend.</div>';
}

getAllPlants(1, 12).then(renderResults).catch(showError);var si=document.querySelector('#searchInput'),rg=document.querySelector('#resultsGrid'),sc=document.querySelector('#searchCount'),es=document.querySelector('#emptyState'),pb=document.querySelectorAll('.pill'),cc='all',timer;
if(si)si.addEventListener('input',function(e){clearTimeout(timer);timer=setTimeout(function(){run(e.target.value.trim());},320);});
pb.forEach(function(b){b.addEventListener('click',function(){pb.forEach(function(x){x.classList.remove('active');});b.classList.add('active');cc=b.dataset.category||'all';run(si?si.value.trim():'');});});
function run(q){skel();searchPlants(q,cc!=='all'?{category:cc}:{}).then(render).catch(err);}
function render(pl){
  if(!rg)return;
  if(!pl||!pl.length){rg.innerHTML='';if(es)es.style.display='block';if(sc)sc.innerHTML='No results';return;}
  if(es)es.style.display='none';
  if(sc)sc.innerHTML='Found <strong>'+pl.length+'</strong> plant'+(pl.length!==1?'s':'');
  rg.innerHTML=pl.map(function(p,i){
    var t=(p.tags||[]).slice(0,3).map(function(x){return '<span>'+x+'</span>';}).join('');
    return '<a href="plant-detail.html?id='+p._id+'" class="plant-showcase-card anim-cardReveal d'+Math.min(i+1,6)+'">'+
      '<div class="plant-showcase-card__img-wrap"><img class="plant-showcase-card__img" src="'+(p.imageUrl||'../assets/images/placeholder.jpg')+'" alt="'+p.commonName+'" loading="lazy"><div class="plant-showcase-card__overlay"></div><span class="plant-showcase-card__cat">'+(p.category||'Plant')+'</span></div>'+
      '<div class="plant-showcase-card__body"><div class="plant-showcase-card__name">'+p.commonName+'</div><div class="plant-showcase-card__sci">'+p.scientificName+'</div><div class="plant-showcase-card__tags">'+t+'</div></div></a>';
  }).join('');
}
function skel(){if(!rg)return;var s='<div class="plant-showcase-card" style="pointer-events:none"><div style="height:240px;background:var(--surface-2)"></div><div style="padding:var(--s4) var(--s5)"><div style="height:20px;background:var(--surface-2);border-radius:4px;margin-bottom:8px;width:70%"></div><div style="height:14px;background:var(--surface-2);border-radius:4px;width:50%"></div></div></div>';rg.innerHTML=Array(8).fill(s).join('');}
function err(){if(rg)rg.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:80px 0;color:var(--text-muted)">⚠️ Connect backend to load plants.</div>';}
getAllPlants(1,12).then(render).catch(err);