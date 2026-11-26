const mayorDeEdad = () => {
    const hoy = new Date()
    //el padStarte es para relleno. Si alguien pone algo más corto de lo esperado, el padStart rellena (desde la izquierda) para complementar
    let dd = String(hoy.getDate()).padStart(2, 0)
    //se añade el +1 al Enero ser 0 y pos anja
    let mm = String(hoy.getMonth() + 1).padStart(2, 0)
    let yyyy = hoy.getFullYear() - 18;

    return `${yyyy}-${mm}-${dd}`
}

function limiteFecha() {
  const fecha = document.getElementById("fecha");
  fecha.max = mayorDeEdad();
}

function validarPass() {
  var pass = document.getElementById("pass");
  var confPass = document.getElementById("confPass");
  var nombre = document.getElementById("nombre");

  if(pass.value != confPass.value) {
    alert("Las contraseñas no coinciden");
    confPass.focus();
    confPass.value = "";
    return false;
  } 
  alert("Pase buen día, " + nombre.value);
  return true; 
}

function actualizarNivel(nivel) {
  document.getElementById('nivel').value=nivel;
}

function alternarVideo() {
  const video = document.getElementById("video");
  const boton = document.getElementById("btn-pausa");
  const texto = document.getElementById("txt-pausa");

  if(video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

function alternarSonido() {
  const audio = document.getElementById("audio");
  const boton = document.getElementById("btn-sonido");

  if(audio.paused) {
    audio.volume = 0.3;
    audio.play();
  } else {
    audio.pause();
  }
}

function enableAnimations() {
  const checkbox = document.getElementById("enable-animations");
  const boton = document.getElementById("btn-sonido");

  if (checkbox.checked) {
    boton.style.animation = "pulso 1.5s infinite";
  } else {
    boton.style.animation = "none";
  }
}