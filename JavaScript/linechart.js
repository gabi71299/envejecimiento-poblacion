// Dimensiones del gráfico
const width = 1000;
const height = 400;
const margin = { top: 20, right: 20, bottom: 40, left: 50 };

// Crear el SVG
const svg = d3.select("#linechartSVG")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

// Crear un grupo contenedor para los ejes
const graficaLineas = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

// Dimensiones del gráfico
const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

// Valores para el eje X incluyendo el 2050
const xValues = [2006, 2010, 2014, 2018, 2022, 2026, 2030, 2050];

// Escala X (usando scaleBand para manejar valores discretos)
const xScale = d3.scaleBand()
    .domain(xValues) // Ahora el dominio es el array de valores reales
    .range([0, innerWidth]) // Rango en píxeles


// Escala para el eje Y
const yScale = d3.scaleLinear()
    .domain([0, 0.50]) // Dominio de Y (valores reales)
    .range([innerHeight, 0]); // Rango en píxeles (invertido para que 0 esté abajo)

// Ejes
const xAxis = d3.axisBottom(xScale) // Usamos xScale directamente
    .tickValues(xValues) // Especificamos las posiciones de los ticks con los valores de xValues
    .tickFormat(d3.format("d")); // Aseguramos que los valores se formateen como enteros

const yAxis = d3.axisLeft(yScale)
    .ticks(6); // Número de marcas en el eje Y

// Agregar los ejes al SVG
graficaLineas.append("g")
    .attr("class", "x-axis")
    .attr("transform", `translate(0, ${innerHeight})`)
    .call(xAxis);

graficaLineas.append("g")
    .attr("class", "y-axis")
    .call(yAxis);

// Etiquetas de los ejes
graficaLineas.append("text")
    .attr("x", innerWidth / 2)
    .attr("y", innerHeight + margin.bottom - 10)
    .attr("text-anchor", "middle")
    .text("AÑO");

graficaLineas.append("text")
    .attr("x", -innerHeight / 2)
    .attr("y", -margin.left + 15)
    .attr("text-anchor", "middle")
    .attr("transform", "rotate(-90)")
    .text(" PROPORCIÓN" );

// Agregar la línea punteada en y=40
const yValue = 0.40;
graficaLineas.append("line")
    .attr("x1", 0)  // Posición inicial en X
    .attr("x2", innerWidth)  // Posición final en X
    .attr("y1", yScale(yValue))  // Posición en Y de la línea (convertido a píxeles)
    .attr("y2", yScale(yValue))  // La línea será horizontal, por lo que ambas coordenadas Y son iguales
    .attr("stroke", "red")  // Color de la línea
    .attr("stroke-width", 1)  // Grosor de la línea
    .attr("stroke-dasharray", "5,5");  // Establece el estilo punteado, 5px de trazo y 5px de espacio

// Trazado de una línea vertical para marcar la separación entre los datos y lo proyectado hasta 2050
const xValue = 2022;

const xPosition = xScale(xValue) + xScale.bandwidth() / 2; // Centrar dentro de la banda

// Línea vertical para marcar la separación
graficaLineas.append("line")
    .attr("x1", xPosition) // Posición inicial en X
    .attr("x2", xPosition) // Posición final en X (misma, para una línea vertical)
    .attr("y1", 0) // Posición inicial en Y (arriba del gráfico)
    .attr("y2", innerHeight) // Posición final en Y (abajo del gráfico)
    .attr("stroke", "black") // Color de la línea
    .attr("stroke-width", 1); // Grosor de la línea

// Agregar etiqueta textual en la parte superior indicando los valores proyectados  
graficaLineas.append("text")
    .attr("x", xPosition + 5) // Ajustar posición horizontal con un pequeño desplazamiento
    .attr("y", -5) // Posición vertical justo por encima del gráfico
    .attr("text-anchor", "start") // Alineación del texto
    .attr("font-size", "12px") // Tamaño de la fuente
    .attr("fill", "black") // Color del texto
    .text("Valores proyectados");


// Calcular las posiciones en píxeles de los valores 2030 y 2050
const xPosition2030 = xScale(2030) + xScale.bandwidth() / 2; // Centro del valor 2030
const xPosition2050 = xScale(2050) + xScale.bandwidth() / 2; // Centro del valor 2050

