// document.write("Fatma");
//logout
document.addEventListener('DOMContentLoaded', function() {
    // الحصول على العناصر
    const logoutLink = document.querySelector('a[href="../logout.html"]');
    const modal = document.getElementById('logoutModal');
    const cancelBtn = document.getElementById('cancelLogout');
    const confirmBtn = document.getElementById('confirmLogout');
    
    // إظهار النافذة المنبثقة عند الضغط على تسجيل الخروج
    logoutLink.addEventListener('click', function(event) {
        event.preventDefault(); // منع الانتقال المباشر
        modal.style.display = 'flex';
    });
    
    // إخفاء النافذة المنبثقة عند الضغط على إلغاء
    cancelBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // متابعة تسجيل الخروج عند التأكيد
    confirmBtn.addEventListener('click', function() {
        window.location.href = '../logout.html';
    });
    
    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});