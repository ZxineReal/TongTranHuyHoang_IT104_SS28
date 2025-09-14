type FilterCallback<T> = (item: T, searchValue: T, index: number, array: T[]) => boolean;

function myFilter<T>(array: T[], searchValue: T, callback: FilterCallback<T>): T[] {
  const result: T[] = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], searchValue, i, array)) {
      result.push(array[i]);
    }
  }
  return result;
}

const filterNumbers: number[] = [1, 2, 2, 3, 4, 5, 6];

const callback = (item: number, searchValue: number): boolean => item === searchValue;

console.log(myFilter(filterNumbers, 2, callback));
console.log(myFilter(filterNumbers, 10, callback)); 
