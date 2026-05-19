import { Nomina } from "./Nomina";
import { Directo } from "./Directo";
import { Vendedor } from "./Vendedor";
import { Freelance } from "./Freelance";
import { Promotor } from "./Promotor";

/**
 * Crea y retorna una instancia de Nomina con los datos del caso de prueba
 */
function crearNominaConDatos(): Nomina {
    const nomina = new Nomina();

    nomina.contratarEmpleado(new Directo("Juan", 6812000));
    nomina.contratarEmpleado(new Vendedor("Julian", 2410000, 62106200));
    nomina.contratarEmpleado(new Freelance("Johanna", 120000, 79));
    nomina.contratarEmpleado(new Vendedor("Carolina", 998000, 71589600));
    nomina.contratarEmpleado(new Promotor("Pedro", 974, 190, 68));
    nomina.contratarEmpleado(new Directo("David", 3578000));
    nomina.contratarEmpleado(new Freelance("Gustavo", 70500, 64));

    return nomina;
}

function mostrarAyuda(): void {
    console.log("\nComandos válidos:");
    console.log("  (sin argumentos)        -> Muestra la nómina completa");
    console.log("  directos                -> Lista empleados directos");
    console.log("  freelance               -> Lista empleados freelance");
    console.log("  promotores              -> Lista empleados promotores");
    console.log("  empleado <Nombre>       -> Muestra salario neto del empleado (ignora mayúsculas)");
    console.log("");
}

// --- Punto de entrada CLI ---
const nomina = crearNominaConDatos();

const comando = process.argv[2];
const parametro = process.argv[3];

if (!comando) {
    // Comportamiento por defecto
    nomina.calcularNomina();
} else if (comando === "directos") {
    nomina.listarDirectos();
} else if (comando === "freelance") {
    nomina.listarFreelancers();
} else if (comando === "promotores") {
    nomina.listarPromotores();
} else if (comando === "vendedores") {
    nomina.listarVendedores();
} else if (comando === "empleado") {
    if (!parametro) {
        console.error("Por favor indique el nombre del empleado: empleado <Nombre>");
        mostrarAyuda();
    } else {
        nomina.buscarSalarioPorNombre(parametro);
    }
} else {
    console.error(`Comando desconocido: ${comando}`);
    mostrarAyuda();
}
