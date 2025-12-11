const movies = [
  { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", category: "Hollywood", rating: 8.8, description: "A thief enters dreams to steal secrets." },
  { id: 2, title: "Interstellar", year: 2014, genre: "Sci-Fi", category: "Hollywood", rating: 8.6, description: "A team ventures through a wormhole to save humanity." },
  { id: 3, title: "The Dark Knight", year: 2008, genre: "Action", category: "Hollywood", rating: 9.0, description: "Batman faces the Joker in a psychological war." },
  { id: 4, title: "Avengers: Endgame", year: 2019, genre: "Action", category: "Hollywood", rating: 8.4, description: "Earth’s mightiest heroes assemble for the ultimate battle." },
  { id: 5, title: "Titanic", year: 1997, genre: "Drama", category: "Hollywood", rating: 7.9, description: "A tragic love story aboard the doomed ship." },
  { id: 6, title: "La La Land", year: 2016, genre: "Romance", category: "Hollywood", rating: 8.0, description: "A romance between a musician and an actress." },
  { id: 7, title: "The Shawshank Redemption", year: 1994, genre: "Drama", category: "Hollywood", rating: 9.3, description: "Two imprisoned men form a life-changing friendship." },
  { id: 8, title: "Joker", year: 2019, genre: "Drama", category: "Hollywood", rating: 8.4, description: "An origin story for Gotham's iconic villain." },
  { id: 9, title: "John Wick", year: 2014, genre: "Action", category: "Hollywood", rating: 7.8, description: "A legendary hitman returns from retirement for vengeance." },
  { id: 10, title: "Spider-Man: No Way Home", year: 2021, genre: "Action", category: "Hollywood", rating: 8.1, description: "Spider-Man faces multiverse challenges." },

  { id: 101, title: "3 Idiots", year: 2009, genre: "Comedy", category: "Indian", rating: 8.4, description: "Three engineering students navigate life and pressure." },
  { id: 102, title: "Dangal", year: 2016, genre: "Drama", category: "Indian", rating: 8.5, description: "A father trains daughters to be world-class wrestlers." },
  { id: 103, title: "PK", year: 2014, genre: "Comedy", category: "Indian", rating: 8.1, description: "An alien questions society's beliefs." },
  { id: 104, title: "Gully Boy", year: 2019, genre: "Drama", category: "Indian", rating: 8.0, description: "A rapper rises from Mumbai's streets." },
  { id: 105, title: "Bajrangi Bhaijaan", year: 2015, genre: "Drama", category: "Indian", rating: 8.0, description: "A man's journey to reunite a lost girl with her family." },
  { id: 106, title: "Drishyam (Hindi)", year: 2015, genre: "Thriller", category: "Indian", rating: 8.2, description: "A family man hides the truth to protect his family." },
  { id: 107, title: "Jawan", year: 2023, genre: "Action", category: "Indian", rating: 7.0, description: "A hero battles corruption with style and intensity." },
  { id: 108, title: "Chak De! India", year: 2007, genre: "Sports", category: "Indian", rating: 8.2, description: "A coach leads a women's hockey team to glory." },
  { id: 109, title: "Barfi!", year: 2012, genre: "Romance", category: "Indian", rating: 8.1, description: "A sweet and quirky romantic drama." },
  { id: 110, title: "Kabir Singh", year: 2019, genre: "Drama", category: "Indian", rating: 7.1, description: "A surgeon struggles with love and rage." },

  { id: 121, title: "KGF: Chapter 1", year: 2018, genre: "Action", category: "Indian", rating: 8.2, description: "A rise from poverty to power in the underworld." },
  { id: 122, title: "Kantara", year: 2022, genre: "Action", category: "Indian", rating: 8.2, description: "A folk-tinged action drama." },
  { id: 123, title: "Charlie 777", year: 2022, genre: "Drama", category: "Indian", rating: 7.5, description: "A touching tale of change and travel." },
  { id: 124, title: "KGF: Chapter 2", year: 2022, genre: "Action", category: "Indian", rating: 8.6, description: "The continuation of Rocky's saga." },
  { id: 125, title: "Sarkari Hi. Pra. Shaale", year: 2018, genre: "Comedy", category: "Indian", rating: 7.8, description: "A feel-good school drama." },

  { id: 131, title: "Baahubali: The Beginning", year: 2015, genre: "Action", category: "Indian", rating: 8.1, description: "An epic tale of heroism and kingdoms." },
  { id: 132, title: "Baahubali: The Conclusion", year: 2017, genre: "Action", category: "Indian", rating: 8.2, description: "The epic conclusion to the Baahubali saga." },
  { id: 133, title: "RRR", year: 2022, genre: "Action", category: "Indian", rating: 8.1, description: "An epic tale of friendship and revolution." },
  { id: 134, title: "Arjun Reddy", year: 2017, genre: "Drama", category: "Indian", rating: 7.7, description: "A surgeon struggles with love and self-destruction." },
  { id: 135, title: "Ala Vaikunthapurramuloo", year: 2020, genre: "Comedy", category: "Indian", rating: 7.4, description: "A stylish entertainer with family drama." },

  { id: 141, title: "Premam", year: 2015, genre: "Romance", category: "Indian", rating: 8.1, description: "A coming-of-age romance with heart." },
  { id: 142, title: "Kumbalangi Nights", year: 2019, genre: "Drama", category: "Indian", rating: 8.5, description: "A tender film about family and healing." },
  { id: 143, title: "Uyare", year: 2019, genre: "Drama", category: "Indian", rating: 8.0, description: "A powerful drama following Pallavi's journey of resilience after an acid attack." },
  { id: 144, title: "Lucifer", year: 2019, genre: "Action", category: "Indian", rating: 7.0, description: "A political action entertainer." },
  { id: 145, title: "Bangalore Days", year: 2014, genre: "Drama", category: "Indian", rating: 8.0, description: "A warm film about friends and life." },

  { id: 151, title: "Vikram", year: 2022, genre: "Action", category: "Indian", rating: 8.3, description: "A black-ops squad hunts masked criminals." },
  { id: 152, title: "Kaithi", year: 2019, genre: "Action", category: "Indian", rating: 8.1, description: "A prison-escape style action thriller." },
  { id: 153, title: "Master", year: 2021, genre: "Action", category: "Indian", rating: 7.2, description: "An alcoholic professor faces a deadly criminal." },
  { id: 154, title: "Asuran", year: 2019, genre: "Drama", category: "Indian", rating: 8.4, description: "A rural revenge drama." },
  { id: 155, title: "Theri", year: 2016, genre: "Action", category: "Indian", rating: 7.0, description: "A vigilante action drama." },

  { id: 201, title: "Crash Landing on You", year: 2019, genre: "Romance", category: "K-Drama", rating: 8.5, description: "A cross-border romance that captures hearts." },
  { id: 202, title: "Goblin", year: 2016, genre: "Fantasy", category: "K-Drama", rating: 8.6, description: "A modern fantasy romance with immortal leads." },
  { id: 203, title: "Reply 1988", year: 2015, genre: "Drama", category: "K-Drama", rating: 8.7, description: "Slice-of-life story about family & friends." },
  { id: 204, title: "Itaewon Class", year: 2020, genre: "Drama", category: "K-Drama", rating: 8.2, description: "A story about revenge and entrepreneurship." },
  { id: 205, title: "Vincenzo", year: 2021, genre: "Crime", category: "K-Drama", rating: 8.2, description: "A mafia consigliere returns to Korea." },
  { id: 206, title: "Hotel Del Luna", year: 2019, genre: "Fantasy", category: "K-Drama", rating: 8.0, description: "A beautiful hotel for ghosts." },
  { id: 207, title: "Business Proposal", year: 2022, genre: "Romance", category: "K-Drama", rating: 7.5, description: "A romcom with twists and family drama." },
  { id: 208, title: "Extraordinary Attorney Woo", year: 2022, genre: "Drama", category: "K-Drama", rating: 8.5, description: "A brilliant lawyer with autism solves cases." },
  { id: 209, title: "Descendants of the Sun", year: 2016, genre: "Romance", category: "K-Drama", rating: 8.0, description: "A soldier and doctor romance in a war zone." },
  { id: 210, title: "Sweet Home", year: 2020, genre: "Thriller", category: "K-Drama", rating: 7.6, description: "Neighbors confront monstrous transformations." },

  { id: 301, title: "Your Name", year: 2016, genre: "Animation", category: "Anime", rating: 8.4, description: "Two teens swap bodies across time." },
  { id: 302, title: "Spirited Away", year: 2001, genre: "Animation", category: "Anime", rating: 8.6, description: "A girl navigates a mysterious spirit world." },
  { id: 303, title: "Attack on Titan", year: 2013, genre: "Action", category: "Anime", rating: 8.8, description: "Humanity fights giant creatures called Titans." },
  { id: 304, title: "Demon Slayer: Mugen Train", year: 2020, genre: "Animation", category: "Anime", rating: 8.4, description: "Demon slayers battle aboard a moving train." },
  { id: 305, title: "Naruto Shippuden", year: 2007, genre: "Action", category: "Anime", rating: 8.3, description: "A long-running ninja saga about friendship and growth." },
  { id: 306, title: "My Neighbor Totoro", year: 1988, genre: "Animation", category: "Anime", rating: 8.2, description: "A gentle Studio Ghibli classic about wonder." },
  { id: 307, title: "Jujutsu Kaisen 0", year: 2021, genre: "Action", category: "Anime", rating: 7.9, description: "A dark action film with supernatural curses." },
  { id: 308, title: "One Piece Film: Red", year: 2022, genre: "Adventure", category: "Anime", rating: 7.9, description: "A music-focused One Piece adventure." },
  { id: 309, title: "Weathering With You", year: 2019, genre: "Animation", category: "Anime", rating: 7.5, description: "A boy meets a girl who can control the weather." },
  { id: 310, title: "Haikyuu!!", year: 2014, genre: "Sports", category: "Anime", rating: 8.6, description: "A high-energy volleyball anime about teamwork." }
];

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

const FAV_KEY = 'mist_movie_favs_v3';
let favorites = (function(){ try{ return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } })();
function saveFavs(){ localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); }

