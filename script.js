// =========================================
// 1. TEMA DEĞİŞTİRME (Local Storage Hafızalı)
// =========================================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Sayfa yüklendiğinde hafızadaki temayı kontrol et
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️ Aydınlık Mod';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    
    // Tercihi tarayıcıya kaydet
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️ Aydınlık Mod' : '🌙 Karanlık Mod';
});

// =========================================
// 2. EVRENSEL LIGHTBOX (Fotoğraf ve Video Desteği)
// =========================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxVideo = document.getElementById("lightbox-video");
const mediaElements = document.querySelectorAll(".photo-frame img, .photo-frame video");
const closeBtn = document.querySelector(".close-btn");

mediaElements.forEach(media => {
    media.addEventListener("click", () => {
        if (media.tagName === 'IMG') {
            // Fotoğraf tıklandıysa
            lightboxImg.src = media.src;
            lightboxImg.style.display = "block";
            lightboxVideo.style.display = "none";
        } else if (media.tagName === 'VIDEO') {
            // Video tıklandıysa
            const sourceUrl = media.querySelector('source').src;
            lightboxVideo.innerHTML = `<source src="${sourceUrl}" type="video/mp4">`;
            lightboxVideo.load();
            lightboxVideo.style.display = "block";
            lightboxImg.style.display = "none";
            lightboxVideo.play();
        }
        
        lightbox.style.display = "flex"; 
        setTimeout(() => { lightbox.classList.add("active"); }, 10);
    });
});

function closeLightbox() {
    lightbox.classList.remove("active"); 
    setTimeout(() => { 
        lightbox.style.display = "none"; 
        // Lightbox kapanınca videoyu durdur ve kaynağı temizle
        if (!lightboxVideo.paused) lightboxVideo.pause();
        lightboxVideo.innerHTML = ''; 
        lightboxImg.src = '';
    }, 300);
}

closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
    // Sadece arka plan tıklanırsa kapat (Görsele/Videoya tıklanırsa kapatma)
    if (e.target === lightbox) { closeLightbox(); }
});

// =========================================
// 3. MÜZİK ÇALAR KONTROLÜ (Gelişmiş UX)
// =========================================
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;
bgMusic.volume = 0.6; // Ses seviyesini dengeli bir orana ayarladık

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '🎵 Müziği Aç';
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play().catch(e => console.log("Otomatik oynatma engellendi."));
        musicBtn.innerHTML = '⏸️ Müziği Durdur';
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    toggleMusic();
});

// =========================================
// 4. SCROLL REVEAL (Performanslı Animasyon)
// =========================================
const observerOptions = {
    threshold: 0.15, // Görselin %15'i göründüğünde tetikle
    rootMargin: "0px 0px -30px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.photo-frame').forEach(frame => {
    observer.observe(frame);
});