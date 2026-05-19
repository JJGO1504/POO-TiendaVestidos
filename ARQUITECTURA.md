# 📊 Diagrama de la Arquitectura Modular

## Estructura de Directorios

```
POO TiendaVestidos/
│
├── 📁 src/                          [Código fuente TypeScript]
│   ├── Empleado.ts                 [Clase abstracta base]
│   ├── Directo.ts                  [Hereda de Empleado]
│   ├── Vendedor.ts                 [Hereda de Directo]
│   ├── Freelance.ts                [Hereda de Empleado]
│   ├── Promotor.ts                 [Hereda de Empleado]
│   ├── Nomina.ts                   [Gestiona los empleados]
│   └── index.ts                    [Punto de entrada]
│
├── 📁 dist/                         [Código compilado JavaScript]
│   ├── Empleado.js
│   ├── Directo.js
│   ├── Vendedor.js
│   ├── Freelance.js
│   ├── Promotor.js
│   ├── Nomina.js
│   ├── index.js
│   └── *.js.map, *.d.ts            [Archivos de depuración]
│
├── 📁 node_modules/                 [Dependencias npm]
│
├── 📄 tsconfig.json                 [Configuración TypeScript]
├── 📄 package.json                  [Dependencias y scripts]
├── 📄 package-lock.json             [Lock file de npm]
├── 📄 .gitignore                    [Archivos a ignorar en git]
├── 📄 README.md                     [Documentación general]
└── 📄 ESTRUCTURA_MODULAR.md         [Este documento]
```

## 🔗 Árbol de Dependencias e Imports

```
index.ts (Punto de Entrada)
    │
    ├── import Nomina from "./Nomina"
    │   │
    │   ├── import Empleado from "./Empleado"
    │   │   └── [Clase Base Abstracta]
    │   │
    │   ├── import Directo from "./Directo"
    │   │   └── import Empleado from "./Empleado"
    │   │
    │   ├── import Vendedor from "./Vendedor"
    │   │   └── import Directo from "./Directo"
    │   │
    │   ├── import Freelance from "./Freelance"
    │   │   └── import Empleado from "./Empleado"
    │   │
    │   └── import Promotor from "./Promotor"
    │       └── import Empleado from "./Empleado"
    │
    ├── import Directo from "./Directo"
    ├── import Vendedor from "./Vendedor"
    ├── import Freelance from "./Freelance"
    └── import Promotor from "./Promotor"
```

## 🏗️ Jerarquía de Herencia

```
                    ┌─────────────────────┐
                    │   Empleado          │
                    │   (Abstracta)       │
                    │  - nombre: string   │
                    │  - getNombre()      │
                    │  - calcularSalario()│
                    └──────────┬──────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
        ┌───────▼────────┐  ┌─▼──────────┐ ┌─▼────────────┐
        │ Directo        │  │ Freelance  │ │ Promotor     │
        │ - salarioBase  │  │ - valorH   │ │ - volantes   │
        │ - calcularSal()│  │ - horasTr  │ │ - valor      │
        └───────┬────────┘  │ - calcSal()│ │ - compras    │
                │           └────────────┘ │ - calcSal()  │
        ┌───────▼────────┐                 └──────────────┘
        │ Vendedor       │
        │ - ventasDelM   │
        │ - calcSal()    │
        └────────────────┘
```

## 📥 Flow de Ejecución

```
Ejecutar npm start / npm run build
        │
        ▼
TypeScript Compiler (tsc)
        │
        ├─────────────────────────────────────────┐
        │                                         │
        ▼                                         ▼
src/*.ts ────────────────────────> dist/*.js + dist/*.d.ts
        │
        ├─ Empleado.ts           ──> Empleado.js
        ├─ Directo.ts            ──> Directo.js
        ├─ Vendedor.ts           ──> Vendedor.js
        ├─ Freelance.ts          ──> Freelance.js
        ├─ Promotor.ts           ──> Promotor.js
        ├─ Nomina.ts             ──> Nomina.js
        └─ index.ts              ──> index.js (Ejecutable)
                                        │
                                        ▼
                                   node dist/index.js
                                        │
                                        ▼
                                   Resultado en Consola
```

## 🔄 Ciclo de Vida del Proyecto

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Modificar archivos en src/                              │
├─────────────────────────────────────────────────────────────┤
│ 2. Compilar: npm run build                                  │
│    - TypeScript verifica tipos                              │
│    - Genera JavaScript en dist/                             │
├─────────────────────────────────────────────────────────────┤
│ 3. Ejecutar: npm start                                      │
│    - Node ejecuta dist/index.js                             │
│    - El programa se ejecuta                                 │
├─────────────────────────────────────────────────────────────┤
│ 4. Ver resultados en consola                                │
└─────────────────────────────────────────────────────────────┘
```

## 📋 Relaciones Entre Clases

### Composición (Nomina)
```
Nomina
  └─ empleados: Empleado[] 
     ├─ Directo
     ├─ Vendedor (es-un Directo)
     ├─ Freelance
     └─ Promotor
```

### Herencia
```
Empleado (Abstracta)
  ├── Directo
  │   └── Vendedor
  ├── Freelance
  └── Promotor
```

## 🚀 Scripts Disponibles

| Script | Comando | Descripción |
|--------|---------|-------------|
| Build | `npm run build` | Compila TypeScript a JavaScript |
| Start | `npm start` | Ejecuta el programa compilado |
| Dev | `npm run dev` | Ejecuta con ts-node (sin compilar) |

## ✅ Ventajas de esta Arquitectura

1. **Separación de Responsabilidades**: Cada archivo tiene un propósito único
2. **Fácil de Entender**: La estructura refleja la lógica del negocio
3. **Mantenible**: Cambios aislados en archivos específicos
4. **Escalable**: Agregar nuevas clases es trivial
5. **Testeable**: Cada módulo puede ser testeado independientemente
6. **Reutilizable**: Las clases pueden importarse en otros proyectos
7. **TypeScript Safe**: Verificación de tipos en compilación

---

**Proyecto modularizado siguiendo mejores prácticas de arquitectura TypeScript** 🎯
