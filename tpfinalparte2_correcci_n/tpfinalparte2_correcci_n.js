let personaje;
let balas = [];
let vidas = 3;
let musicaFondo;

let imgInicio, imgFondo, imgVictoria, imgDerrota, imgInstrucciones, imgCreditos, persona;
let pantalla = 0;

let tiempoInicio;
//https://youtu.be/_sJ3uxAEQu8
let duracion = 10;

let juego;

function preload() {
  imgFondo = loadImage("data/fondo.png");
  imgInicio = loadImage("data/inicio.png");
  imgVictoria = loadImage("data/victoria.png");
  imgDerrota = loadImage("data/derrota.png");
  imgInstrucciones = loadImage("data/instrucciones.png");
  imgCreditos = loadImage("data/creditos.png");
  persona = loadImage("data/personaje.png");
  musicaFondo = new Sonido("data/musica.mp3");
}

function setup() {
  createCanvas(800, 400);
  colorMode(HSB, 360, 100, 100);
  juego = new Juego();
  juego.iniciarPersonaje();
}

function draw() {
  juego.actualizar();
}

function mousePressed() {
  juego.clickMouse();
}
