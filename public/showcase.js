(function(){
  const $ = (id) => document.getElementById(id);
  const fmtDate = (value) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
  };

  async function tryJSON(url){
    const res = await fetch(url);
    if(!res.ok) throw new Error('Request failed');
    return res.json();
  }

  async function loadPostsData(){
    try {
      const data = await tryJSON('/api/posts?limit=10');
      const items = Array.isArray(data.items) ? data.items : [];
      return items.map(p => ({...p, created: p.created ? new Date(p.created * 1000).toISOString() : p.created}));
    } catch {
      return tryJSON('posts.json');
    }
  }

  async function loadCatalogData(kind){
    try {
      const data = await tryJSON('/api/catalog?kind=' + encodeURIComponent(kind) + '&limit=100');
      if(Array.isArray(data.items) && data.items.length) return data.items.filter(item => item.kind === kind);
    } catch {}
    const items = await tryJSON('catalog.json');
    return items.filter(item => item.kind === kind);
  }

  async function loadProjectsData(){
    try {
      const first = await tryJSON('/api/projects?limit=100');
      if (Array.isArray(first.items) && first.items.length) {
        let items = [...first.items];
        let offset = 100;
        while (first.items && first.items.length === 100 && offset < 1000) {
          const page = await tryJSON('/api/projects?limit=100&offset=' + offset);
          if (!Array.isArray(page.items) || !page.items.length) break;
          items = items.concat(page.items);
          if (page.items.length < 100) break;
          offset += 100;
        }
        return items;
      }
    } catch {}
    return tryJSON('projects.json');
  }

  const serviceMeta = {
    'Tile roofing': { icon:'◌', tags:['Clay & concrete','High wind rated','Long lifespan'] },
    'Shingle roofing': { icon:'▤', tags:['Architectural options','Impact-resistant','Design variety'] },
    'Flat roofing': { icon:'▭', tags:['TPO / PVC / Modified','Leak-conscious details','Low maintenance'] },
    'Multifamily roofing': { icon:'▥', tags:['Communities & condos','Scalable planning','Durable systems'] },
    'Combined roofing': { icon:'⬒', tags:['Mixed roof types','Integrated transitions','Optimized fit'] },
    'Roofing with skylights': { icon:'☼', tags:['Natural light','Integrated flashing','Multiple styles'] }
  };

  const designMeta = {
    'Spanish barrel tile': { material:'Clay or concrete barrel profile', colors:['Terracotta','Mission Red','Sand'], benefits:['Timeless Mediterranean curb appeal','Strong heat and UV resistance','Classic South Florida look'] },
    'Concrete tile': { material:'Concrete tile profile', colors:['Tan','Warm beige','Stone gray'], benefits:['Solid profile options','Consistent appearance','Durable long-term roof surface'] },
    'Mediterranean barrel tile': { material:'Mediterranean curved tile', colors:['Burnt clay','Warm earth','Coral'], benefits:['Elegant upscale style','Popular for Florida villas','Bold roofline presence'] },
    'San Antonio color inspiration': { material:'Tile roofing with warm color blend', colors:['San Antonio','Terra blend','Sunset clay'], benefits:['Warm blended palette','Rich character','Pairs well with stucco exteriors'] },
    'Polar White color inspiration': { material:'Reflective light tile finish', colors:['Polar White','Ivory','Cream'], benefits:['Bright clean look','High visual reflectance','Modern coastal aesthetic'] },
    'Charcoal architectural shingle': { material:'Architectural asphalt shingles', colors:['Charcoal','Graphite','Shadow gray'], benefits:['Modern style','Versatile on many homes','Cost-conscious upgrade'] },
    'Warm brown shingle': { material:'Architectural asphalt shingles', colors:['Brown','Weathered wood','Chestnut'], benefits:['Soft earth-toned look','Traditional curb appeal','Pairs with warm façades'] },
    'Slate-gray shingle': { material:'Architectural asphalt shingles', colors:['Slate','Gray','Stone'], benefits:['Contemporary appearance','Works with neutral palettes','Popular residential choice'] },
    'White low-slope roof': { material:'Low-slope membrane roof', colors:['White membrane','Light gray'], benefits:['Clean modern profile','Reflective surface','Appropriate for flat sections'] },
    'Light flat roof': { material:'Low-slope membrane roof', colors:['Light gray','Soft white'], benefits:['Simple low-slope look','Performance-oriented surface','Works with modern forms'] },
    'Tile + flat configuration': { material:'Mixed tile and flat roof system', colors:['Tile + light membrane'], benefits:['Fits complex roof geometry','Balanced function and style','Useful for mixed roof forms'] },
    'Shingle + flat configuration': { material:'Mixed shingle and flat roof system', colors:['Shingle + light membrane'], benefits:['Practical mixed solution','Works with additions and low-slope sections','Flexible property fit'] },
    'Tile roof with skylights': { material:'Tile roofing with skylight integration', colors:['Terracotta','Bronze','Warm clay'], benefits:['Natural light','Architectural interest','Design-focused roof upgrade'] }
  };

  function renderServices(items){
    const root = $('servicesGrid');
    if(!root) return;
    const order = ['service-1','service-2','service-3','service-4','service-5','service-6'];
    const sorted = [...items].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
    root.innerHTML = '';
    for(const item of sorted){
      const meta = serviceMeta[item.title] || { icon:'◆', tags:[item.category, 'Roofing support', 'Consultation'] };
      const article = document.createElement('article');
      article.className = 'service-card glass-card';
      article.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async"/>
        <div class="service-copy">
          <div class="service-title-row"><span class="service-icon">${meta.icon}</span><h3>${item.title}</h3></div>
          <p>${item.body || item.summary}</p>
          <div class="tag-row">${meta.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
        </div>`;
      root.append(article);
    }
  }

  function renderDesignFilters(categories, active){
    const root = $('designFilters');
    if(!root) return;
    root.innerHTML = '';
    ['All', ...categories].forEach(category => {
      const button = document.createElement('button');
      button.className = 'filter-chip' + (category === active ? ' active' : '');
      button.type = 'button';
      button.textContent = category === 'All' ? 'All Designs' : category;
      button.onclick = () => window.__setDesignFilter?.(category);
      root.append(button);
    });
  }

  function renderDesignDetail(item){
    const root = $('designDetail');
    if(!root || !item) return;
    const meta = designMeta[item.title] || { material:item.category, colors:[item.category], benefits:[item.summary] };
    root.innerHTML = `
      <img class="design-detail-image" src="${item.image}" alt="${item.title}"/>
      <p class="eyebrow light">${item.category} design</p>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="detail-grid">
        <div>
          <h4>Material & colors</h4>
          <p>${meta.material}</p>
          <div class="swatches">${meta.colors.map(color => `<span class="swatch-label">${color}</span>`).join('')}</div>
        </div>
        <div>
          <h4>Why choose it</h4>
          <ul>${meta.benefits.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="detail-actions">
        <a class="btn" href="tel:+17543411178">Use this design for my project →</a>
      </div>`;
  }

  function mountDesigns(items){
    const grid = $('designsGrid');
    if(!grid) return;
    let activeFilter = 'All';
    let activeId = items[0]?.id;
    const categories = [...new Set(items.map(item => item.category))];

    function render(){
      renderDesignFilters(categories, activeFilter);
      grid.innerHTML = '';
      const filtered = items.filter(item => activeFilter === 'All' || item.category === activeFilter);
      if (!filtered.find(item => item.id === activeId)) activeId = filtered[0]?.id;
      for(const item of filtered){
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'design-card' + (item.id === activeId ? ' active' : '');
        card.innerHTML = `<img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async"/><span>${item.title}</span>`;
        card.onclick = () => { activeId = item.id; render(); };
        grid.append(card);
      }
      renderDesignDetail(filtered.find(item => item.id === activeId));
    }
    window.__setDesignFilter = (value) => { activeFilter = value; render(); };
    render();
  }

  function mountHistory(records){
    const list = $('historyList');
    const yearPills = $('yearPills');
    if(!list || !yearPills) return;
    const years = [...new Set(records.map(item => item.year))].sort((a,b) => String(b).localeCompare(String(a)));
    let activeYear = years.includes('2025') ? '2025' : years[0];

    function createPill(label){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'year-pill' + (label === activeYear ? ' active' : '');
      b.textContent = label;
      b.onclick = () => { activeYear = label; render(); };
      return b;
    }

    function render(){
      yearPills.innerHTML = '';
      years.forEach(year => yearPills.append(createPill(year)));
      const search = ($('historySearch')?.value || '').toLowerCase().trim();
      const type = $('historyType')?.value || 'All';
      const status = $('historyStatus')?.value || 'All';
      const filtered = records.filter(item => {
        const text = `${item.city} ${item.description} ${item.permit || ''} ${item.category} ${item.status}`.toLowerCase();
        const statusOk = status === 'All' ? true : status === 'Complete' ? ['Complete','Final'].includes(item.status) : !['Complete','Final'].includes(item.status);
        return item.year === activeYear && (!search || text.includes(search)) && (type === 'All' || item.category === type) && statusOk;
      });
      list.innerHTML = '';
      if(!filtered.length){
        list.innerHTML = '<p class="empty-state">No matching records were found for that year and filter combination.</p>';
        return;
      }
      filtered.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'history-item';
        card.innerHTML = `
          <div class="history-marker"><span>${String(index + 1).padStart(2,'0')}</span></div>
          <img src="${item.image}" alt="${item.city} ${item.category} roof reference" loading="lazy" decoding="async"/>
          <div class="history-copy">
            <div class="history-line">
              <h3>${item.city}</h3>
              <span class="status-pill ${/Complete|Final/.test(item.status) ? 'complete' : 'other'}">${item.status}</span>
            </div>
            <p>${item.description}</p>
            <div class="history-meta">
              <span>${item.year}</span>
              <span>${item.category}</span>
              ${item.permit ? `<span>${item.permit}</span>` : '<span>Permit reference unavailable</span>'}
            </div>
            <div class="history-links">
              <a href="tel:+17543411178">Discuss a similar roof →</a>
              ${item.source ? `<a href="${item.source}" target="_blank" rel="noopener">Permit source ↗</a>` : ''}
            </div>
          </div>`;
        list.append(card);
      });
    }

    ['historySearch','historyType','historyStatus'].forEach(id => $(id)?.addEventListener(id === 'historySearch' ? 'input' : 'change', render));
    render();
  }

  function mountHomepage(posts){
    const ticker = $('postTicker');
    const panel = $('postPanel');
    if(!ticker || !panel) return;
    let items = posts.length ? posts : [{ title:'No posts yet', body:'Company posts and roofing articles will appear here when published.', author:'Roofing Quality Consulting, Inc.', role:'system', created:new Date().toISOString() }];
    let index = 0;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = null;

    function panelRender(item){
      $('postMeta').textContent = `${fmtDate(item.created)} • ${item.author || 'Roofing Quality Consulting, Inc.'}`;
      $('postTitle').textContent = item.title;
      $('postBody').innerHTML = (item.body || '').split(/\n+/).map(line => `<p>${line}</p>`).join('');
      panel.classList.add('open');
    }

    function buildTicker(){
      ticker.innerHTML = '';
      const renderItems = items.concat(items.length > 1 ? items : []);
      renderItems.forEach((item, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ticker-item' + (i % items.length === index ? ' active' : '');
        btn.textContent = item.title;
        btn.onclick = () => {
          index = i % items.length;
          updateTicker();
          panelRender(items[index]);
        };
        ticker.append(btn);
      });
    }

    function updateTicker(skipTransition){
      const itemHeight = 72;
      if (skipTransition) ticker.classList.add('no-transition'); else ticker.classList.remove('no-transition');
      ticker.style.transform = `translateY(${-index * itemHeight}px)`;
      [...ticker.children].forEach((child, childIndex) => {
        child.classList.toggle('active', childIndex % items.length === index);
      });
    }

    function step(direction = 1){
      index += direction;
      if(index < 0){ index = items.length - 1; }
      if(index >= items.length){ index = 0; }
      updateTicker();
    }

    function resetTimer(){
      clearInterval(timer);
      if(!paused && items.length > 1){
        timer = setInterval(() => step(1), 3200);
      }
    }

    $('tickerUp')?.addEventListener('click', () => { step(-1); resetTimer(); });
    $('tickerDown')?.addEventListener('click', () => { step(1); resetTimer(); });
    $('tickerViewport')?.addEventListener('mouseenter', () => { paused = true; resetTimer(); });
    $('tickerViewport')?.addEventListener('mouseleave', () => { paused = false; resetTimer(); });
    $('closePanel')?.addEventListener('click', () => panel.classList.remove('open'));

    buildTicker();
    updateTicker(true);
    panelRender(items[0]);
    resetTimer();
  }

  loadPostsData().then(mountHomepage).catch(() => {});
  loadCatalogData('service').then(renderServices).catch(() => {});
  loadCatalogData('design').then(mountDesigns).catch(() => {});
  loadProjectsData().then(mountHistory).catch(() => {
    const list = $('historyList');
    if(list) list.innerHTML = '<p class="empty-state">Could not load current records.</p>';
  });
})();
