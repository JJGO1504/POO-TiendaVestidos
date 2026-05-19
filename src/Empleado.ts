/**
 * Clase abstracta que representa un empleado
 */
export abstract class Empleado {
    protected nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    public getNombre(): string {
        return this.nombre;
    }

    /**
     * Método abstracto que debe ser implementado por las subclases
     */
    abstract calcularSalario(): number;
}
