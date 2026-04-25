/* =========================================
   LOGIKA UNTUK TEKS MELAYANG (BUKU.HTML)
   ========================================= */
const quoteContainer = document.getElementById('quoteContainer');
if (quoteContainer) {
    const quoteWords = quoteContainer.innerText.split(' ');
    quoteContainer.innerHTML = ''; 
            
    quoteWords.forEach(word => {
        let span = document.createElement('span');
        span.className = 'fly-word';
        span.innerText = word + ' '; 
        quoteContainer.appendChild(span);
    });
}

function scatterWords() {
    const spans = document.querySelectorAll('.fly-word');
    spans.forEach(span => {
        const tx = (Math.random() - 0.5) * 800; 
        const ty = (Math.random() - 1) * 600 - 100; 
        const rot = (Math.random() - 0.5) * 360; 
        const duration = 1.5 + Math.random() * 1.5; 

        span.style.transition = `all ${duration}s cubic-bezier(0.25, 1, 0.5, 1)`;
        span.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(1.5)`;
        span.style.opacity = '0';
    });
}

function resetWords() {
    const spans = document.querySelectorAll('.fly-word');
    spans.forEach(span => {
        span.style.transition = `all 1s ease-in-out`;
        span.style.transform = `translate(0, 0) rotate(0deg) scale(1)`;
        span.style.opacity = '1';
    });
}

/* =========================================
   LOGIKA UNTUK GAME (INDEX.HTML)
   ========================================= */
let gameInterval;
let clickedHearts = 0; 
const targetHearts = 14; 

const genZSlang = [
    'ILYSM', 'YASS', 'VIBING', 'REAL ONE', 'MAINS', 'PRETTY', 'FR FR', 'LUV U'
];

function startGame() {
    document.getElementById('introContainer').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';
    
    clickedHearts = 0;
    document.getElementById('counterText').innerText = `0 / ${targetHearts} 💖`;
    
    gameInterval = setInterval(createHeart, 500);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'falling-heart';
    heart.style.left = Math.random() * 90 + 'vw';
    const fallDuration = Math.random() * 2.5 + 2.5;
    heart.style.animationDuration = fallDuration + 's';
    
    heart.onclick = function(event) {
        if(!gameInterval) return; 
        shatterHeart(this, event.clientX, event.clientY);
    };

    document.getElementById('gameContainer').appendChild(heart);
    setTimeout(() => {
        if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, fallDuration * 1000);
}

function shatterHeart(element, clickX, clickY) {
    if(element.dataset.clicked) return;
    element.dataset.clicked = "true";
    element.style.display = 'none'; 

    const container = document.getElementById('gameContainer');
    const colors = ['#ff4081', '#ffb6c1', '#d81b60', '#e91e63'];

    for(let i = 0; i < 12; i++) {
        let shard = document.createElement('div');
        shard.className = 'shard';
        shard.style.left = clickX + 'px';
        shard.style.top = clickY + 'px';
        shard.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        let tx = (Math.random() - 0.5) * 350 + 'px';
        let ty = (Math.random() - 0.5) * 350 + 'px';
        let rot = Math.random() * 720 + 'deg';
        
        shard.style.setProperty('--tx', tx);
        shard.style.setProperty('--ty', ty);
        shard.style.setProperty('--rot', rot);
        
        container.appendChild(shard);
        setTimeout(() => shard.remove(), 1200);
    }

    let textSlang = document.createElement('div');
    textSlang.className = 'love-text-pop';
    textSlang.innerText = genZSlang[Math.floor(Math.random() * genZSlang.length)];
    textSlang.style.left = (clickX - 40) + 'px'; 
    textSlang.style.top = (clickY - 30) + 'px';
    container.appendChild(textSlang);
    setTimeout(() => textSlang.remove(), 1500);

    clickedHearts++;
    document.getElementById('counterText').innerText = `${clickedHearts} / ${targetHearts} 💖`;

    if (clickedHearts >= targetHearts) {
        endGameAndProceed();
    }
}

function endGameAndProceed() {
    clearInterval(gameInterval); 
    gameInterval = null; 

    const remainingHearts = document.querySelectorAll('.falling-heart');
    remainingHearts.forEach(h => {
        h.style.transition = 'opacity 0.5s';
        h.style.opacity = '0';
        setTimeout(() => h.remove(), 500);
    });

    document.getElementById('counterContainer').style.display = 'none';

    setTimeout(() => {
        showLoadingScreen();
    }, 1000);
}

function showLoadingScreen() {
    const loading = document.getElementById('loadingScreen');
    loading.style.display = 'flex';

    for(let i = 0; i < 7; i++){
        let b = document.createElement('div');
        b.innerHTML = '🦋';
        b.className = 'butterfly';
        b.style.left = Math.random() * 80 + 'vw';
        b.style.top = Math.random() * 80 + 'vh';
        b.style.animationDelay = (Math.random() * 2) + 's';
        loading.appendChild(b);
    }

    setTimeout(() => {
        // Pindah ke file HTML buku setelah loading
        window.location.href = 'buku.html'; 
    }, 3500);
}

/* =========================================
   LOGIKA UNTUK BUKU CERITA (BUKU.HTML)
   ========================================= */
let flippedPages = [];
const bookContainer = document.getElementById('myBook');
const backCover = document.getElementById('backCover');
const music = document.getElementById('bgMusic');
        
function openBookAndPlayMusic() {
    const cover = document.getElementById('pCover');
    
    if (!cover.classList.contains('flipped')) {
        bookContainer.classList.add('open');
        backCover.style.display = 'flex';
        
        if (music) music.play().catch(e => console.log("Audio play di-block browser."));
        document.querySelector('.play-btn-visual').innerText = '⏸';

        cover.classList.add('flipped');
        flippedPages.push('pCover');
        cover.style.zIndex = 10 + flippedPages.length;

        scatterWords();
    } else {
        closeAllPages();
    }
}

function flipPage(pageId) {
    const page = document.getElementById(pageId);
    
    if (!page.classList.contains('flipped')) {
        page.classList.add('flipped');
        flippedPages.push(pageId);
        page.style.zIndex = 10 + flippedPages.length;
    } else {
        page.classList.remove('flipped');
        const index = parseInt(pageId.replace('p', ''));
        page.style.zIndex = 5 - index;
        flippedPages = flippedPages.filter(id => id !== pageId);
    }
}

function closeAllPages() {
    bookContainer.classList.remove('open');
    backCover.style.display = 'none';
    document.querySelector('.play-btn-visual').innerText = '▶';
    
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => {
        p.classList.remove('flipped');
        if(p.id === 'pCover') p.style.zIndex = 6;
        else p.style.zIndex = 6 - parseInt(p.id.replace('p', ''));
    });
    flippedPages = [];

    resetWords();
}

// Fungsi pindah ke galeri dari halaman terakhir buku
function goToGallery() {
    window.location.href = 'galeri.html';
}