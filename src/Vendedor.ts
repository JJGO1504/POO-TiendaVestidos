import { Directo } from "./Directo";

/**
 * Clase Vendedor: extiende Directo con comisiones por ventas
 * Comisión: 5.5% si salario base <= $999.999
 *          4.5% si salario base > $1.000.000
 */
export class Vendedor extends Directo {
    private ventasDelMes: number;

    constructor(nombre: string, salarioBase: number, ventasDelMes: number) {
        super(nombre, salarioBase);
        this.ventasDelMes = ventasDelMes;
    }

    public getVentasDelMes(): number {
        return this.ventasDelMes;
    }

    /**
     * Calcula la comisión según el salario base
     */
    private calcularComision(): number {
        const porcentajeComision = this.salarioBase <= 999999 ? 0.055 : 0.045;
        return this.ventasDelMes * porcentajeComision;
    }

    /**
     * Calcula el salario neto del Vendedor
     * (Salario Base + Comisión) - Salud - Pensión
     */
    public calcularSalario(): number {
        const salarioConComision = this.salarioBase + this.calcularComision();
        const salud = salarioConComision * 0.04;
        const pension = salarioConComision * 0.065;
        return salarioConComision - salud - pension;
    }
}
