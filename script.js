const w = 1100;
const h = 600;

const dataURL = 'https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/movie-data.json';
const svg = d3.select('#data')
     .append('svg')
     .attr('width', w)
     .attr('height', h)
     .attr('padding', 100)
     .style('background-color', "white");

 const svgLegend = d3.select('#legend')
   .append('svg')
   .attr('width', 420)
   .attr('height', 220)
   
   

const tooltip = d3.select('#tooltip')     

d3.json(dataURL)  
  .then(data => {
     let hierarchy = d3.hierarchy(data)
        .sum(d => d.value).sort((a, b ) => b.value - a.value)
     
     
     const treemap = d3.treemap()
       .size([w, h])
       .paddingInner(0.4);

    treemap(hierarchy);
     
    const colorScale = d3.scaleOrdinal()
        .domain(["Action", "Drama", "Adventure", "Family", "Animation", "Comedy", "Biography"])
        .range(['orange', 'lightgreen', 'coral', 'lightblue', 'pink', 'khaki', 'tan'])
    
    let dataset = hierarchy.leaves()    
    const block =  svg.selectAll('g') 
        .data(dataset)
        .enter()
        .append('g')
        .attr('transform', (d) => `translate(${d.x0}, ${d.y0})`);

      block.append('rect')
         .attr('class','tile')
         .attr('fill', (d) => colorScale(d.data.category) )
         .attr('data-name', (d) => d.data.name)
         .attr('data-category', (d) => d.data.category)
         .attr('data-value', (d) => d.data.value)
         .attr('width', d => d.x1 - d.x0)
         .attr('height', d => d.y1 - d.y0)
         .on('mouseover', (event, d) => {
            tooltip.transition().style('opacity', 1)
            tooltip.html(
               `<p>Name: ${d.data.name}</p>
                <p>Category: ${d.data.category}
                <p>Value: ${d.data.value}<p>
               `
            )
            .attr('id', 'tooltip')
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY + 10) + 'px')
            .attr('data-value', d.data.value)
         })
         .on('mouseout', () => {
            tooltip.transition().style('opacity', 0)
         })

    block.append('text')
         .text((d) => d.data.name)
         .attr('x', 5)
         .attr('y', 20)
         .attr('font-size', 13)

   // legend
  const dataLegend = colorScale.domain();
  const rectW = 20;
  const spacing = 100; 
  const cols = Math.floor(420 / spacing)
  console.log(dataLegend)

  const legend = svgLegend.selectAll('g')
     .data(dataLegend)
     .enter()
     .append('g')
     .attr('transform', (d, i) => `translate(${(i % cols) * spacing}, ${Math.floor (i / cols) * 40})`);

   legend.append('rect')
     .attr('width', rectW)
     .attr('height', rectW)
     .attr('fill', (d) => colorScale(d))
     .attr('class', 'legend-item')

   legend.append('text')
      .attr('x', rectW + 5)
      .attr('y', rectW / 2 + 5)
      .text(d => d)  
  })  