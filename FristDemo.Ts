// FristDemo.ts
export function sum(a: number, b: number): number {
    return a + b;
}

const [, , rawA, rawB] = process.argv;
const a = rawA !== undefined ? Number(rawA) : 1;
const b = rawB !== undefined ? Number(rawB) : 2;

if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Please provide two numbers, e.g. `ts-node FristDemo.ts 3 4`');
    process.exit(1);
}

console.log(`${a} + ${b} = ${sum(a, b)}`);