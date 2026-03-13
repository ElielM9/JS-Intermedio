// Iteradores:
function createIterator(numbers) {
  let index = 0;

  return {
    next: () => {
      const end = index >= numbers.length;
      const value = !end ? numbers[index++] : undefined;

      return {
        end,
        value,
      };
    },
  };
}

const numbers = [1, 2, 3, 4, 5];

// Utilizar el iterador
const iterator = createIterator(numbers);

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
