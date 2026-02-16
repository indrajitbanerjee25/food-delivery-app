import { sum } from '../sum';
test('Sum function should calculate the sum of two functions', () => {
  const result = sum(3, 5);

  // it is called Assertion
  expect(result).toBe(8);
});
