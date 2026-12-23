# DOCUMENTACIÓN DEL PORTAL WEB EVENTOS JULI

## 1. Datos generales
**Proyecto:** Portal web de eventos culturales y turísticos de Juli  
**Tema asignado:** N.º 6  
**Unidad didáctica:** Fundamentos de Desarrollo Web (FDW)  
**Institución:** Instituto de Educación Superior Público Juli  

**Integrantes**
- Arias Juli Yomaira Rous
- Quispe Huallpachoque Cevia Clara
- Vilca Andia Lady Anyela

## 2. Descripción del proyecto
Eventos Juli es un portal web informativo cuyo propósito es difundir actividades culturales, festividades y atractivos turísticos de Juli, provincia de Chucuito, región Puno. El portal organiza la información en páginas interconectadas y presenta una interfaz adaptable a computadoras, tabletas y teléfonos móviles.

## 3. Situación problemática
La información sobre actividades culturales y lugares turísticos puede encontrarse dispersa en distintos medios. Esto dificulta que residentes y visitantes consulten de manera ordenada las actividades y atractivos locales. Se propone un portal sencillo que reúna dicha información en un solo espacio digital.

## 4. Objetivos
### 4.1 Objetivo general
Diseñar y desarrollar un portal web responsivo que promocione eventos culturales y turísticos de Juli, aplicando HTML5, CSS3 y JavaScript básico.

### 4.2 Objetivos específicos
- Organizar información de eventos, turismo y galería.
- Crear páginas HTML interconectadas mediante un menú.
- Aplicar etiquetas semánticas de HTML5.
- Utilizar Flexbox y CSS Grid para la maquetación.
- Adaptar el diseño a móviles, tabletas y computadoras.
- Implementar formularios con validación HTML5.
- Crear un panel demostrativo para administrar eventos.

## 5. Público objetivo
- Habitantes de Juli y comunidades cercanas.
- Visitantes y turistas.
- Estudiantes y docentes.
- Personas interesadas en la cultura y tradiciones de Juli.
- Organizadores de actividades culturales y sociales.

## 6. Alcance
El proyecto contiene seis páginas informativas y una página administrativa. Permite consultar eventos publicados, filtrar por categoría, revisar información turística, visualizar espacios para fotografías y enviar un formulario de contacto de demostración. El administrador puede registrar, editar, buscar y eliminar eventos. Los datos se guardan en el almacenamiento local del navegador.

**Limitaciones:** no incluye servidor, base de datos, cuentas de usuario, autenticación segura ni envío real de correos. Estas funciones exceden el alcance de un proyecto básico de FDW.

## 7. Mapa del sitio
- Inicio (`index.html`)
  - Eventos destacados
  - Acceso a agenda
  - Acceso a turismo
- Nosotros (`nosotros.html`)
  - Descripción
  - Objetivo
  - Contenido del portal
- Eventos (`eventos.html`)
  - Lista de eventos publicados
  - Filtro por categoría
- Turismo (`turismo.html`)
  - Templos de Juli
  - Entorno del lago Titicaca
  - Plaza y centro de Juli
- Galería (`galeria.html`)
  - Espacios para fotografías
- Contacto (`contacto.html`)
  - Formulario validado
  - Información del portal
- Administrador (`admin.html`)
  - Resumen
  - Registro y edición
  - Búsqueda y eliminación

## 8. Diseño visual
**Paleta propuesta**
- Azul principal: `#17365D` (confianza e identidad institucional).
- Azul secundario: `#285486`.
- Dorado: `#E5BD73` (detalle visual).
- Fondo claro: `#F5F6F8`.
- Texto: `#26364A`.

**Tipografía:** Arial, Helvetica, sans-serif, fuentes comunes del sistema.  
**Estilo:** diseño limpio, tarjetas, espacios amplios, encabezados claros y botones visibles.  
**Imágenes:** no se cargan desde Internet. Se dejaron espacios identificados para colocar fotografías propias en `img/`.

## 9. Wireframes descriptivos
### Inicio
Encabezado con logotipo textual y navegación; sección principal con título y espacio de fotografía; sección de eventos destacados; franja de acceso a turismo; pie de página.

### Páginas internas
Encabezado común; cabecera con título y breve descripción; contenido en tarjetas o columnas; pie de página.