// Agregar las líneas de interrupción en el eje X (sobre el eje entre 2030 y 2050)
// Primera línea de interrupción 
graficaLineas.append("line")
  .attr("x1", xPosition2030 + 60) 
  .attr("y1", innerHeight - 10)  
  .attr("x2", xPosition2030 + 55) 
  .attr("y2", innerHeight + 10)
  .attr("stroke", "black")
  .attr("stroke-width", 2);

// Segunda línea de interrupción 
graficaLineas.append("line")
  .attr("x1", xPosition2030 + 70) 
  .attr("y1", innerHeight - 10) 
  .attr("x2", xPosition2030 + 65)
  .attr("y2", innerHeight + 10) 
  .attr("stroke", "black")
  .attr("stroke-width", 2);

//*********************************************************************************** */
        //  REPRESENTAR LA EVOLUCIÓN DE LOS DATOS EN EL GRÁFICO
leerDatos("data/territorioNacional.csv") //Valores nacionales por defecto

/**
 * Carga los datos desde el archivo CSV
 * @param {file} file del fichero csv que contiene nuestros datos
 * @returns {data}  con los datos leídos
 */
function leerDatos(file) {
    d3.csv(file).then(data => {
        let resultados = data.map(d => ({
            proporcion: +d.Proporcion,  // datos de la columna 'Proporcion'
            year: +d.Year               // datos de la columna 'Year'
        }));    
        var prop = resultados.map(obj => obj.proporcion); /*Tomamos solo las proporciones (no el año)*/
        createLineChart(prop.reverse());
        
    });
}

/**
 * Traza las líneas con la evolución (una con los datos reales y otra con la proyección estimada hasta 2050)
 * @param {data} data que queremos representar en gráfico de líneas
 */
function createLineChart(data) {
    var yData= data;      // Valores de y correspondientes a cada año 
        //AÑOS [2006, 2010, 2014, 2018, 2022, 2026, 2030, 2050];
    var yData1=data.slice(0,5); //Valores reales
    var yData2= data.slice(4,8); //Valores estimados por interpolación
    const offset = 58;  // Desplazamos la línea hacia la derecha

    var line = d3.line()// Crear la función de línea
        .x((d, i) => xScale(xValues[i]) + offset)  // Desplazamos el primer punto
        .y(d => yScale(d));  // El valor de y no cambia
    
        //Se eliminan las líneas y puntos que hubiera
    graficaLineas.selectAll(".line").remove(); 
    graficaLineas.selectAll(".line2").remove(); 
    graficaLineas.selectAll(".dot").remove();

    // Crea el path de la línea (inicialmente no visible)
    const path = graficaLineas.append("path")
        .data([yData1])  // generar la línea con yData
        .attr("class", "line")
        .attr("d", line)  // Dibuja la línea con los valores de yData
        .attr("fill", "none")  // No rellenamos el área bajo la línea
        .attr("stroke", "red")  // Color de la línea (rojo)
        .attr("stroke-width", 4.5)  // Grosor de la línea
        .attr("stroke-dasharray", function() {
            return this.getTotalLength();  // Define el largo total del trazo
        })
        .attr("stroke-dashoffset", function() {
            return this.getTotalLength();  // Inicialmente, el trazo está completamente oculto
        });

    // Aplicar una transición para "dibujar" la línea
    path.transition()
        .duration(3000)  // Duración de animación 
        .attr("stroke-dashoffset", 0)  // La línea se dibuja hasta llegar a la longitud total
//**********************************************************************************
    var line2 = d3.line()// Crear la función de línea
    .x((d, i) => xScale(xValues[i]) + 520)  // Desplazamos el primer punto hacia la derecha
    .y(d => yScale(d));  // El valor de y no cambia
    // Crear el path de la línea (inicialmente no visible)
    const path2 = graficaLineas.append("path")
        .data([yData2])  // generar la línea con yData
        .attr("class", "line2")
        .attr("d", line2)  // Dibuja la línea con los valores de yData
        .attr("fill", "none")  // No rellenamos el área bajo la línea
        .attr("stroke", "red")  // Color de la línea (rojo)
        .attr("stroke-width", 4.5)  // Grosor de la línea
        .attr("stroke-dasharray", function() {
            return this.getTotalLength();  // Define el largo total del trazo
        })
        .attr("stroke-dashoffset", function() {
            return this.getTotalLength();  // Inicialmente, el trazo está completamente oculto
        });

    // Aplicar una transición para "dibujar" la línea
    path2.transition()
        .delay(1900)
        .duration(3000)  // Duración de animación 
        .attr("stroke-dashoffset", 0)  // La línea se dibuja hasta llegar a la longitud total
    /************************************************************************* */
    // Agregar los puntos (círculos) en los valores de x e y 
    //Se visibiliza el valor representado al pasar por enima con el ratón
    graficaLineas.selectAll(".dot")
        .data(yData)
        .enter()
        .append("circle")
        .attr("class", "dot")  // Clase para los puntos
        .attr("cx", (d, i) => xScale(xValues[i]) + offset)  // Posición X, con desplazamiento
        .attr("cy", d => yScale(d))  // Posición Y
        .attr("r", 6)  // Radio del círculo (tamaño del punto)
        .attr("fill", "red")  // Color del punto (puedes cambiar el color)
        .on("mouseover", function(event, d) {
            var i = d3.select(this).datum();  // Obtener el valor de yData
            var xValue = xValues[i];
            var yValue = i;  // Puedes también acceder a yData[i] si prefieres el valor directamente
            
            // Mostrar el tooltip
            tooltip.transition()
                .duration(200)
                .style("opacity", .9);  // Aparece el tooltip
            
            tooltip.html(` ${yValue.toFixed(2)}`)
                .style("left", (event.pageX + 5) + "px")  // Posición horizontal
                .style("top", (event.pageY - 28) + "px");  // Posición vertical
        })
        .on("mouseout", function() {
            tooltip.transition()
                .duration(200)
                .style("opacity", 0);  // Desaparece el tooltip
        });
    
    // Crear el div del tooltip, inicialmente invisible
    var tooltip = d3.select("body").append("div")
        .attr("class", "tooltip")
        .style("position", "absolute")
        .style("padding", "5px")
        .style("background-color", "rgba(0, 0, 0,  1 )")
        .style("color", "white")
        .style("border-radius", "5px")
        .style("pointer-events", "none")
        .style("opacity", 0);  // Inicialmente oculto
}

