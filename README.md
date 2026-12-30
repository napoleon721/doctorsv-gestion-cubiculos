# DoctorSV · Gestión de cubículos, médicos e inventario

Aplicación web para operar una sede de telemedicina con 140 cubículos: quién está en qué puesto, qué equipo tiene cada puesto, qué falta en bodega y quién asistió en cada turno.

La desarrollé como **Lead Full-Stack** para una clínica en El Salvador (julio a septiembre de 2026).

> **Demo con datos ficticios.** Este repositorio es una versión pública del proyecto. Todos los nombres, correos, teléfonos y números de registro son inventados. El código de producción y los datos reales se mantienen privados.

**[Ver demo en vivo →](https://napoleon721.github.io/doctorsv-gestion-cubiculos/)** (entra directo como administrador, sin login)

![Mapa de cubículos](docs/capturas/01-mapa.jpg)

## Qué resuelve

La asignación de puestos, la asistencia y el inventario estaban repartidos en hojas de Excel y Google Sheets. La app junta todo en una sola pantalla que se sincroniza en tiempo real entre los supervisores.

| Módulo | Qué hace |
|---|---|
| **Mapa de espacios** | Plano interactivo de los 140 cubículos (más 30 del anexo) con estado en vivo: disponible, ocupado, incompleto, en reparación o reservado. Filtros por turno, estado y supervisor. |
| **Control de asistencia** | Auto check-in del médico al sentarse, nóminas quincenales por grupo, lotes de puestos por supervisor y reporte en vivo exportable a CSV. |
| **Padrón de médicos** | Unas 300 personas con rol, categoría (planilla, servicios profesionales, administrativo), turno y puesto asignado. |
| **Inventario de bodega** | Stock de PC, monitores, mouse, headsets, hubs y cables, con alertas de stock crítico y balance consolidado de hardware por sede. |
| **Auditoría e historial** | Bitácora de traslados, reemplazos por falla y mantenimientos. |
| **Roles y acceso** | Control de acceso por roles (Master, Supervisor y Doctor) con inicio de sesión de Google institucional. |

## Capturas

| Padrón de médicos | Inventario de bodega |
|---|---|
| ![Padrón](docs/capturas/02-padron.jpg) | ![Bodega](docs/capturas/03-bodega.jpg) |

![Control de asistencia](docs/capturas/04-asistencia.jpg)

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Recharts y Lucide.
- **Backend y datos:** Firebase (Firestore con transacciones y sincronización en tiempo real, Authentication con Google) en Google Cloud.
- **Integraciones:** Google Sheets mediante Google Apps Script (webhook) para importar nóminas y lotes.
- **Otros:** carga diferida de módulos (code splitting), control de conflictos entre pestañas y dispositivos, y exportación a CSV.

## Correr en local

Requisitos: Node 20 o superior.

```bash
git clone https://github.com/napoleon721/doctorsv-gestion-cubiculos.git
cd doctorsv-gestion-cubiculos
npm install
npm run dev
```

Sin variables de entorno, la app arranca en **modo demo**: usa solo los datos ficticios locales y entra como administrador. Para conectarla a tu propio Firebase, copia `.env.example` a `.env` y llena los valores.

## Estructura

```
src/
├── components/   mapa, asistencia, médicos, bodega, historial, auth, config
├── services/     Firebase (Firestore y Auth) y Google Sheets
├── utils/        parsers de nómina y lotes, helpers de roles
└── constants/    datos ficticios de demostración y configuración de la sede
google-apps-script/   script para la integración con Google Sheets
```

## Autor

**Carlos García** · Analista de Datos y Desarrollador Full-Stack
[Portafolio](https://napoleon721.github.io/CLEMENT/) · [LinkedIn](https://www.linkedin.com/in/napoleon721) · cccalixo1998@gmail.com
