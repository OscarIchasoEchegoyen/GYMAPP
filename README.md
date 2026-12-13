# 4V GYM

Aplicación web desarrollada con Angular para la gestión de actividades y monitores de un gimnasio. Permite organizar las clases por días y horarios, gestionar los monitores y asignarlos a las distintas actividades.

## 1. Tecnologías utilizadas

- **Angular 22.3.0**: framework de desarrollo.
- **TypeScript**: lenguaje de programación.
- **HTML5**: estructura de las páginas.
- **SCSS**: estilos y diseño visual.
- **LocalStorage**: almacenamiento de actividades, tipos de actividad y monitores en el navegador.
- **Git y GitHub**: control de versiones y alojamiento del proyecto.

### Entorno de desarrollo

Versiones utilizadas durante el desarrollo:

| Herramienta | Versión |
|---|---|
| Node.js | 24.21.0 |
| npm | 11.19.0 |
| Angular CLI | 22.3.0 |
| Git | 2.55.0 |

## 2. Instalación y ejecución

### Requisitos previos

Es necesario tener instalados:

- Node.js.
- npm.
- Angular CLI.

### Clonar el repositorio

```bash
git clone https://github.com/OscarIchasoEchegoyen/GYMAPP.git
```

Acceder a la carpeta del proyecto:

```bash
cd GYMAPP
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar la aplicación

```bash
ng serve
```

Abrir el navegador en:

```text
http://localhost:4200/
```

La aplicación se actualizará automáticamente al guardar los cambios en el código.

## 3. Funcionalidades

### 3.1. Navegación principal

La aplicación dispone de una cabecera con la identidad visual de 4V GYM y un selector inferior que permite cambiar entre las dos páginas principales:

- Actividades.
- Monitores.

### 3.2. Gestión de actividades

La página de actividades permite:

- Consultar un calendario mensual.
- Seleccionar un día concreto.
- Avanzar y retroceder entre días.
- Consultar los tres horarios disponibles:
  - Mañana: 10:00 - 11:30.
  - Mediodía: 13:30 - 15:00.
  - Tarde: 17:30 - 19:00.
- Crear actividades en los horarios libres.
- Editar actividades existentes.
- Eliminar actividades.
- Asignar monitores según el tipo de actividad.

Los tipos de actividad iniciales son:

| Actividad | Número de monitores |
|---|---:|
| BodyPump | 2 |
| Spinning | 1 |
| Yoga | 1 |
| Zumba | 1 |
| Pilates | 1 |

También se realizan comprobaciones para evitar que un mismo monitor esté asignado a actividades que coincidan en horario y para impedir que se creen dos actividades en la misma franja horaria.

### 3.3. Gestión de monitores

La página de monitores permite:

- Consultar los monitores registrados.
- Buscar monitores por nombre.
- Añadir nuevos monitores.
- Editar sus datos.
- Eliminar monitores.
- Consultar sus datos de contacto.

No se permite eliminar un monitor que tenga actividades asignadas.

## 4. Almacenamiento de datos

La aplicación utiliza LocalStorage para conservar los datos en el navegador, sin necesidad de un servidor o base de datos externa.

Se utilizan las siguientes claves:

| Clave | Información almacenada |
|---|---|
| `monitores` | Monitores registrados. |
| `actividades` | Actividades creadas y sus asignaciones. |
| `tiposActividad` | Tipos de actividad disponibles. |

Los datos permanecen guardados al cerrar o actualizar la página, siempre que no se borren los datos del navegador.

**Importante:** los datos se almacenan localmente en el navegador. No se sincronizan entre diferentes dispositivos o navegadores.

## 5. Estructura del proyecto

La aplicación está organizada en modelos, servicios, páginas y componentes compartidos para facilitar el mantenimiento y la reutilización del código.

```text
src/
└── app/
    ├── core/
    │   ├── models/
    │   │   ├── actividad.ts
    │   │   ├── monitor.ts
    │   │   └── tipo-actividad.ts
    │   │
    │   └── services/
    │       ├── actividad.ts
    │       └── monitor.ts
    │
    ├── pages/
    │   ├── actividades/
    │   │   ├── actividad-card/
    │   │   ├── actividades.html
    │   │   ├── actividades.scss
    │   │   └── actividades.ts
    │   │
    │   └── monitores/
    │       ├── monitor-card/
    │       ├── monitores.html
    │       ├── monitores.scss
    │       └── monitores.ts
    │
    ├── shared/
    │   ├── buscador/
    │   ├── header/
    │   ├── modal/
    │   └── selector-inferior/
   