import { fibs, recursiveFib } from "./fibonacci.js";

test.skip("fibs(3) will return [0,1,1]", () => {
    expect(fibs(3)).toEqual([0,1,1]);
});

test.skip("fibs(5) will return [0,1,1,2,3]", () => {
    expect(fibs(5)).toEqual([0,1,1,2,3]);
});

test.skip("fibs(8) will return [0,1,1,2,3,5,8,13]", () => {
    expect(fibs(8)).toEqual([0,1,1,2,3,5,8,13]);
});

test.skip("will return [0,1,1,2,3,5,8,13]", () => {
    expect(recursiveFib(0)).toEqual([]);
});
test.skip("will return [0,1,1,2,3,5,8,13]", () => {
    expect(recursiveFib(1)).toEqual([0]);
});

test.skip("will return [0,1,1,2,3,5,8,13]", () => {
    expect(recursiveFib(8)).toEqual([0,1,1,2,3,5,8,13]);
});
