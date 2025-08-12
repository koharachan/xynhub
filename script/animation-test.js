// 简单的动画测试脚本
console.log('动画测试脚本已加载');

document.addEventListener('DOMContentLoaded', function() {
    console.log('页面加载完成，开始检查动画元素');
    
    // 检查是否存在动画元素
    const animatedCards = document.querySelectorAll('.card-animate');
    console.log(`找到 ${animatedCards.length} 个动画卡片元素`);
    
    // 模拟滚动测试
    function simulateScroll() {
        console.log('模拟滚动事件');
        window.dispatchEvent(new Event('scroll'));
    }
    
    // 延迟执行模拟滚动，确保所有初始化完成
    setTimeout(simulateScroll, 1000);
});