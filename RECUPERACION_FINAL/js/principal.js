const menuBoton=document.getElementById("menuBoton");
if(menuBoton){menuBoton.addEventListener("click",()=>document.getElementById("navegacion").classList.toggle("mostrar"))}
const inicioEventos=document.getElementById("eventosInicio");
const listaEventos=document.getElementById("listaEventos");
function crearTarjetaEvento(e){
 const article=document.createElement("article");article.className="tarjeta-evento";
 const etiqueta=document.createElement("span");etiqueta.className="categoria";etiqueta.textContent=e.categoria;
 const h=document.createElement("h3");h.textContent=e.nombre;
 const fecha=document.createElement("p");fecha.textContent="Fecha: "+fechaTexto(e.fecha);
 const lugar=document.createElement("p");lugar.textContent="Lugar: "+e.lugar;
 const desc=document.createElement("p");desc.textContent=e.descripcion||"Actividad cultural o turística de Juli.";
 article.append(etiqueta,h,fecha,lugar,desc);return article;
}
function pintarEventos(destino,lista){if(!destino)return;destino.innerHTML="";if(!lista.length){destino.textContent="No hay eventos publicados por el momento.";return}lista.forEach(e=>destino.appendChild(crearTarjetaEvento(e)))}
const publicados=obtenerEventos().filter(e=>e.estado==="Publicado");
pintarEventos(inicioEventos,publicados.slice(0,3));
if(listaEventos){
 const filtro=document.getElementById("filtroCategoria");
 function filtrar(){const categoria=filtro.value;const datos=obtenerEventos().filter(e=>e.estado==="Publicado"&&(categoria==="Todos"||e.categoria===categoria));pintarEventos(listaEventos,datos)}
 filtro.addEventListener("change",filtrar);filtrar();
}
const formContacto=document.getElementById("formContacto");
if(formContacto){formContacto.addEventListener("submit",e=>{e.preventDefault();if(!formContacto.checkValidity()){formContacto.reportValidity();return}document.getElementById("respuestaContacto").textContent="Gracias. El formulario fue validado correctamente como demostración.";formContacto.reset()})}
