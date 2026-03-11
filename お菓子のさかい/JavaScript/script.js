// =====================
// MVスライドショー
// =====================
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function showNextSlide() {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
}
setInterval(showNextSlide, 5000);

// =====================
// 職種紹介スライダー
// =====================
document.querySelectorAll('.intro-slider').forEach(function(slider) {
    // 写真は .intro-slider-track 内の .intro-slide
    var track  = slider.querySelector('.intro-slider-track');
    var slides = track.querySelectorAll('.intro-slide');
    var dots   = slider.querySelectorAll('.intro-dot');
    var current = 0;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    var prevBtn = slider.querySelector('.intro-slider-prev');
    var nextBtn = slider.querySelector('.intro-slider-next');
    if (prevBtn) prevBtn.addEventListener('click', function() { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function() { goTo(current + 1); });

    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            goTo(parseInt(this.getAttribute('data-index')));
        });
    });

    // 5秒ごとに自動送り
    setInterval(function() { goTo(current + 1); }, 5000);
});

// =====================
// インタビュー タブ切り替え（5名分、id="itab-X"）
// =====================
document.querySelectorAll('.interview-tabs .tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        var tab = this.getAttribute('data-tab');

        // ボタンのactive切り替え
        document.querySelectorAll('.interview-tabs .tab-btn').forEach(function(b) {
            b.classList.remove('active');
        });
        this.classList.add('active');

        // パネルのactive切り替え
        document.querySelectorAll('.interview-panel').forEach(function(panel) {
            panel.classList.remove('active');
        });
        var target = document.getElementById('itab-' + tab);
        if (target) target.classList.add('active');
    });
});
// =====================
// スクロール連動フェードイン
// =====================
(function() {
    var targets = document.querySelectorAll('.fade-in-up');
    if (!targets.length) return;

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    targets.forEach(function(el) { observer.observe(el); });
})();