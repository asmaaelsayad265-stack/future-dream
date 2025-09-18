// إخفاء شاشة التحميل عند تحميل الصفحة
window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    loading.style.opacity = '0';
    setTimeout(() => loading.style.display = 'none', 500);
});

// تحديث شريط التقدم عند التمرير وتغيير خلفية الهيدر
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';

    const header = document.getElementById('header');
    if(scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// دالة لفتح واتساب مع رسالة المنتج المطلوب
function contactUs(productName) {
    const phone = '01044070490'; // رقم التواصل الخاص بك
    const message = encodeURIComponent(`مرحبًا، أود الاستفسار عن المنتج: ${productName}`);
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}