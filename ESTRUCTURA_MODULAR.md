# Estructura Modular del Proyecto - POO Tienda de Vestidos

## 🎯 Arquitectura Modular

El proyecto ha sido refactorizado siguiendo **buenas prácticas de diseño** separando las clases en módulos independientes. Esto permite:

- ✅ **Mantenibilidad**: Cada archivo tiene una única responsabilidad
- ✅ **Escalabilidad**: Fácil de agregar nuevas clases de empleados
- ✅ **Reutilización**: Posibilidad de importar clases en otros proyectos
- ✅ **Testabilidad**: Más fácil escribir tests unitarios
- ✅ **Claridad**: Código más legible y organizado

## 📁 Estructura de Carpetas

```
POO TiendaVestidos/
├── src/
│   ├── Empleado.ts          # Clase abstracta base
│   ├── Directo.ts           # Empleado directo con salario fijo
│   ├── Vendedor.ts          # Empleado vendedor con comisiones
│   ├── Freelance.ts         # Empleado por horas
│   ├── Promotor.ts          # Empleado por volantes y compras
│   ├── Nomina.ts            # Gestor de nómina
│   └── index.ts             # Archivo principal - punto de entrada
├── dist/                    # Código compilado (generado)
│   ├── Empleado.js
│   ├── Directo.js
│   ├── Vendedor.js
│   ├── Freelance.js
│   ├── Promotor.js
│   ├── Nomina.js
│   └── index.js
├── tsconfig.json            # Configuración de TypeScript
├── package.json             # Dependencias y scripts
└── README.md                # Este archivo
```

## 📜 Descripción de Cada Módulo

### 1️⃣ **Empleado.ts** - Clase Abstracta Base
```typescript
export abstract class Empleado {
    protected nombre: string;
    abstract calcularSalario(): number;
}
```
- Define la interfaz que todas las subclases deben implementar
- Contiene la propiedad `nombre` compartida por todos los empleados
- Método abstracto `calcularSalario()` que cada tipo de empleado implementa de manera diferente

### 2️⃣ **Directo.ts** - Empleado Directo
```typescript
import { Empleado } from "./Empleado";

export class Directo extends Empleado {
    // Salario fijo con descuentos de Salud (4%) y Pensión (6.5%)
}
```
- Extiende la clase `Empleado`
- Implementa cálculo de salario con descuentos automáticos
- Métodos protegidos: `calcularSalud()`, `calcularPension()`

### 3️⃣ **Vendedor.ts** - Empleado Vendedor
```typescript
import { Directo } from "./Directo";

export class Vendedor extends Directo {
    // Hereda de Directo + comisión por ventas
}
```
- Extiende la clase `Directo` (herencia en cadena)
- Agrega comisión variable según salario base
- Reutiliza los descuentos de Directo

### 4️⃣ **Freelance.ts** - Empleado Freelance
```typescript
import { Empleado } from "./Empleado";

export class Freelance extends Empleado {
    // Salario = valorHora * horasTrabajadas (sin descuentos)
}
```
- Extiende directamente `Empleado`
- Cálculo simple sin descuentos legales
- Independiente de la cadena de herencia Directo-Vendedor

### 5️⃣ **Promotor.ts** - Empleado Promotor
```typescript
import { Empleado } from "./Empleado";

export class Promotor extends Empleado {
    // Salario = (volantes * valor) + (compras * 17.000)
}
```
- Extiende directamente `Empleado`
- Cálculo compuesto por dos componentes
- Independiente de la cadena de herencia Directo-Vendedor

### 6️⃣ **Nomina.ts** - Gestor de Nómina
```typescript
import { Empleado } from "./Empleado";
import { Directo } from "./Directo";
import { Vendedor } from "./Vendedor";
import { Freelance } from "./Freelance";
import { Promotor } from "./Promotor";

export class Nomina {
    private empleados: Empleado[] = [];
    public contratarEmpleado(empleado: Empleado): void { ... }
    public calcularNomina(): void { ... }
    public listarDirectos(): void { ... }
    public listarFreelancers(): void { ... }
    public listarPromotores(): void { ... }
}
```
- Importa todos los tipos de empleados
- Gestiona el array de empleados polimórficamente
- Métodos para calcular e imprimir nómina
- Filtros para listar por categoría

### 7️⃣ **index.ts** - Punto de Entrada
```typescript
import { Nomina } from "./Nomina";
import { Directo } from "./Directo";
import { Vendedor } from "./Vendedor";
import { Freelance } from "./Freelance";
import { Promotor } from "./Promotor";

function ejecutarCasosDePrueba(): void {
    // Lógica del caso de prueba
}

ejecutarCasosDePrueba();
```
- Archivo principal del programa
- Importa todas las clases necesarias
- Contiene la función de prueba
- Se ejecuta automáticamente

## 🔄 Flujo de Dependencias

```
index.ts
  └── Nomina.ts
      ├── Empleado.ts (Clase Base)
      ├── Directo.ts
      │   └── Empleado.ts
      ├── Vendedor.ts
      │   └── Directo.ts
      │       └── Empleado.ts
      ├── Freelance.ts
      │   └── Empleado.ts
      └── Promotor.ts
          └── Empleado.ts
```

## 🚀 Comandos Disponibles

```bash
# Instalar dependencias
npm install

# Compilar TypeScript a JavaScript
npm run build

# Ejecutar el programa
npm start

# Ejecutar directamente con ts-node (sin compilar)
npm run dev

# Ver archivos generados
ls dist/
```

## ✨ Ventajas de esta Estructura

| Aspecto | Beneficio |
|--------|----------|
| **Modularidad** | Cada clase en su propio archivo |
| **Mantenibilidad** | Cambios aislados en un archivo |
| **Reutilización** | Importar clases en otros proyectos |
| **Testing** | Fácil escribir tests para cada módulo |
| **Escalabilidad** | Agregar nuevas clases sin modificar existentes |
| **Legibilidad** | Código más claro y organizado |
| **Tipo Safety** | TypeScript strict mode en cada módulo |

## 📝 Ejemplo de Cómo Agregar una Nueva Clase

Para agregar una nueva clase de empleado (ej: "Aprendiz"), solo necesitas:

1. Crear `src/Aprendiz.ts`:
```typescript
import { Empleado } from "./Empleado";

export class Aprendiz extends Empleado {
    // Tu implementación aquí
    public calcularSalario(): number {
        return 0; // Salario del aprendiz
    }
}
```

2. Importar en `index.ts`:
```typescript
import { Aprendiz } from "./Aprendiz";

// Usar en el caso de prueba
nomina.contratarEmpleado(new Aprendiz("nombre"));
```

3. Compilar y ejecutar:
```bash
npm run build
npm start
```

## 🔐 Modificadores de Acceso Utilizados

- **`public`**: Métodos accesibles desde cualquier lugar
- **`protected`**: Propiedades accesibles solo por la clase y sus subclases
- **`private`**: Métodos internos solo accesibles dentro de la clase

## 📦 Compilación

El compilador TypeScript genera:
- `dist/Empleado.js` - Clase compilada
- `dist/Directo.js` - Clase compilada
- `dist/Vendedor.js` - Clase compilada
- `dist/Freelance.js` - Clase compilada
- `dist/Promotor.js` - Clase compilada
- `dist/Nomina.js` - Clase compilada
- `dist/index.js` - Punto de entrada compilado

## ✅ Verificación

Para verificar que todo funciona correctamente:

```bash
npm run build      # Debe compilar sin errores
npm start          # Debe ejecutar el caso de prueba
```

---

**Proyecto creado con TypeScript moderno siguiendo buenas prácticas de POO** 🎓
