import { Empleado } from "./Empleado";

/**
 * Clase Promotor: empleado con salario por volantes y compras
 * Salario = (volantesRepartidos * valorVolante) + (comprasVolante * $17.000)
 */
export class Promotor extends Empleado {
    private volantesRepartidos: number;
    private valorVolante: number;
    private comprasVolante: number;

    constructor(
        nombre: string,
        volantesRepartidos: number,
        valorVolante: number,
        comprasVolante: number
    ) {
        super(nombre);
        this.volantesRepartidos = volantesRepartidos;
        this.valorVolante = valorVolante;
        this.comprasVolante = comprasVolante;
    }

    public getVolantesRepartidos(): number {
        return this.volantesRepartidos;
    }

    public getValorVolante(): number {
        return this.valorVolante;
    }

    public getComprasVolante(): number {
        return this.comprasVolante;
    }

    /**
     * Calcula el salario del Promotor
     * (Volantes Repartidos * Valor Volante) + (Compras Volante * $17.000)
     */
    public calcularSalario(): number {
        const salarioPorVolantes = this.volantesRepartidos * this.valorVolante;
        const salarioPorCompras = this.comprasVolante * 17000;
        return salarioPorVolantes + salarioPorCompras;
    }
}