/**
* Actualiza el gráfico con los valores de la CCAA seleccionada en el selector de CCAA
*/
function updateLineChart() {
    /* Se cambia el nombre de la CCAA a representar en el gráfico */
    const selectedText = this.options[this.selectedIndex].text;
    document.getElementById('CCAA').textContent = selectedText.toUpperCase();
    
    var file; /*Nombre del fichero .csv con los datos */
    const selectedCCAA= document.getElementById('selectCCAA').value;  
    // Determinar qué archivo CSV cargar según la opción seleccionada
    switch (selectedCCAA) {
        case "0":
            file = "territorioNacional.csv";
            break;
        case "1":
            file = "andalucia.csv";
            break;
        case "2":
            file = "aragon.csv";
            break;
        case "3":
            file = "asturias.csv";
            break;
        case "4":
            file = "baleares.csv";
            break;
        case "5":
            file = "canarias.csv";
            break;
        case "6":
            file = "cantabria.csv";
            break;
        case "7":
            file = "castillaYLeon.csv";
            break;
        case "8":
            file = "castillaLaMancha.csv";
            break;
        case "9":
            file = "catalunya.csv";
            break;
        case "10":
            file = "extremadura.csv";
            break;
        case "11":
            file = "galicia.csv";
            break;
        case "12":
            file = "madrid.csv";
            break;
        case "13":
            file = "murcia.csv";
            break;
        case "14":
            file = "navarra.csv";
            break;
        case "15":
            file = "laRioja.csv";
            break;
        case "16":
            file = "paisVasco.csv";
            break;
        case "17":
            file = "comunidadValenciana.csv";
            break;
        case "18":
            file = "ceuta.csv";
            break;
        case "19":
            file = "melilla.csv";
            break;
        default:
            file = "territorioNacional.csv";  // Valor por defecto
    }  
   
    leerDatos("data/"+file);
}

// Evento para actualizar el gráfico cuando el usuario cambia la selección
document.getElementById('selectCCAA').addEventListener('change', updateLineChart);
  
