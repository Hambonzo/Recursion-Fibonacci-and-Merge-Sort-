export function fibs(n) {
    let arr = [];
    for (let i = 0; i < n; i++) {
        if (i <= 1) {
            arr[i] = i;
        } else {
            arr[i] = (arr[i - 1]) + (arr[i - 2]);
        }
    }
    return arr;
}

export function recursiveFib(n) {
   console.log("This was printed recursively!")
    if(n === 0) {
        return [];
    }
    else if (n === 1){
        return [0];
    }
    else if (n === 2){
        return [0,1];
    }
    
    let arr = recursiveFib(n-1);
    let fibValue = arr[arr.length - 1] + arr[arr.length - 2];
    arr.push(fibValue);
    return arr;
}

console.log(recursiveFib(8));
