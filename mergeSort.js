export function mergeSort(arr) {
    return sortHelper(arr, 0, arr.length - 1);
}

function sortHelper(arr, low, high) {
    if (low < high) {
        let mid = Math.floor((low + high) / 2);
        sortHelper(arr, low, mid);
        sortHelper(arr, mid + 1, high);
        merge(arr, low, mid, high);
    }
    return arr;
}

function merge(arr, low, mid, high) {
    let i = low;
    let j = mid + 1;
    let k = low;
    let tempArr = []

    while (i <= mid && j <= high) {
        if (arr[i] < arr[j]) {
            tempArr[k++] = arr[i++];
        } else {
            tempArr[k++] = arr[j++]
        }
    }

    while (i <= mid) {
        tempArr[k++] = arr[i++];
    }
    while (j <= high) {
        tempArr[k++] = arr[j++];
    }

    for(let index = low; index <= high; index++) {
        arr[index] = tempArr[index];
    }
}

//console.log(mergeSort([3,2,1,13,8,5,0,1]));

