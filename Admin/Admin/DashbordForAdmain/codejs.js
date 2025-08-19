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