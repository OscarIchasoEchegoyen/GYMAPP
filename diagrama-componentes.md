
```mermaid
flowchart TD
    APP["App"]

    APP --> HEADER["Header"]
    APP --> ACTIVIDADES["Actividades"]
    APP --> MONITORES["Monitores"]
    APP --> SELECTOR["Selector inferior"]

    ACTIVIDADES --> ACARD["ActividadCard"]
    ACTIVIDADES --> MODAL["Modal"]
    ACTIVIDADES --> AS["ActividadService"]
    ACTIVIDADES --> MS["MonitorService"]

    MONITORES --> MCARD["MonitorCard"]
    MONITORES --> BUSCADOR["Buscador"]
    MONITORES --> MODAL
    MONITORES --> MS

    AS --> MODELO_A["Modelo Actividad"]
    AS --> MODELO_T["Modelo TipoActividad"]
    MS --> MODELO_M["Modelo Monitor"]

    AS --> LS["LocalStorage"]
    MS --> LS
```
