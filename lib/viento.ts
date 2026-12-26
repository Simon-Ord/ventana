export type Semaforo = "verde" | "amarillo" | "rojo" | "sin-datos";

export function evaluarViento(rafaga: number | null): Semaforo {

    if (rafaga === null || !Number.isFinite(rafaga)) {
        return "sin-datos";
    }
    
    if (rafaga < 30) {
        return "verde";
    } else if (rafaga <= 40) {
        return "amarillo";
    } else 
        return "rojo";
}