# Sistema de Gestión de Nómina - Tienda de Vestidos

## Descripción
Este proyecto implementa un sistema completo de gestión de nómina para una tienda de vestidos, utilizando principios avanzados de Programación Orientada a Objetos (POO) en TypeScript.

## Estructura de Clases

### 1. **Clase Abstracta `Empleado`**
```typescript
abstract class Empleado {
    protected nombre: string;
    abstract calcularSalario(): number;
}
```
- Base para todas las categorías de empleados
- Tiene propiedades y métodos que deben ser implementados por las subclases

### 2. **Clase `Directo`**
Hereda de: `Empleado`

**Características:**
- Salario fijo base
- Descuentos automáticos:
  - Salud: 4%
  - Pensión: 6.5%
- Salario neto = Salario base - Salud - Pensión

**Método especial:**
- `calcularSalud()`: Calcula el 4% del salario base
- `calcularPension()`: Calcula el 6.5% del salario base

### 3. **Clase `Vendedor`**
Hereda de: `Directo`

**Características:**
- Hereda propiedades y descuentos de Directo
- Suma comisión por ventas al salario base
- **Comisión variable:**
  - 5.5% de las ventas si salario base ≤ $999.999
  - 4.5% de las ventas si salario base > $1.000.000
- Los descuentos se aplican al salario total (base + comisión)

### 4. **Clase `Freelance`**
Hereda de: `Empleado`

**Características:**
- No tiene descuentos
- Propiedades: `valorHora` y `horasTrabajadas`
- Salario = Valor Hora × Horas Trabajadas

### 5. **Clase `Promotor`**
Hereda de: `Empleado`

**Características:**
- Salario basado en dos componentes:
  - Volantes repartidos × Valor por volante
  - Compras realizadas × $17.000

### 6. **Clase `Nomina`**
Gestiona la nómina completa de la empresa

**Métodos principales:**
- `contratarEmpleado(empleado: Empleado)`: Agrega un empleado al registro
- `calcularNomina()`: Calcula e imprime en consola el salario de todos los empleados
- `listarDirectos()`: Filtra y lista solo empleados Directos
- `listarFreelancers()`: Filtra y lista solo empleados Freelance
- `listarPromotores()`: Filtra y lista solo empleados Promotores

## Modificadores de Acceso Utilizados

- **`public`**: Métodos accesibles desde cualquier lugar (getters y métodos públicos)
- **`protected`**: Propiedades y métodos accesibles solo por la clase y sus subclases
- **`private`**: Métodos internos de cálculo solo accesibles dentro de la clase

## Caso de Prueba

El programa ejecuta automáticamente un caso de prueba con 7 empleados:

| Empleado | Tipo | Datos | Salario Neto |
|----------|------|-------|--------------|
| Juan | Directo | $6.812.000 | $6.096.740 |
| Julián | Vendedor | Base: $2.410.000, Ventas: $62.106.200 | $4.658.277 |
| Johanna | Freelance | $120.000/hora, 79 horas | $9.480.000 |
| Carolina | Vendedor | Base: $998.000, Ventas: $71.589.600 | $4.417.208 |
| Pedro | Promotor | 974 volantes × $190, 68 compras | $1.341.060 |
| David | Directo | $3.578.000 | $3.202.310 |
| Gustavo | Freelance | $70.500/hora, 64 horas | $4.512.000 |

**Total Nómina: $33.707.595**

## Ejecución

### Requisitos
- Node.js v16+
- npm o yarn

### Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Compilar TypeScript a JavaScript
npm run build

# Ejecutar el programa
npm start

# O ejecutar directamente con ts-node
npm run dev
```

## Archivos Generados

- **`nomina.ts`**: Código fuente TypeScript con todas las clases
- **`tsconfig.json`**: Configuración del compilador TypeScript
- **`package.json`**: Dependencias del proyecto
- **`dist/nomina.js`**: Código compilado a JavaScript
- **`README.md`**: Este archivo

## Características Implementadas ✓

- [x] Clase abstracta `Empleado` con método abstracto `calcularSalario()`
- [x] Clase `Directo` con descuentos de Salud (4%) y Pensión (6.5%)
- [x] Clase `Vendedor` con comisiones variables según salario base
- [x] Clase `Freelance` sin descuentos
- [x] Clase `Promotor` con salario por volantes y compras
- [x] Clase `Nomina` con todos los métodos requeridos
- [x] Modificadores de acceso (public/private/protected)
- [x] Caso de prueba con datos exactos
- [x] Impresión de nómina total y listas separadas
- [x] Buenas prácticas de POO en TypeScript

## Notas de Desarrollo

- El código utiliza TypeScript strict mode para mayor seguridad de tipos
- Se implementan getters (`getNombre()`, `getSalarioBase()`, etc.) para acceso controlado a propiedades
- Los métodos de cálculo privados (`calcularSalud()`, `calcularPension()`, `calcularComision()`) encapsulan la lógica interna
- El formato de salida utiliza `toLocaleString()` para presentar números en formato colombiano
