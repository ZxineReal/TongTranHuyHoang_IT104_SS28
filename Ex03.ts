type CallBackProcess<T> = (value: T) => void;

function processArray<T>(array: T[], callback: CallBackProcess<T>): void {
  array.forEach((value, index) => {
    setTimeout(() => {
      callback(value);
    }, index * 1000);
  });
}

const numbers: number[] = [1, 2, 3, 4, 5];

const handleProcess = (item: number): void => {
  console.log("Phần tử thứ:", item);
};

processArray(numbers, handleProcess);
