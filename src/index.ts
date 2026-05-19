import { Nomina } from "./Nomina";
import { Directo } from "./Directo";
import { Vendedor } from "./Vendedor";
import { Freelance } from "./Freelance";
import { Promotor } from "./Promotor";

/**
 * Caso de prueba con los datos exactos del negocio
 */
function ejecutarCasosDePrueba(): void {
    console.log("\n");
    console.log("╔" + "═".repeat(78) + "╗");
    console.log("║" + "SISTEMA DE GESTIÓN DE NÓMINA - TIENDA DE VESTIDOS".padStart(65).padEnd(79) + "║");
    console.log("╚" + "═".repeat(78) + "╝");

    // Crear instancia de Nómina
    const nomina = new Nomina();

    // Contratar empleados
    nomina.contratarEmpleado(new Directo("Juan", 6812000));
    nomina.contratarEmpleado(new Vendedor("Julián", 2410000, 62106200));
    nomina.contratarEmpleado(new Freelance("Johanna", 120000, 79));
    nomina.contratarEmpleado(new Vendedor("Carolina", 998000, 71589600));
    nomina.contratarEmpleado(new Promotor("Pedro", 974, 190, 68));
    nomina.contratarEmpleado(new Directo("David", 3578000));
    nomina.contratarEmpleado(new Freelance("Gustavo", 70500, 64));

    // Calcular y mostrar nómina completa
    nomina.calcularNomina();

    // Listar empleados por categoría
    nomina.listarDirectos();
    nomina.listarFreelancers();
    nomina.listarPromotores();

    console.log("\n");
}

// Ejecutar caso de prueba
ejecutarCasosDePrueba();
