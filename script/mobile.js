document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.getElementById('nav2-toggle');
    var realnav2 = document.getElementById('realnav2');
    var closeBtn = document.getElementById('nav2-close');
    var blurBg = document.getElementById('menu-bg-blur');
    function showMenu() {
        realnav2.classList.add('menu-modal-show');
        blurBg.classList.add('menu-bg-blur-show');
    }
    function hideMenu() {
        realnav2.classList.remove('menu-modal-show');
        blurBg.classList.remove('menu-bg-blur-show');
    }
    if (toggleBtn && realnav2 && blurBg) {
        toggleBtn.addEventListener('click', function (e) {
            showMenu();
        });
    }
    if (closeBtn && realnav2 && blurBg) {
        closeBtn.addEventListener('click', function () {
            hideMenu();
        });
    }
    // 为导航链接添加点击事件
    if (realnav2) {
        const navLinks = realnav2.querySelectorAll('.menu-modal-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                hideMenu();
                 
                // 获取目标id
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    // 使用setTimeout确保菜单关闭后再滚动
                    setTimeout(() => {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            // 使用scrollIntoView实现平滑滚动
                            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }, 300);
                }
            });
        });
    }

    // 点击弹窗外部关闭
    document.addEventListener('mousedown', function (e) {
        if (realnav2.classList.contains('menu-modal-show') && !realnav2.contains(e.target) && !toggleBtn.contains(e.target)) {
            hideMenu();
        }
    });
});