function slugify(str){
  return str.toString().toLowerCase()
    .replace(/[’'"]/g,'')
    .replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'');
}

function renderCategorySection(cat) {
  const id = `#cat-${cat.replace(/\s/g,'-')}`;
  const container = document.querySelector(id);
  if (!container) return;
  container.innerHTML = '';
  const list = movies.filter(m => m.category === cat).sort((a,b)=> b.rating - a.rating).slice(0,4);
  list.forEach(m => {
    const localPath = `images/${slugify(m.title)}.jpg`;
    const card = document.createElement('article');
    card.className = 'rounded-xl p-3 card-glass shadow hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer';
    card.innerHTML = `
      <div class="relative overflow-hidden rounded-lg">
        <img data-src="${localPath}" data-loaded="false" alt="${m.title}" loading="lazy" decoding="async" class="w-full h-44 object-cover rounded-lg lazy" />
      </div>
      <div class="mt-3">
        <div class="flex justify-between items-start">
          <h4 class="font-semibold">${m.title}</h4>
          <button data-id="${m.id}" type="button" class="favSmall text-lg bg-transparent border-0">${favorites.includes(m.id)?'★':'☆'}</button>
        </div>
        <p class="text-sm text-slate-500 mt-1">${m.genre} • ⭐ ${m.rating}</p>
      </div>
    `;
    card.addEventListener('click', ()=> {
      sessionStorage.setItem('openMovie', m.id);
      location.href = 'movies.html';
    });
    container.appendChild(card);
  });
  initLazyImages();
  $$('.favSmall').forEach(b => b.onclick = e => { e.stopPropagation(); const id = +e.currentTarget.dataset.id; toggleFav(id); updateFavIcons(); });
}

function renderAllCategorySections(){
  ['Hollywood','Indian','K-Drama','Anime'].forEach(renderCategorySection);
}

function renderMovies(list = movies) {
  const grid = $('#moviesGrid'); if(!grid) return;
  grid.innerHTML = '';
  list.forEach(m => {
    const localPath = `images/${slugify(m.title)}.jpg`;
    const card = document.createElement('article');
    card.className = 'bg-white rounded-xl p-3 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col cursor-default';
    card.innerHTML = `
      <div class="relative overflow-hidden rounded-lg">
        <img data-src="${localPath}" data-loaded="false" alt="${m.title}" loading="lazy" decoding="async" class="w-full h-48 object-cover rounded-lg lazy" />
        <div class="absolute left-3 top-3 bg-white/90 px-2 py-1 rounded text-xs">${m.category}</div>
        <button data-id="${m.id}" type="button" class="favBtn absolute top-3 right-3 bg-white/90 px-2 py-1 rounded text-lg border">${favorites.includes(m.id)?'★':'☆'}</button>
      </div>
      <div class="mt-3 flex-1">
        <h3 class="font-semibold">${m.title} <span class="text-sm text-slate-400">(${m.year})</span></h3>
        <p class="text-sm text-slate-500 mt-1">${m.genre} • ⭐ ${m.rating}</p>
      </div>
      <div class="mt-3 flex gap-2">
        <button data-id="${m.id}" type="button" class="viewBtn px-3 py-1 border rounded text-sm">View</button>
        <button data-id="${m.id}" type="button" class="highlightBtn px-3 py-1 border rounded text-sm">Highlight</button>
      </div>
    `;
    card.addEventListener('click', (e) => { if(e.target.closest('button')) return; showModal(m.id); });
    grid.appendChild(card);
  });

  $$('.viewBtn').forEach(b => b.onclick = e => { e.stopPropagation(); showModal(+e.currentTarget.dataset.id); });
  $$('.highlightBtn').forEach(b => b.onclick = e => { e.stopPropagation(); const el = e.currentTarget.closest('article'); el.classList.toggle('ring-4'); el.classList.toggle('ring-indigo-200'); });
  $$('.favBtn').forEach(b => b.onclick = e => { e.stopPropagation(); const id = +e.currentTarget.dataset.id; toggleFav(id); updateFavIcons(); });
  initLazyImages();
}

function showModal(id) {
  const m = movies.find(x=>x.id===id); if(!m) return;
  const modal = $('#movieModal'); const modalCard = $('#modalCard');
  $('#modalTitle').textContent = `${m.title} (${m.year})`;

  const localPath = `images/${slugify(m.title)}.jpg`;
  $('#modalBody').innerHTML = `
    <div class="md:flex gap-4">
      <img src="${localPath}" alt="${m.title}" class="w-full md:w-48 h-36 object-cover rounded mb-3 md:mb-0" />
      <div>
        <p class="text-sm text-slate-600">${m.category} • ${m.genre} • ⭐ ${m.rating}</p>
        <p class="mt-3 text-slate-700">${m.description}</p>
      </div>
    </div>
  `;
  $('#modalFav').textContent = favorites.includes(id)?'★ Favorited':'★ Favorite';
  $('#modalFav').onclick = ()=>{ toggleFav(id); $('#modalFav').textContent = favorites.includes(id)?'★ Favorited':'★ Favorite'; updateFavIcons(); };
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
  modalCard.classList.remove('modal-closed'); modalCard.classList.add('modal-open');
  $('#modalClose').focus();
}

document.addEventListener('click', (e)=> {
  const modal = $('#movieModal'), modalCard = $('#modalCard');
  if(!modal) return;
  const target = e.target;
  if(target.id==='modalClose' || target.id==='modalClose2'){ closeModal(); }
  if(target===modal){ closeModal(); }
});
function closeModal(){
  const modal = $('#movieModal'), modalCard = $('#modalCard');
  if(!modal) return;
  modalCard.classList.remove('modal-open'); modalCard.classList.add('modal-closed');
  modal.setAttribute('aria-hidden','true');
  setTimeout(()=> modal.classList.add('hidden'), 180);
}

document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

function initLazyImages(){
  const lazyImgs = Array.from(document.querySelectorAll('img.lazy'));
  if(!lazyImgs.length) return;
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        const img = entry.target;
        const ds = img.getAttribute('data-src');
        if (ds) img.src = ds;
        img.onload = ()=> img.setAttribute('data-loaded','true');
        img.onerror = ()=> img.setAttribute('data-loaded','true');
        img.classList.remove('lazy');
        obs.unobserve(img);
      });
    }, { rootMargin: '120px' });
    lazyImgs.forEach(img => io.observe(img));
  } else {
    lazyImgs.forEach(img => { const ds = img.getAttribute('data-src'); if(ds) img.src = ds; img.onload = ()=> img.setAttribute('data-loaded','true'); img.classList.remove('lazy'); });
  }
}

