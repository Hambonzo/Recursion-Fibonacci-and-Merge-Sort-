import { mergeSort } from "./mergeSort";

test("mergeSort([]) will return []", () => {
    expect(mergeSort([])).toEqual([]);
});

test("mergeSort([75]) will return [75]", () => {
    expect(mergeSort([75])).toEqual([75]);
});

test("mergeSort([1,2,3,4,5]) will return [1,2,3,4,5]", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});

test("mergeSort([3,2,1,13,8,5,0,1]) will return [0,1,1,2,3,5,8,13]", () => {
    expect(mergeSort([3,2,1,13,8,5,0,1])).toEqual([0,1,1,2,3,5,8,13]);
}); 