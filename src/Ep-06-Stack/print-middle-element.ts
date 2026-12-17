function printMiddleElement(stack: number[], count: number, capacity: number): void {
  // edge case -> empty stack
  if (capacity === 0) return;

  const mid = Math.floor(capacity / 2);

  // base case
  if (count === mid) {
    console.log(`Middle element of stack is: ${stack[stack.length - 1]}`);
    return;
  }

  // pop element and let the other element take care by recursion
  //   const poppedElement = stack.pop()!;
  //   if (poppedElement === undefined) return; // edge case for getting not getting undefined in o/p -> Middle element of stack is: undefined

  stack.pop();
  count++;

  // recurse other element
  printMiddleElement(stack, count, capacity);

  // to see the popped elements after recursion completes so that original pop element don't vanished (optional)
  //   stack.push(poppedElement);
}

// main
const stackOfElements: number[] = [];

stackOfElements.push(10);
stackOfElements.push(20);
stackOfElements.push(30);
stackOfElements.push(40);
stackOfElements.push(50);
stackOfElements.push(60);

// printMiddleElement([], 0, stackOfElements.length); // get undefined in o/p -> Middle element of stack is: undefined

printMiddleElement(stackOfElements, 0, stackOfElements.length);

console.log(stackOfElements);
