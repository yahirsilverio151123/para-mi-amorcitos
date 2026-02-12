const musica = document.getElementById("musica");
const pantallaInicio = document.getElementById("pantallaInicio");
const contenido = document.getElementById("contenido");

const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");
const mensaje = document.getElementById("mensaje");
const foto = document.getElementById("foto");

const floresFondo = document.querySelector(".floresFondo");
const corazonesFondo = document.querySelector(".corazonesFondo");
const floresExplosion = document.querySelector(".floresExplosion");

let tamaño = 16;
let contador = 0;

const mensajesNo=[
"Segura amorcito? :(❤️",
"Piénsalo otra vez pofavor eh  ❤️",
"Andale no seas asi conmigo que te pasa calabaza ❤️",
"Ya casi no puedes decir que no grosera  ❤️",
"Mejor di que sí andale si? :)❤️"
];


pantallaInicio.onclick=()=>{

musica.play();

pantallaInicio.style.opacity="0";

setTimeout(()=>{
pantallaInicio.style.display="none";
contenido.classList.remove("oculto");
contenido.classList.add("mostrar");
},1000);
};



botonSi.onclick=()=>{

document.getElementById("pregunta").innerText=
"Sabía que dirías que sí amorcito  ❤️";

mensaje.innerText="Te amooooooooo muchisimo amorcito :)❤️";

botonSi.style.display="none";
botonNo.style.display="none";
foto.style.display="block";

explosionFlores();
};

botonNo.onclick=()=>{

tamaño+=10;
botonSi.style.fontSize=tamaño+"px";

if(contador<mensajesNo.length){
mensaje.innerText=mensajesNo[contador];
contador++;
}
};



function crearFlor(){

const flor=document.createElement("span");
flor.innerHTML="🌸";

flor.style.left=Math.random()*100+"vw";
flor.style.animationDuration=(Math.random()*5+5)+"s";

floresFondo.appendChild(flor);

setTimeout(()=>flor.remove(),10000);
}

setInterval(crearFlor,400);



function crearCorazon(){

const corazon=document.createElement("span");
corazon.innerHTML="❤️";

corazon.style.left=Math.random()*100+"vw";
corazon.style.animationDuration=(Math.random()*5+5)+"s";

corazonesFondo.appendChild(corazon);

setTimeout(()=>corazon.remove(),10000);
}

setInterval(crearCorazon,600);


function explosionFlores(){

for(let i=0;i<40;i++){

const flor=document.createElement("span");
flor.innerHTML="🌸";

flor.style.left="50%";
flor.style.top="50%";

const x=(Math.random()-0.5)*600+"px";
const y=(Math.random()-0.5)*600+"px";

flor.style.setProperty("--x",x);
flor.style.setProperty("--y",y);

floresExplosion.appendChild(flor);

setTimeout(()=>flor.remove(),2000);
}
}
