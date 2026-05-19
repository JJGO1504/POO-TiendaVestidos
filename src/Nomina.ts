import { Empleado } from "./Empleado";
import { Directo } from "./Directo";
import { Vendedor } from "./Vendedor";
import { Freelance } from "./Freelance";
import { Promotor } from "./Promotor";

/**
 * Clase Nómina: gestiona la nómina de empleados
 */
export class Nomina {
    private empleados: Empleado[] = [];

    /**
     * Contrata un nuevo empleado
     */
    public contratarEmpleado(empleado: Empleado): void {
        this.empleados.push(empleado);
    }

    /**
     * Calcula y imprime en consola la nómina de todos los empleados
     */
    public calcularNomina(): void {
        console.log("\n" + "=".repeat(80));
        console.log("NÓMINA TOTAL - TIENDA DE VESTIDOS".padEnd(80));
        console.log("=".repeat(80));
        console.log("");

        let totalNomina = 0;

        this.empleados.forEach((empleado) => {
            const salario = empleado.calcularSalario();
            const tipoEmpleado = this.obtenerTipoEmpleado(empleado);
            totalNomina += salario;

            console.log(`${empleado.getNombre().padEnd(20)} (${tipoEmpleado.padEnd(12)}) $${salario.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`);
        });

        console.log("");
        console.log("-".repeat(80));
        console.log(
            `${"TOTAL NÓMINA".padEnd(32)} $${totalNomina.toLocaleString("es-CO", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
            })}`
        );
        console.log("=".repeat(80));
    }

    /**
     * Lista todos los empleados de tipo Directo
     */
    public listarDirectos(): void {
        const directos = this.empleados.filter((emp) => emp instanceof Directo && !(emp instanceof Vendedor));

        console.log("\n" + "=".repeat(80));
        console.log("EMPLEADOS DIRECTOS".padEnd(80));
        console.log("=".repeat(80));

        if (directos.length === 0) {
            console.log("No hay empleados directos contratados.");
        } else {
            directos.forEach((emp) => {
                if (emp instanceof Directo) {
                    const salario = emp.calcularSalario();
                    console.log(`${emp.getNombre().padEnd(30)} Salario Base: $${(emp as Directo).getSalarioBase().toLocaleString("es-CO")} | Neto: $${salario.toLocaleString("es-CO")}`);
                }
            });
        }
        console.log("=".repeat(80));
    }

    /**
     * Lista todos los empleados de tipo Freelance
     */
    public listarFreelancers(): void {
        const freelancers = this.empleados.filter((emp) => emp instanceof Freelance);

        console.log("\n" + "=".repeat(80));
        console.log("EMPLEADOS FREELANCE".padEnd(80));
        console.log("=".repeat(80));

        if (freelancers.length === 0) {
            console.log("No hay empleados freelance contratados.");
        } else {
            freelancers.forEach((emp) => {
                if (emp instanceof Freelance) {
                    const salario = emp.calcularSalario();
                    console.log(
                        `${emp.getNombre().padEnd(30)} Valor/Hora: $${(emp as Freelance).getValorHora().toLocaleString("es-CO")} | Horas: ${(emp as Freelance).getHorasTrabajadas()} | Neto: $${salario.toLocaleString("es-CO")}`
                    );
                }
            });
        }
        console.log("=".repeat(80));
    }

    /**
     * Lista todos los empleados de tipo Promotor
     */
    public listarPromotores(): void {
        const promotores = this.empleados.filter((emp) => emp instanceof Promotor);

        console.log("\n" + "=".repeat(80));
        console.log("EMPLEADOS PROMOTORES".padEnd(80));
        console.log("=".repeat(80));

        if (promotores.length === 0) {
            console.log("No hay empleados promotores contratados.");
        } else {
            promotores.forEach((emp) => {
                if (emp instanceof Promotor) {
                    const salario = emp.calcularSalario();
                    console.log(
                        `${emp.getNombre().padEnd(30)} Volantes: ${(emp as Promotor).getVolantesRepartidos()} | Compras: ${(emp as Promotor).getComprasVolante()} | Neto: $${salario.toLocaleString("es-CO")}`
                    );
                }
            });
        }
        console.log("=".repeat(80));
    }

    /**
     * Lista todos los empleados de tipo Vendedor
     */
    public listarVendedores(): void {
        const vendedores = this.empleados.filter((emp) => emp instanceof Vendedor);

        console.log("\n" + "=".repeat(80));
        console.log("EMPLEADOS VENDEDORES".padEnd(80));
        console.log("=".repeat(80));

        if (vendedores.length === 0) {
            console.log("No hay empleados vendedores contratados.");
        } else {
            vendedores.forEach((emp) => {
                if (emp instanceof Vendedor) {
                    const salario = emp.calcularSalario();
                    console.log(
                        `${emp.getNombre().padEnd(30)} Salario Base: $${(emp as Vendedor).getSalarioBase().toLocaleString("es-CO")} | Ventas: $${(emp as Vendedor).getVentasDelMes().toLocaleString("es-CO")} | Neto: $${salario.toLocaleString("es-CO")}`
                    );
                }
            });
        }
        console.log("=".repeat(80));
    }

    /**
     * Obtiene el tipo de empleado como string
     */
    private obtenerTipoEmpleado(empleado: Empleado): string {
        if (empleado instanceof Vendedor) {
            return "Vendedor";
        } else if (empleado instanceof Directo) {
            return "Directo";
        } else if (empleado instanceof Freelance) {
            return "Freelance";
        } else if (empleado instanceof Promotor) {
            return "Promotor";
        }
        return "Desconocido";
    }

    /**
     * Busca un empleado por nombre (ignorando mayúsculas/minúsculas), calcula su salario
     * e imprime un bloque formateado con el neto a pagar. Si no existe, muestra error.
     */
    public buscarSalarioPorNombre(nombreBuscar: string): void {
        const nombreLower = nombreBuscar.trim().toLowerCase();
        const empleado = this.empleados.find((emp) => emp.getNombre().toLowerCase() === nombreLower);

        if (!empleado) {
            console.error(`Empleado "${nombreBuscar}" no encontrado en la nómina.`);
            return;
        }

        const salario = empleado.calcularSalario();
        console.log("\n" + "=".repeat(50));
        console.log(`${empleado.getNombre().padEnd(30)} Neto a pagar: $${salario.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`);
        console.log("=".repeat(50) + "\n");
    }
}
