var courses_count1 = document.getElementById("courses_count");
var tracks_count1 = document.getElementById("tracks_count");
var instructors_count1 = document.getElementById("instructors_count");
var achievements_count1 = document.getElementById("achievements_count");

fetch("http://localhost:2005/courses/count").then((results)=>{return results.json();}).then((results)=>{
courses_count1.innerHTML = results.results[0].courses_count;
})

fetch("http://localhost:2005/tracks/count").then((results)=>{return results.json();}).then((results)=>{
tracks_count1.innerHTML = results.results[0].tracks_count;
})

fetch("http://localhost:2005/instructors/count").then((results)=>{return results.json();}).then((results)=>{
instructors_count1.innerHTML = results.results[0].instructors_count;
})

fetch("http://localhost:2005/achievements/count").then((results)=>{return results.json();}).then((results)=>{
  achievements_count1.innerHTML = results.results[0].achievements_count;
})

fetch("http://localhost:2005/categories/chart").then((results)=>{return results.json();}).then((results)=>{
var ctx = document.getElementById("chart6").getContext('2d');
   
var gradientStroke3 = ctx.createLinearGradient(0, 0, 0, 300);
gradientStroke3.addColorStop(0, '#008cff');
gradientStroke3.addColorStop(1, '#3bb2b8');

var myChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: results.names,
    datasets: [{
      label: 'Courses',
      data: results.count,
      borderColor: gradientStroke3,
      backgroundColor: gradientStroke3,
      hoverBackgroundColor: gradientStroke3,
      pointRadius: 0,
      fill: false,
      borderWidth: 1
    }]
  },
options:{
maintainAspectRatio: false,
legend: {
  position: 'bottom',
        display: true,
  labels: {
          boxWidth:12
        }
      },
tooltips: {
  displayColors:false,
},	
scales: {
  xAxes: [{
  barPercentage: .5
  }],
  yAxes: [{
    ticks: {
        beginAtZero: true
      }
  }]
   }
}
});
})
