// $(function() { ... }); の代わり
document.addEventListener('DOMContentLoaded', function() {
    
    // スクロールでヘッダーのデザインを変更
    const header = document.getElementById('header');
    const pageTopBtn = document.getElementById('page-top-btn');

    // スクロールイベントを1つにまとめる
    window.addEventListener('scroll', function () {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        // 1. ヘッダーの表示・非表示
        // $(this).scrollTop() > 50
        if (scrollTop > 50) {
            // header.addClass('scrolled');
            header.classList.add('scrolled');
        } else {
            // header.removeClass('scrolled');
            header.classList.remove('scrolled');
        }

        // 2. ページトップへ戻るボタンの表示・非表示
        // $(this).scrollTop() > 100
        if (scrollTop > 100) {
            // pageTopBtn.fadeIn();
            pageTopBtn.style.display = 'flex'; // CSSに合わせて 'flex' を指定
        } else {
            // pageTopBtn.fadeOut();
            pageTopBtn.style.display = 'none';
        }
    });


    // スクロールしたら「ふわっ」と表示
    
    // 1. 監視対象の全要素を取得
    // $('.fade-in')
    const fadeInElements = document.querySelectorAll('.fade-in');

    // 2. 監視が実行されたときの処理
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            // 画面内に入った（交差した）か判定
            if (entry.isIntersecting) {
                // $(this).addClass('visible');
                entry.target.classList.add('visible');
                // 一度表示したら、もう監視する必要はないので監視を解除
                observer.unobserve(entry.target);
            }
        });
    };

    // 3. オプションを指定して監視を開始
    const observerOptions = {
        threshold: 0.1 // 10% 画面内に入ったら発火
    };

    // 4. 監視インスタンスを作成し、各要素の監視を開始
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    fadeInElements.forEach(el => observer.observe(el));


    // ページトップへ戻るボタンをクリックしたらスムーズにトップへ戻る
    // pageTopBtn.click(function () { ... });
    pageTopBtn.addEventListener('click', function (event) {
        event.preventDefault(); // リンクのデフォルト動作（#）をキャンセル
        
        // $('body,html').animate({ scrollTop: 0 }, 500);
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // スムーズスクロール
        });
    });

    
    /* ★★★ ここからスライドショーの処理 ★★★ */
    let currentSlide = 0;
    // const slides = $('.hero-slide');
    const slides = document.querySelectorAll('.hero-slide');
    const slideInterval = 3500;

    function showSlide(index) {
        // slides.removeClass('active');
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // $(slides[index]).addClass('active');
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    showSlide(currentSlide);
    setInterval(nextSlide, slideInterval);

});

// ===== モーダル（ポップアップ）の処理 =====
    
    // 1. 必要な要素をすべて取得
    const modalTriggers = document.querySelectorAll('[data-modal-trigger]'); // モーダルを開くボタン
    const modalOverlay = document.getElementById('modal-overlay');          // 背景のオーバーレイ
    const allModals = document.querySelectorAll('.modal-container');        // 全てのモーダル本体
    const modalCloseBtns = document.querySelectorAll('.modal-close-btn');     // 全ての閉じるボタン

    // 2. モーダルを開く処理
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(event) {
            event.preventDefault(); // aタグのリンク機能を無効化
            
            // data-modal-trigger属性から対象のモーダルのID (例: "food-modal") を取得
            const modalId = trigger.getAttribute('data-modal-trigger');
            const targetModal = document.getElementById(modalId);
            
            // 対象のモーダルとオーバーレイを表示
            if (targetModal) {
                targetModal.classList.add('is-visible');
                modalOverlay.classList.add('is-visible');
            }
        });
    });

    // 3. モーダルを閉じる処理（閉じるボタンをクリック）
    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            closeAllModals();
        });
    });

    // 4. モーダルを閉じる処理（背景のオーバーレイをクリック）
    modalOverlay.addEventListener('click', function() {
        closeAllModals();
    });

    // 5. 共通の「すべて閉じる」関数
    function closeAllModals() {
        allModals.forEach(modal => {
            modal.classList.remove('is-visible');
        });
        modalOverlay.classList.remove('is-visible');
    }
