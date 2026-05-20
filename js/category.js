/* Monarch Menswear - Dynamic Category & Search Controller */

document.addEventListener('DOMContentLoaded', () => {
    initCategoryPage();
});

function initCategoryPage() {
    const gridContainer = document.querySelector('#categoryGrid');
    if (!gridContainer) return; // Only execute on the category.html page

    // 1. Parse URL Query Parameters
    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';
    let searchQuery = params.get('search') || '';

    // 2. DOM Elements for Filters
    const categoryTitle = document.querySelector('#categoryTitle');
    const categoryDesc = document.querySelector('#categoryDesc');
    const categoryLinks = document.querySelectorAll('.filter-nav-link');
    const sortSelect = document.querySelector('#sortSelect');
    const searchInput = document.querySelector('#categorySearchInput');
    const searchBtn = document.querySelector('#categorySearchBtn');

    // 3. Category descriptions mapping
    const categoryMeta = {
        'all': {
            title: "所有尊榮服飾",
            desc: "探索 Monarch 全系列商品，從高級剪裁正裝到舒適切性休閒便服，融合非凡匠心工藝，專為尊貴士紳打造。"
        },
        'casual': {
            title: "休閒服飾",
            desc: "以極致親膚的面料與現代簡約剪裁，重新定義都市休閒風尚。輕盈、舒適，散發從容自如的雅痞格調。"
        },
        'formal': {
            title: "正式服飾",
            desc: "傳承英式經典剪裁與頂級羊毛織造工藝。不論是尊榮西服還是重磅大衣，皆是您出席高峰會盟與高端晚宴的氣場化身。"
        },
        'jewelry': {
            title: "精緻飾品",
            desc: "精選 925 足銀、天然黑曜石與航太級鈦鋼。大膽冷冽的幾何造型與手工雕刻工藝，點綴紳士腕間指縫的細緻品味。"
        },
        'accessories': {
            title: "風格配件",
            desc: "採用義大利托斯卡尼植鞣革與瑞士精密計時機芯。皮帶、腕錶及偏光墨鏡，是堆疊紳士穿搭層次不可或缺的頂奢細節。"
        },
        'others': {
            title: "其它精品",
            desc: "包含稀有沉香木奢華淡香精沙龍香水，與大容量油蠟牛皮手提旅行箱，為商務差旅與日常生活注入高級感官體驗。"
        }
    };

    // 4. Update Header Title & Description
    function updateHeaderInfo(cat) {
        const meta = categoryMeta[cat] || categoryMeta['all'];
        if (categoryTitle) categoryTitle.textContent = meta.title;
        if (categoryDesc) categoryDesc.textContent = meta.desc;

        // Update document title
        document.title = `${meta.title} | MONARCH MENSWEAR`;
    }

    // 5. Update active filter tab state
    function updateActiveTabState(cat) {
        categoryLinks.forEach(link => {
            const linkCat = link.getAttribute('data-category');
            if (linkCat === cat) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // 6. Primary Render function
    function renderFilteredProducts() {
        if (typeof products === 'undefined') return;

        let filtered = [...products];

        // A. Filter by Category
        if (activeCategory !== 'all') {
            filtered = filtered.filter(p => p.category === activeCategory);
        }

        // B. Filter by Search Query
        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase().trim();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.chn_name.toLowerCase().includes(query) || 
                p.id.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
            
            // Override Title if searching
            if (categoryTitle) {
                categoryTitle.textContent = `搜尋結果: "${searchQuery}"`;
            }
            if (categoryDesc) {
                categoryDesc.textContent = `為您找到 ${filtered.length} 款符合條件的 Monarch 尊榮商品。`;
            }
        } else {
            updateHeaderInfo(activeCategory);
        }

        // C. Sort Products
        const sortBy = sortSelect ? sortSelect.value : 'default';
        if (sortBy === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else {
            // Default: Keep original catalog order
        }

        // D. Output to DOM
        if (filtered.length === 0) {
            gridContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 80px 0; color: var(--color-text-muted);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:16px; opacity:0.5;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <h3 style="font-family: var(--font-serif); color: var(--color-text-primary); margin-bottom:12px;">無符合條件的商品</h3>
                    <p style="font-size:14px; max-width:400px; margin:0 auto;">抱歉，我們目前沒有找到符合條件的商品。請嘗試調整篩選條件或重新搜尋關鍵字。</p>
                </div>
            `;
            return;
        }

        let gridHTML = '';
        filtered.forEach(p => {
            gridHTML += `
                <div class="product-card animate-slide-up" style="animation-delay: 0.1s;">
                    <div class="product-card-img-container">
                        <img src="${p.image}" alt="${p.name}" class="product-card-img" loading="lazy">
                        <div class="product-card-overlay">
                            <a href="product.html?id=${p.id}" class="quick-btn" title="查看商品詳情">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </a>
                            <button class="quick-btn" title="加入購物車" onclick="addToCart('${p.id}', 1, 'M')">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                            </button>
                        </div>
                    </div>
                    <div class="product-card-info">
                        <span class="product-card-sku">${p.id}</span>
                        <span class="product-card-category">${p.category_chn}</span>
                        <h4 class="product-card-title">
                            <a href="product.html?id=${p.id}">${p.chn_name}</a>
                        </h4>
                        <span class="product-card-price">NT$ ${p.price.toLocaleString()}</span>
                    </div>
                </div>
            `;
        });

        gridContainer.innerHTML = gridHTML;
    }

    // 7. Event Listeners Setup
    
    // Category tabs clicked
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-category');
            
            // Update states and push URL state
            activeCategory = cat;
            searchQuery = ''; // Clear search when shifting categories
            if (searchInput) searchInput.value = '';
            
            updateActiveTabState(cat);
            
            // Update URL without full page reload
            const newUrl = `${window.location.pathname}?category=${cat}`;
            window.history.pushState({ category: cat }, '', newUrl);
            
            renderFilteredProducts();
        });
    });

    // Sorting selector changed
    if (sortSelect) {
        sortSelect.addEventListener('change', renderFilteredProducts);
    }

    // Search action (Button & Enter Key)
    function executeSearch() {
        if (!searchInput) return;
        searchQuery = searchInput.value;
        activeCategory = 'all'; // Reset category to search in whole catalog
        updateActiveTabState('all');

        const newUrl = `${window.location.pathname}?category=all&search=${encodeURIComponent(searchQuery)}`;
        window.history.pushState({ search: searchQuery }, '', newUrl);
        
        renderFilteredProducts();
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', executeSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') executeSearch();
        });
        
        // Sync search input with query param
        searchInput.value = searchQuery;
    }

    // 8. Handle Back/Forward browser navigation
    window.addEventListener('popstate', () => {
        const popParams = new URLSearchParams(window.location.search);
        activeCategory = popParams.get('category') || 'all';
        searchQuery = popParams.get('search') || '';
        
        if (searchInput) searchInput.value = searchQuery;
        updateActiveTabState(activeCategory);
        renderFilteredProducts();
    });

    // 9. Initial Execution
    updateActiveTabState(activeCategory);
    renderFilteredProducts();
}