### Administrador
Encabezado; título del panel; tarjetas de resumen; formulario de evento; tabla de eventos.

## 10. Estructura de archivos
```text
Portal_Eventos_Juli_FDW/
|-- index.html
|-- nosotros.html
|-- eventos.html
|-- turismo.html
|-- galeria.html
|-- contacto.html
|-- admin.html
|-- css/
|   |-- estilos.css
|-- js/
|   |-- datos.js
|   |-- principal.js
|   |-- admin.js
|-- img/
|-- README.txt
|-- DOCUMENTACION.md
```

## 11. Tecnologías y recursos aplicados
- **HTML5:** estructura, contenido, navegación, formularios y etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS3:** colores, tamaños, márgenes, bordes, tarjetas y adaptación visual.
- **Flexbox:** distribución de encabezado, navegación y franjas.
- **CSS Grid:** tarjetas, columnas y galerías.
- **Media queries:** adaptación a diferentes anchos de pantalla.
- **JavaScript básico:** filtros, menú móvil, visualización de eventos y operaciones del panel.
- **localStorage:** conservación local de los eventos en el mismo navegador.

## 12. Descripción de funcionalidades
### Modo usuario
1. Navega por las páginas del portal.
2. Consulta los eventos publicados.
3. Filtra eventos por categoría.
4. Consulta la sección de turismo.
5. Revisa la galería de espacios fotográficos.
6. Completa el formulario de contacto, que verifica los campos obligatorios.

### Modo administrador
1. Abre `admin.html` desde el enlace Administrador.
2. Completa el formulario para registrar un evento.
3. Selecciona categoría, fecha, hora, lugar y estado.
4. Edita un evento desde la tabla.
5. Elimina un evento previa confirmación.
6. Busca eventos por su nombre.
7. Los cambios se guardan en `localStorage`.

## 13. Validación y pruebas
- Verificar que todos los enlaces del menú abran la página correspondiente.
- Revisar que las páginas se visualicen correctamente en computadora y celular.
- Comprobar el filtro de categorías.
- Registrar un evento y confirmar que aparezca en la lista pública si está publicado.
- Editar y eliminar un evento.
- Enviar el formulario de contacto vacío para comprobar la validación del navegador.
- Completar correctamente el formulario y comprobar el mensaje de confirmación.
- Abrir el portal mediante Live Server.

## 14. Publicación local
1. Abrir la carpeta en Visual Studio Code.
2. Instalar la extensión Live Server si no está instalada.
3. Abrir `index.html`.
4. Seleccionar “Open with Live Server”.
5. Comprobar la navegación y las funciones desde el navegador.

## 15. Recomendaciones para imágenes
Guardar las fotografías seleccionadas en la carpeta `img/`, usar nombres sencillos sin espacios (por ejemplo `juli-panoramica.jpg`) y reemplazar cada bloque señalado en las páginas HTML por una etiqueta `img` con la ruta local correspondiente. Utilizar imágenes propias o con permiso de uso y optimizar su tamaño.

## 16. Conclusión
El portal Eventos Juli constituye una propuesta de difusión cultural y turística para la localidad. Su desarrollo permite aplicar los principales contenidos de Fundamentos de Desarrollo Web: estructura HTML5, estilos CSS3, maquetación con Flexbox y Grid, diseño responsivo, formularios y organización de archivos. Además, ofrece una base que puede ampliarse en el futuro con una base de datos y autenticación real.

## 17. Correspondencia con los requisitos del PDF
| Requisito del proyecto FDW | Cómo se cumple |
|---|---|
| Planificación | Objetivos, público, mapa del sitio y wireframes descriptivos en esta documentación |
| HTML5 semántico | Etiquetas semánticas en las páginas |
| Flexbox y Grid | Utilizados en encabezados, columnas, tarjetas y galería |
| Diseño responsivo | Media queries para móvil y tablet |
| Navegación | Menú entre siete páginas |
| Contenido multimedia | Espacios reservados para fotografías locales |
| Formularios | Formulario de contacto y formulario administrativo con validación |
| Organización | Carpetas css, js e img |
| Publicación local | Instrucciones de Live Server |
| Sustentación | Descripción de páginas y funcionalidades para explicar el proyecto |
| GitHub | Carpeta lista para subir a un repositorio GitHub |