function debounce(fn, wait=250){ let t; return (...args)=>{ clearTimeout(t); t = setTimeout(()=> fn(...args), wait); }; }

function initControls(){
  const search = $('#searchInput'), genre = $('#genreSelect'), catSelect = $('#categorySelect'), chips = $('#genreChips'), clearFavs = $('#clearFavs');
  const viewFavsBtn = $('#viewFavs'), favCountEl = $('#favCount');
  if(!search || !genre || !catSelect) return;

  const uniqueGenres = Array.from(new Set(movies.map(m=>m.genre)));
  ['all', ...uniqueGenres].forEach(g => { const opt = document.createElement('option'); opt.value = (g==='all')?'all':g.toLowerCase(); opt.textContent = (g==='all')? 'All genres' : g; genre.appendChild(opt); });

  const categories = ['All','Hollywood','Indian','K-Drama','Anime'];
  categories.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'px-3 py-1 rounded-full border text-sm bg-white';
    btn.textContent = c;
    btn.setAttribute('type','button');
    btn.onclick = ()=> { catSelect.value = (c==='All')?'all':c.toLowerCase(); applyFilters(); };
    chips.appendChild(btn);
  });

  function refreshFavCount(){ if(!favCountEl) return; favCountEl.textContent = String(favorites.length); }
  refreshFavCount();

  function applyFilters(){
    const q = (search.value||'').trim().toLowerCase();
    const g = genre.value;
    const c = catSelect.value;
    const filtered = movies.filter(m => {
      const matchesQ = !q || m.title.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
      const matchesG = (g==='all') ? true : (m.genre.toLowerCase() === g);
      const matchesC = (c==='all') ? true : (m.category.toLowerCase() === c);
      return matchesQ && matchesG && matchesC;
    });
    renderMovies(filtered);
  }

  search.addEventListener('input', debounce(()=>{ applyFilters(); document.getElementById('clearSearch')?.classList.toggle('hidden', search.value.trim()===''); }, 200));
  genre.addEventListener('change', applyFilters);
  catSelect.addEventListener('change', applyFilters);

  clearFavs?.addEventListener('click', ()=> { if(!confirm('Clear all favorites?')) return; favorites=[]; saveFavs(); updateFavIcons(); refreshFavCount(); });

  let showingFavorites = false;
  viewFavsBtn?.addEventListener('click', () => {
    showingFavorites = !showingFavorites;
    viewFavsBtn.setAttribute('aria-pressed', String(showingFavorites));
    if(showingFavorites){
      const favList = movies.filter(m => favorites.includes(m.id));
      renderMovies(favList);
      viewFavsBtn.classList.add('bg-yellow-500');
    } else {
      catSelect.value='all'; search.value=''; genre.value='all'; renderMovies(movies); viewFavsBtn.classList.remove('bg-yellow-500');
    }
    refreshFavCount();
  });

  const openMovieId = sessionStorage.getItem('openMovie');
  if(openMovieId){ sessionStorage.removeItem('openMovie'); setTimeout(()=> showModal(+openMovieId), 600); }
}

function toggleFav(id){
  if(favorites.includes(id)) favorites = favorites.filter(x=>x!==id);
  else favorites.push(id);
  saveFavs();
  updateFavIcons();
  const favCountEl = document.getElementById('favCount');
  if (favCountEl) favCountEl.textContent = String(favorites.length);
}
function updateFavIcons(){
  $$('.favBtn').forEach(b=>{ const id=+b.dataset.id; b.textContent = favorites.includes(id)?'★':'☆'; b.classList.toggle('text-yellow-400', favorites.includes(id)); });
  $$('.favSmall').forEach(b=>{ const id=+b.dataset.id; b.textContent = favorites.includes(id)?'★':'☆'; b.classList.toggle('text-yellow-400', favorites.includes(id)); });
}

window.addEventListener('DOMContentLoaded', ()=>{
  renderAllCategorySections();
  renderMovies();
  initControls();
  initLazyImages();
  updateFavIcons();
  const favCountEl = document.getElementById('favCount');
  if (favCountEl) favCountEl.textContent = String(favorites.length);
});
