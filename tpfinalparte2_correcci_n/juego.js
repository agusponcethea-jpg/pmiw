class Juego {
  constructor() {
    this.vidasIniciales = 3;
    this.duracionTotal = 10;
  }

  iniciarPersonaje() {
    personaje = new Personaje(width / 2, height - 40);
  }

  reiniciarPartida() {
    vidas = this.vidasIniciales;
    duracion = this.duracionTotal;
    balas = [];
    tiempoInicio = millis();
  }

  actualizar() {
    if (pantalla === 0) {
      this.dibujarInicio();
    } else if (pantalla === 1) {
      this.dibujarGameplay();
    } else if (pantalla === 2) {
      image(imgVictoria, 0, 0, width, height);
    } else if (pantalla === 3) {
      image(imgDerrota, 0, 0, width, height);
    } else if (pantalla === 4) {
      image(imgInstrucciones, 0, 0, width, height);
      this.dibujarBotonArribaDerecha();
    } else if (pantalla === 5) {
      image(imgCreditos, 0, 0, width, height);
      this.dibujarBotonAbajo();
    }
  }

  dibujarInicio() {
    image(imgInicio, 0, 0, width, height);

    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    let posX = width - 150;

    //BOTÓN JUGAR
    let posYJugar = height / 2 - 30;
    noFill();
    stroke(0, 0, 100);
    rect(posX, posYJugar, 160, 45, 10);
    noStroke();
    fill(0, 0, 100);
    textSize(20);
    text("JUGAR", posX, posYJugar);

    //BOTÓN INSTRUCCIONES
    let posYInstrucciones = height / 2 + 30;
    noFill();
    stroke(0, 0, 100);
    rect(posX, posYInstrucciones, 160, 45, 10);
    noStroke();
    fill(0, 0, 100);
    textSize(16);
    text("INSTRUCCIONES", posX, posYInstrucciones);

    //BOTÓN CRÉDITOS
    let posYCreditos = height / 2 + 90;
    noFill();
    stroke(0, 0, 100);
    rect(posX, posYCreditos, 160, 45, 10);
    noStroke();
    fill(0, 0, 100);
    textSize(16);
    text("CRÉDITOS", posX, posYCreditos);
  }

  dibujarGameplay() {
    image(imgFondo, 0, 0, width, height);
    background(0, 0, 12, 0.5);

    noStroke();
    fill(0, 0, 100);
    textAlign(LEFT, BASELINE);
    textSize(20);
    text("Vidas: " + vidas, 20, 30);

    let tiempoTranscurrido = (millis() - tiempoInicio) / 1000;
    let tiempoRestante = ceil(duracion - tiempoTranscurrido);
    text("Tiempo: " + tiempoRestante, width - 120, 30);

    if (tiempoRestante <= 0) {
      pantalla = 2; // Victoria
    }

    personaje.mover();
    personaje.dibujar();

    if (random(1) < 0.05) {
      balas.push(new Bala(random(width), -20));
    }

    for (let i = balas.length - 1; i >= 0; i--) {
      balas[i].mover();
      balas[i].dibujar();

      if (personaje.colision(balas[i])) {
        vidas--;
        balas.splice(i, 1);

        if (vidas <= 0) {
          pantalla = 3;
        }
      } else if (balas[i].fueraDePantalla()) {
        balas.splice(i, 1);
      }
    }
  }

  dibujarBotonArribaDerecha() {
    rectMode(CORNER);
    noFill();
    stroke(0, 0, 100);
    strokeWeight(2);
    rect(585, 30, 110, 35, 8);

    noStroke();
    fill(0, 0, 100);
    textAlign(CENTER, CENTER);
    textSize(16);
    text("VOLVER", 585, 30, 110, 35, 8);
  }

  dibujarBotonAbajo() {
    noFill();
    stroke(0, 0, 100);
    strokeWeight(2);
    rectMode(CENTER);
    rect(width / 2, height - 50, 120, 40, 10);

    noStroke();
    fill(0, 0, 100);
    textAlign(CENTER, CENTER);
    textSize(18);
    text("VOLVER", width / 2, height - 50);
  }

  clickMouse() {
    if (pantalla === 0) {
      let posX = width - 150;
      let anchoBoton = 160;
      let altoBoton = 45;

      let posYJugar = height / 2 - 30;
      let posYInstrucciones = height / 2 + 30;
      let posYCreditos = height / 2 + 90;

      //JUGAR
      if (
        mouseX > posX - anchoBoton / 2 &&
        mouseX < posX + anchoBoton / 2 &&
        mouseY > posYJugar - altoBoton / 2 &&
        mouseY < posYJugar + altoBoton / 2
      ) {
        this.reiniciarPartida();
        pantalla = 1;
        if (musicaFondo && typeof musicaFondo.iniciarLoop === "function") {
          musicaFondo.iniciarLoop();
        }
      }

      //INSTRUCCIONES
      if (
        mouseX > posX - anchoBoton / 2 &&
        mouseX < posX + anchoBoton / 2 &&
        mouseY > posYInstrucciones - altoBoton / 2 &&
        mouseY < posYInstrucciones + altoBoton / 2
      ) {
        pantalla = 4;
      }

      //CRÉDITOS
      if (
        mouseX > posX - anchoBoton / 2 &&
        mouseX < posX + anchoBoton / 2 &&
        mouseY > posYCreditos - altoBoton / 2 &&
        mouseY < posYCreditos + altoBoton / 2
      ) {
        pantalla = 5;
      }
    } else if (pantalla === 2 || pantalla === 3) {
      let bx = width / 2;
      let by = height - 140;
      let ancho = 140;
      let alto = 40;

      if (
        mouseX > bx - ancho / 2 &&
        mouseX < bx + ancho / 2 &&
        mouseY > by - alto / 2 &&
        mouseY < by + alto / 2
      ) {
        vidas = this.vidasIniciales;
        balas = [];
        pantalla = 0;
      }
    } else if (pantalla === 4) {
      if (mouseX > 585 && mouseX < 585 + 110 && mouseY > 30 && mouseY < 30 + 35) {
        pantalla = 0;
      }
    } else if (pantalla === 5) {
      if (
        mouseX > width / 2 - 60 &&
        mouseX < width / 2 + 60 &&
        mouseY > height - 50 - 20 &&
        mouseY < height - 50 + 20
      ) {
        pantalla = 0;
      }
    }
  }
}
