type MyForEachCallback<T> = (value: T, index: number, array: T[]) => void;

function myForEach<T>(array: T[], callback: MyForEachCallback<T>): void {
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}

const handleForEach = <T>(value: T, index: number, arr: T[]) => {
  console.log(`Vị trí: ${index} | Phần tử: ${value}, Mảng: [${arr.join(", ")}]`);
};

const numbersForEach: number[] = [1, 2, 3, 4, 5, 6];

myForEach(numbersForEach, handleForEach);
