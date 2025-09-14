type NumberCallback = (value: number) => void;

function displayNumbers(callback: NumberCallback, delay: number): void {
  let current = 1;

  setInterval(() => {
    callback(current);
    current++;
  }, delay);
}

const handleLogNumber = (value: number) => {
  console.log("Số thứ tự:", value);
};

displayNumbers(handleLogNumber, 1000);
