function fechaRelativa(dias){const f=new Date();f.setDate(f.getDate()+dias);return f.toISOString().slice(0,10)}
const eventosBase=[
{id:101,nombre:"Festival de danzas tradicionales",categoria:"Folklórico",fecha:fechaRelativa(8),hora:"10:00",lugar:"Plaza de Armas de Juli",descripcion:"Presentación de danzas y expresiones tradicionales.",estado:"Publicado"},
{id:102,nombre:"Recorrido turístico por Juli",categoria:"Turístico",fecha:fechaRelativa(14),hora:"09:00",lugar:"Centro histórico de Juli",descripcion:"Actividad para conocer los atractivos de la ciudad.",estado:"Publicado"},
{id:103,nombre:"Encuentro cultural juvenil",categoria:"Cultural",fecha:fechaRelativa(20),hora:"15:00",lugar:"Juli",descripcion:"Presentaciones artísticas y participación juvenil.",estado:"Publicado"}
];
function obtenerEventos(){const guardados=localStorage.getItem("eventosJuli");return guardados?JSON.parse(guardados):eventosBase}
function guardarEventos(lista){localStorage.setItem("eventosJuli",JSON.stringify(lista))}
function fechaTexto(fecha){if(!fecha)return "";const p=fecha.split("-");return p[2]+"/"+p[1]+"/"+p[0]}
