// implementing stack using array -> push, pop, peek, size, isEmpty

class MyStack {
  private arrOfStack: number[] = [];
  private top: number = -1;
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  // add element
  push(value: number): void {
    if (this.top === this.capacity - 1) {
      console.log('Stack is overflow, you cannot add more elements');
      return undefined;
    }

    this.top++;
    this.arrOfStack[this.top] = value;

    console.log(`${value} added to stack`);
  }

  // remove element
  pop(): number | undefined {
    if (this.top === -1) {
      console.log('Stack is underflow, you cannot remove more elements');
      return undefined;
    }

    const poppedElement = (this.arrOfStack[this.top] = -1);

    this.top--;

    // console.log(`element remove from stack`);

    return poppedElement;
  }

  // view top element
  peek(): number | undefined {
    if (this.top === -1) {
      console.log('Stack is empty');
      return -1;
    }

    return this.arrOfStack[this.top];
  }

  // check size
  size(): number {
    return this.top + 1;
  }

  // check stack isEmpty
  isEmpty(): boolean {
    if (this.top === -1) return true;

    return false;
  }

  // traverse stack
  traverse(): void {
    while (this.top != -1) {
      console.log(this.peek());
      this.pop();
    }
  }

  print(): void {
    console.log(this.arrOfStack.slice(0, this.top + 1));
  }
}

// main
const stack = new MyStack(3);

// another way to traverse in stack just outside the class methods
// while (!stack.isEmpty) {
//   console.log(stack.peek());
//   stack.pop();
// }

stack.push(10);
stack.push(20);
stack.push(30);

stack.pop();

stack.traverse();

console.log(`top element is: ${stack.peek()}`);

console.log(`size of stack is: ${stack.size()}`);

console.log(`is stack empty?: ${stack.isEmpty()}`);

stack.print();
