const usedNumbers = new Set();

export function generateUnique7Digit() {
  let num;
  do {
    num = Math.floor(1000000 + Math.random() * 9000000);
  } while (usedNumbers.has(num));

  usedNumbers.add(num);
  return num;
}
