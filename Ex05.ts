type ConditionCallback = (result: boolean) => void;

function checkCondition(
  condition: boolean,
  callback: ConditionCallback,
  delay: number = 1000
): void {
  setTimeout(() => {
    callback(condition);
  }, delay);
}

const handleCheckCondition = (result: boolean) => {
  console.log(result ? "Điều kiện đúng" : "Điều kiện sai");
};

checkCondition(true, handleCheckCondition)
checkCondition(false, handleCheckCondition)
