//Tienes una función makeCounter() que dentro declara let count = 0 y devuelve un objeto con dos funciones: increment(), que suma 1, y get(), que devuelve count.
//Si haces const a = makeCounter(); const b = makeCounter(); y llamas a a.increment() dos veces, ¿cuánto devuelve b.get()? ¿Y por qué?

export const makeCounter = () => {
  let count = 0;
  const object = {
    increment: () => (count = count + 1),
    get: () => count,
  };
  return object;
};
