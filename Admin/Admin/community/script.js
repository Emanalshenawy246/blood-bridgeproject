document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".right1 li a"); // جميع الروابط
    const sections = document.querySelectorAll(".right1 > div"); // جميع الأقسام

    links.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault(); // منع الانتقال إلى الرابط الفعلي

            // إزالة الـ active من جميع الروابط
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

            // إخفاء جميع الأقسام
            sections.forEach(section => {
                section.style.display = "none";
            });

            // إظهار القسم المحدد
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.style.display = "block";
            }
        });
    });

    // إظهار القسم الأول عند تحميل الصفحة
    document.querySelector(".right1 li a.a-active").click();
});
//cancel button
document.querySelector(".right1 li a.a-active").click();
    
// إضافة وظيفة لأزرار الإلغاء
const cancelButtons = document.querySelectorAll(".cancel-btn");

cancelButtons.forEach(button => {
    button.addEventListener("click", function() {
        // العثور على العنصر الأب الذي يحتوي على البيانات
        const requestCard = this.closest(".right1-div1-1, .right1-div1-2, .right1-div1-3");
        
        if (requestCard) {
            // حذف البطاقة من العرض
            requestCard.style.display = "none";
            
            // يمكننا أيضاً إزالة العنصر تماماً من DOM إذا كان مطلوباً
            // requestCard.remove();
        }
    });
});


// change password
function showPassword(icon, inputId, eyeId, eyeSlashId) {
    document.getElementById(inputId).type = "text"; // إظهار الباسوورد
    document.getElementById(eyeId).style.visibility = "hidden"; // إخفاء أيقونة العين المفتوحة
    document.getElementById(eyeSlashId).style.visibility = "visible"; // إظهار أيقونة العين المغلقة
}

function hiddenPassword(icon, inputId, eyeId, eyeSlashId) {
    document.getElementById(inputId).type = "password"; // إخفاء الباسوورد
    document.getElementById(eyeSlashId).style.visibility = "hidden"; // إخفاء أيقونة العين المغلقة
    document.getElementById(eyeId).style.visibility = "visible"; // إظهار أيقونة العين المفتوحة
}
//
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".history-right1 li a");
    const donationReceived = document.getElementById("history-donationreceived");
    const donated = document.getElementById("history-donated");
  
    links.forEach(link => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
  
        // إزالة الكلاس الفعال من كل الروابط
        links.forEach(l => l.classList.remove("history-active"));
  
        // إضافة الكلاس الفعال للرابط الحالي
        this.classList.add("history-active");
  
        // إظهار وإخفاء المحتوى حسب الرابط
        if (this.getAttribute("href") === "#history-donationreceived") {
          donationReceived.style.display = "block";
          donated.style.display = "none";
        } else if (this.getAttribute("href") === "#history-donated") {
          donationReceived.style.display = "none";
          donated.style.display = "block";
        }
      });
    });
  
    // عرض القسم الأول عند التحميل
    donationReceived.style.display = "block";
    donated.style.display = "none";
  });

  //admin
          // Navigation functionality
          document.addEventListener('DOMContentLoaded', function() {
            // Handle navigation
            const navItems = document.querySelectorAll('.nav-item');
            
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    // Remove active class from all nav items and views
                    navItems.forEach(nav => nav.classList.remove('active'));
                    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
                    
                    // Add active class to clicked nav item
                    this.classList.add('active');
                    
                    // Show corresponding view
                    const viewId = this.getAttribute('data-view');
                    document.getElementById(viewId).classList.add('active');
                });
            });
            
            // Draw visitors chart
            const drawChart = () => {
                const canvas = document.getElementById('visitorsChart');
                if (!canvas || !canvas.getContext) return;
                
                const ctx = canvas.getContext('2d');
                const width = canvas.width;
                const height = canvas.height;
                
                // Sample data
                const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
                const data = [575, 570, 200, 500, 350, 600, 825, 530, 350, 525];
                
                // Clear canvas
                ctx.clearRect(0, 0, width, height);
                
                // Draw grid
                ctx.beginPath();
                ctx.strokeStyle = '#eee';
                ctx.lineWidth = 1;
                
                // Draw horizontal grid lines
                const gridSteps = 4; // 0, 250, 500, 750, 1000
                const maxValue = 1000;
                
                for (let i = 0; i <= gridSteps; i++) {
                    const y = height - (i / gridSteps) * height;
                    ctx.moveTo(0, y);
                    ctx.lineTo(width, y);
                    
                    // Add y-axis labels
                    ctx.fillStyle = '#999';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText(Math.round(i * (maxValue / gridSteps)), 5, y - 5);
                }
                
                // Draw vertical grid lines
                const colWidth = width / (months.length + 1);
                
                for (let i = 1; i <= months.length; i++) {
                    const x = i * colWidth;
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, height);
                    
                    // Add x-axis labels
                    ctx.fillStyle = '#999';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(months[i-1], x, height - 5);
                }
                
                ctx.stroke();
                
                // Draw line chart
                ctx.beginPath();
                ctx.strokeStyle = '#921515';
                ctx.lineWidth = 1.5;
                
                data.forEach((value, index) => {
                    const x = (index + 1) * colWidth;
                    const y = height - (value / maxValue) * height;
                    
                    if (index === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                    
                    // Draw points
                    ctx.fillStyle = '#921515';
                    ctx.beginPath();
                    ctx.arc(x, y, 5, 0, Math.PI * 2);
                    ctx.fill();
                });
                
                ctx.stroke();
            };
            
            // Initialize chart
            drawChart();
            // Handle window resize for chart
            window.addEventListener('resize', drawChart);
        });
  // logout profile
  // كود للنافذة المنبثقة عند الضغط على تسجيل الخروج - بأسماء مميزة
document.addEventListener('DOMContentLoaded', function() {
    // الحصول على العناصر
    const bloodDonationLogoutLink = document.querySelector('.profile-right1-sec2-right-dives:last-child a');
    const bloodDonationModal = document.getElementById('bloodDonationLogoutModal');
    const bloodDonationCancelBtn = document.getElementById('bloodDonationCancelLogout');
    const bloodDonationConfirmBtn = document.getElementById('bloodDonationConfirmLogout');
    
    // إظهار النافذة المنبثقة عند الضغط على تسجيل الخروج
    bloodDonationLogoutLink.addEventListener('click', function(event) {
        event.preventDefault(); // منع الانتقال المباشر
        bloodDonationModal.style.display = 'flex';
    });
    
    // إخفاء النافذة المنبثقة عند الضغط على إلغاء
    bloodDonationCancelBtn.addEventListener('click', function() {
        bloodDonationModal.style.display = 'none';
    });
    
    // متابعة تسجيل الخروج عند التأكيد
    bloodDonationConfirmBtn.addEventListener('click', function() {
        window.location.href = 'logout.html'; // أو الصفحة التي تريد الانتقال إليها
    });
    
    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', function(event) {
        if (event.target === bloodDonationModal) {
            bloodDonationModal.style.display = 'none';
        }
    });
});