import {describe, expect, it} from "vitest";
import { evaluarViento } from "./viento";

describe("evaluarViento", () => {
    it("da verde con 29 km/h", () => {
        expect(evaluarViento(29)).toBe("verde");
    })
    it("da amarillo entre 30 y 40 km/h", () => {
        expect(evaluarViento(30)).toBe("amarillo");
        expect(evaluarViento(40)).toBe("amarillo");
    })
    it("da rojo con 41 km/h", () => {
        expect(evaluarViento(41)).toBe("rojo");
    })
    it("da sin datos si no se ingresan numeros", () => {
        expect(evaluarViento(null)).toBe("sin-datos");
        expect(evaluarViento(NaN)).toBe("sin-datos");
    })
})