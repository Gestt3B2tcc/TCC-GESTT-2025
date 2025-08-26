document.addEventListener('DOMContentLoaded', () => {
    // Lida com o formulário de login na página index.html
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Ação de login. como redirecionar para o menu.
            window.location.href = 'menu.html';
        });
    }

    // Lida com a navegação da barra lateral
    const navItems = document.querySelectorAll('.nav-menu li');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove a classe 'active' de todos os itens
            navItems.forEach(i => i.classList.remove('active'));
            // Adiciona a classe 'active' ao item clicado
            item.classList.add('active');
        });
    });

    // Lida com o gráfico na página movimento.html
    const movementChartCanvas = document.getElementById('movementChart');
    if (movementChartCanvas) {
        const ctx = movementChartCanvas.getContext('2d');
        const movementData = {
            labels: ['MERCADO', 'LOJA ONLINE', 'LAZER', 'EXTRA', 'CONTAS'],
            datasets: [{
                label: 'Movimento Mensal',
                data: [18, 26, 22, 35, 37],
                borderColor: '#FFFFFF',
                borderWidth: 2,
                fill: false,
                tension: 0.4
            }]
        };

        const chartOptions = {
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    ticks: {
                        color: 'white'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    ticks: {
                        color: 'white'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            responsive: true,
            maintainAspectRatio: false
        };

        new Chart(ctx, {
            type: 'line',
            data: movementData,
            options: chartOptions
        });
    }
});