import { Empleado } from "./Empleado";

/**
 * Clase Freelance: empleado por horas
 * Salario = valorHora * horasTrabajadas (sin descuentos)
 */
export class Freelance extends Empleado {
    private valorHora: number;
    private horasTrabajadas: number;

    constructor(nombre: string, valorHora: number, horasTrabajadas: number) {
        super(nombre);
        this.valorHora = valorHora;
        this.horasTrabajadas = horasTrabajadas;
    }

    public getValorHora(): number {
        return this.valorHora;
    }

    public getHorasTrabajadas(): number {
        return this.horasTrabajadas;
    }

    /**
     * Calcula el salario del Freelance
     * Valor Hora * Horas Trabajadas (sin descuentos)
     */
    public calcularSalario(): number {
        return this.valorHora * this.horasTrabajadas;
    }
}
