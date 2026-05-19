import { Empleado } from "./Empleado";

/**
 * Clase Directo: empleado con salario fijo
 * Tiene descuentos por salud (4%) y pensión (6.5%)
 */
export class Directo extends Empleado {
    protected salarioBase: number;

    constructor(nombre: string, salarioBase: number) {
        super(nombre);
        this.salarioBase = salarioBase;
    }

    public getSalarioBase(): number {
        return this.salarioBase;
    }

    /**
     * Calcula el descuento de salud (4%)
     */
    protected calcularSalud(): number {
        return this.salarioBase * 0.04;
    }

    /**
     * Calcula el descuento de pensión (6.5%)
     */
    protected calcularPension(): number {
        return this.salarioBase * 0.065;
    }

    /**
     * Calcula el salario neto del Directo
     * Salario Base - Salud - Pensión
     */
    public calcularSalario(): number {
        const salud = this.calcularSalud();
        const pension = this.calcularPension();
        return this.salarioBase - salud - pension;
    }
}
