document.addEventListener("DOMContentLoaded", function () {
    const nav = document.getElementById("nav");
    const slide1 = nav.querySelector(".slide1");
    const slide2 = nav.querySelector(".slide2");
    const navItems = nav.querySelectorAll("li:not(.slide1):not(.slide2)");
    let activeIndex = 0;

    function updateSlide(index, slide, squeeze = false) {
        const li = navItems[index];
        const rect = li.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        slide.style.left = (rect.left - navRect.left) + "px";
        slide.style.width = rect.width + "px";
        slide.style.opacity = "1";
        if (squeeze) {
            slide.classList.add("squeeze");
        } else {
            slide.classList.remove("squeeze");
        }
    }

    // 初始化slide1位置
    updateSlide(activeIndex, slide1);

    navItems.forEach((li, idx) => {
        li.addEventListener("click", function (e) {
            e.preventDefault();
            activeIndex = idx;
            updateSlide(idx, slide1);
            updateSlide(idx, slide2, true);

            // 获取目标id
            const aTag = this.querySelector('a');
            if (aTag) {
                const targetId = aTag.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    // 使用setTimeout确保动画完成后再滚动
                    setTimeout(() => {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            // 使用scrollIntoView实现平滑滚动
                            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }, 300);
                }
            }
        });
        li.addEventListener("mouseenter", function () {
            updateSlide(idx, slide2, true);
        });
        li.addEventListener("mouseout", function () {
            slide2.style.opacity = "0";
            slide2.classList.remove("squeeze");
        });
    });
});
