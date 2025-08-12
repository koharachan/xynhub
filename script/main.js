// 页面加载动画控制
window.addEventListener('load', function() {
    // 显示页面加载动画
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    // 页面加载完成后隐藏加载动画
    setTimeout(function() {
        // 添加缩放和旋转动画
        loadingOverlay.style.opacity = '0';
        loadingOverlay.style.transform = 'scale(0.8) rotate(-5deg)';
        
        // 延迟设置visibility，确保动画完成
        setTimeout(function() {
            loadingOverlay.style.visibility = 'hidden';
        }, 800); // 与CSS过渡时间保持一致
    }, 500); // 500ms后开始淡出动画
});

// 滚动监听，实现hero区域动画
document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const hero = document.getElementById('hero');
    const heroHeight = hero.offsetHeight;

    // 初始状态检查
    checkScroll();

    // 监听滚动事件
    window.addEventListener('scroll', checkScroll);

    function checkScroll() {
        const scrollPosition = window.scrollY;

        // 当滚动超过hero区域高度的10%时，添加scrolled类，降低触发阈值使动画更易触发
        if (scrollPosition > heroHeight * 0.1) {
            body.classList.add('scrolled');
        } else {
            body.classList.remove('scrolled');
        }
    }
});

// 卡片元素动画触发
function initCardAnimations() {
    const animatedCards = document.querySelectorAll('.card-animate');
    const delayIncrement = 0.1; // 每张卡片的延迟增量(秒)，减少延迟使动画更快开始

    // 初始检查
    checkCards();

    // 监听滚动事件
    window.addEventListener('scroll', checkCards);

    function checkCards() {
        animatedCards.forEach((card, index) => {
            const cardPosition = card.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // 当卡片顶部进入视口底部200px时触发动画，进一步增大触发区域使开发者卡片更快显示
            if (cardPosition.top < windowHeight - 100 && !card.classList.contains('visible')) {
                // 添加延迟，使卡片按顺序出现
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * delayIncrement * 1000);
            }
        });
    }
}

// 页面加载完成后初始化卡片动画
document.addEventListener('DOMContentLoaded', initCardAnimations);

// 平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // 调整偏移量，使滚动更明显
                behavior: 'smooth'
            });
        }
    });
});