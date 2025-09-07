
function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()

  let mic = new p5.AudioIn()
  mic.start()
  fft = new p5.FFT()
  fft.setInput(mic)
  positionParticles()
}
let fft
let Particle = function(position) {
  this.position = position
  this.speed = createVector(0, 1)
  this.color = [random(0, 255), random(0, 255), random(0, 255)]
  this.draw = function() {
    circle(this.position.x, this.position.y, this.diameter)
    fill(this.color)
  }
  this.update = function(energy) {
    this.diameter = random(5, 7) + energy * 100
    this.position.y += this.speed.y * energy * 10
    
    if (this.position.y > height) {
      this.position.y = 0
    }
    if (this.position.x > width) {
      this.position.x = 0
    }
  }
}
function draw() {
  background(0, 0, 0)
  let spectrum = fft.analyze()
  updateParticles(spectrum)
}

function resetVisualization() {
  // Clear existing particles and create new ones
  positionParticles()
}
