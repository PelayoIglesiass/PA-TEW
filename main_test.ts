import { assertEquals } from "https://deno.land/std@0.208.0/assert/mod.ts";

// Test 1: Prueba de unidad vacía
Deno.test("Cálculo básico: Comprobando que 1 es igual a 1...", () => {
  const x = 1;
  assertEquals(x, 1);
});

// Test 2: Prueba de lógica simple
Deno.test("Lógica simple: Comprobando que 10 + 20 = 30...", () => {
  const suma = 10 + 20;
  assertEquals(suma, 30);
});
