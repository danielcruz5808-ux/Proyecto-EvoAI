document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATOS DEL PROYECTO (Opción 2: Emprendimiento e Innovación) ---
    // Estos datos simulan información real sobre el emprendimiento en Colombia
    // para cumplir con los requisitos del Nivel 3 (Dashboard).
    const dataSets = {
        // VISTA 1: EMPRENDIMIENTO FEMENINO
        genero: {
            chart1: {
                x: ['Comercio', 'Servicios', 'Manufactura', 'Tecnología', 'Agro'],
                y: [45, 30, 15, 5, 5],
                type: 'bar',
                marker: { color: ['#ec4899', '#db2777', '#be185d', '#9d174d', '#831843'] }, // Tonos rosas
                title: 'Emprendimiento Femenino por Sector (%)'
            },
            chart2: {
                labels: ['Mujeres', 'Hombres'],
                values: [42, 58],
                type: 'pie',
                marker: { colors: ['#ec4899', '#0891b2'] },
                title: 'Participación en Nuevos Negocios'
            },
            chart3: {
                x: [2018, 2019, 2020, 2021, 2022],
                y: [10, 12, 15, 18, 22],
                type: 'scatter',
                mode: 'lines+markers',
                line: { color: '#ec4899', width: 3 },
                title: 'Crecimiento Liderazgo Femenino (%)'
            }
        },
        // VISTA 2: TIPOS DE EMPRENDIMIENTO
        tipos: {
            chart1: {
                x: ['Social', 'Tecnológico', 'Tradicional', 'Verde'],
                y: [20, 15, 50, 15],
                type: 'bar',
                marker: { color: ['#8b5cf6', '#0891b2', '#6b7280', '#10b981'] },
                title: 'Distribución por Tipo de Emprendimiento'
            },
            chart2: {
                labels: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Otros'],
                values: [35, 25, 15, 10, 15],
                type: 'pie',
                marker: { colors: ['#0891b2', '#06b6d4', '#22d3ee', '#67e8f9', '#a5f3fc'] },
                title: 'Concentración Regional'
            },
            chart3: {
                x: [2018, 2019, 2020, 2021, 2022],
                y: [5000, 5200, 4800, 6000, 7500],
                type: 'scatter',
                mode: 'lines+markers',
                fill: 'tozeroy', // Gráfico de área
                line: { color: '#8b5cf6' },
                title: 'Nuevas Empresas Registradas'
            }
        },
        // VISTA 3: TENDENCIA INNOVACIÓN
        innovacion: {
            chart1: {
                x: ['2018', '2019', '2020', '2021', '2022'],
                y: [30, 35, 45, 60, 75],
                type: 'scatter',
                mode: 'lines+markers',
                line: { color: '#0891b2', width: 4 },
                title: 'Índice Global de Innovación (Simulado)'
            },
            chart2: {
                labels: ['Inversión I+D', 'Infraestructura', 'Talento Humano'],
                values: [40, 30, 30],
                type: 'pie',
                marker: { colors: ['#0891b2', '#8b5cf6', '#ec4899'] },
                title: 'Factores de Éxito'
            },
            chart3: {
                x: ['Latam', 'Colombia', 'Mundo'],
                y: [40, 45, 60],
                type: 'bar',
                marker: { color: '#8b5cf6' },
                title: 'Comparativa Índice Innovación'
            }
        }
    };

    // --- 2. CONFIGURACIÓN BASE (LAYOUT) ---
    // Configuración común para que todos los gráficos se vean uniformes y limpios.
    const layoutConfig = {
        paper_bgcolor: '#ffffff', // Fondo blanco
        plot_bgcolor: '#ffffff',
        font: { color: '#374151', family: 'Inter, sans-serif' }, // Tipografía gris oscuro
        margin: { l: 40, r: 20, t: 40, b: 40 }, // Márgenes
        autosize: true,
        showlegend: true
    };
    const configPlotly = { responsive: true, displayModeBar: false }; // Hace que sea responsivo

    // --- 3. FUNCIONES DE GRÁFICOS ---

    // Función principal para dibujar los 3 gráficos según la selección
    function drawCharts(key) {
        const data = dataSets[key];

        // Gráfico 1 (Principal)
        Plotly.newPlot('chart1Container', [data.chart1], { ...layoutConfig, title: undefined }, configPlotly);
        // Actualiza el título HTML encima del gráfico
        document.getElementById('chart1Title').textContent = data.chart1.title;

        // Gráfico 2 (Secundario)
        Plotly.newPlot('chart2Container', [data.chart2], { ...layoutConfig, title: undefined }, configPlotly);
        document.getElementById('chart2Title').textContent = data.chart2.title;

        // Gráfico 3 (Terciario)
        Plotly.newPlot('chart3Container', [data.chart3], { ...layoutConfig, title: undefined }, configPlotly);
        document.getElementById('chart3Title').textContent = data.chart3.title;
    }

    // --- 4. MANEJADOR DE EVENTOS (SELECTOR) ---
    const selector = document.getElementById('dataSelector');
    if (selector) {
        selector.addEventListener('change', (e) => drawCharts(e.target.value));
    }

    // Inicializar la página con la primera vista (Género)
    drawCharts('genero');

    // --- 5. CALCULADORA DE INNOVACIÓN (Requerimiento Nivel 3) ---
    // Esta función toma los valores del formulario y calcula un puntaje.
    // Se expone globalmente (window) para que el botón HTML pueda llamarla.
    window.calcularInnovacion = function () {
        // Obtener valores de los selectores
        const q1 = parseInt(document.getElementById('q1').value);
        const q2 = parseInt(document.getElementById('q2').value);
        const q3 = parseInt(document.getElementById('q3').value);

        // Calcular total
        const total = q1 + q2 + q3;

        // Referencias a elementos del DOM para mostrar resultados
        const resultBox = document.getElementById('resultado');
        const scoreText = document.getElementById('scoreText');
        const scoreMsg = document.getElementById('scoreMsg');

        // Mostrar la caja de resultados
        resultBox.style.display = 'block';
        scoreText.textContent = total + "/30";

        // Lógica de retroalimentación según el puntaje
        if (total < 15) {
            scoreMsg.textContent = "Etapa Inicial: Tienes una idea, pero necesitas validar más datos y usar más tecnología.";
            scoreMsg.style.color = "#d97706"; // Naranja
        } else if (total < 25) {
            scoreMsg.textContent = "En Desarrollo: Vas por buen camino. ¡Intenta digitalizar más procesos!";
            scoreMsg.style.color = "#0891b2"; // Cian
        } else {
            scoreMsg.textContent = "Alto Potencial Innovador: ¡Tu proyecto está listo para escalar!";
            scoreMsg.style.color = "#059669"; // Verde
        }
    };

    // --- 6. RESPONSIVIDAD ---
    // Asegura que los gráficos se redimensionen si cambia el tamaño de la ventana
    window.addEventListener('resize', () => {
        const ids = ['chart1Container', 'chart2Container', 'chart3Container'];
        ids.forEach(id => Plotly.Plots.resize(id));
    });
});