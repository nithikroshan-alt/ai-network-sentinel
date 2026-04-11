const width = 1000;
const height = 500;

const svg = d3.select("#worldMap")
    .attr("viewBox", `0 0 ${width} ${height}`);

const projection = d3.geoMercator()
    .scale(150)
    .translate([width / 2, height / 1.5]);

const path = d3.geoPath().projection(projection);

// 🌍 Load world map
d3.json("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson")
    .then(data => {

        svg.selectAll("path")
            .data(data.features)
            .enter()
            .append("path")
            .attr("d", path)
            .attr("fill", "#1c2b4a")
            .attr("stroke", "#2f4f7f")
            .attr("stroke-width", 0.5);

        startAttacks();
    });


// 🔥 RANDOM ATTACK GENERATOR
function startAttacks() {
    setInterval(() => {

        const lat = (Math.random() * 140) - 70;
        const lon = (Math.random() * 360) - 180;

        const coords = projection([lon, lat]);
        if (!coords) return;

        const [x, y] = coords;

        // DOT
        const dot = svg.append("circle")
            .attr("cx", x)
            .attr("cy", y)
            .attr("r", 4)
            .attr("class", "attack-dot");

        // PULSE
        const pulse = svg.append("circle")
            .attr("cx", x)
            .attr("cy", y)
            .attr("r", 4)
            .attr("class", "pulse");

        pulse.transition()
            .duration(1500)
            .attr("r", 20)
            .style("opacity", 0)
            .remove();

        dot.transition()
            .duration(2000)
            .style("opacity", 0)
            .remove();

    }, 800); // speed of attacks
}