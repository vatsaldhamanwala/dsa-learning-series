function insertAtBottom(stack: number[], value: number): void {
  // base case
  if (stack.length === 0) {
    stack.push(value);
    return;
  }

  // one case I will make and rest will handle by recursion
  const poppedElement = stack.pop()!;

  insertAtBottom(stack, value);

  // push back the popped element into stack
  stack.push(poppedElement);
}

// main
const stackOfNumbers: number[] = [];

stackOfNumbers.push(4);
stackOfNumbers.push(3);
stackOfNumbers.push(1);
stackOfNumbers.push(8);

insertAtBottom(stackOfNumbers, 55);

console.log(stackOfNumbers);
