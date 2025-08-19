// Goal Chart
const goalCtx = document.getElementById('goalChart').getContext('2d');
const goalChart = new Chart(goalCtx, {
    type: 'doughnut',
    data: {
        datasets: [{
            data: [90, 10],
            backgroundColor: [
                '#8B0000',
                '#e0e0e0'
            ],
            borderWidth: 0,
            cutout: '80%'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: false
            }
        }
    }
});

// Blood Type Chart - More compact
const bloodCtx = document.getElementById('bloodTypeChart').getContext('2d');
const bloodTypeChart = new Chart(bloodCtx, {
    type: 'bar',
    data: {
        labels: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
        datasets: [
            {
                label: 'Donors',
                data: [80, 30, 60, 25, 50, 20, 40, 12],
                backgroundColor: (context) => {
                    const index = context.dataIndex;
                    return index % 2 === 0 ? '#8B0000' : '#d3d3d3';
                },
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                max: 80,
                ticks: {
                    stepSize: 20
                }
            },
            x: {
                grid: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            }
        },
        plugins: {
            legend: {
                display: false
            }
        },
        barPercentage: 0.4,
        categoryPercentage: 0.5,
        layout: {
            padding: {
                top: 5,
                bottom: 5
            }
        }
    }
});