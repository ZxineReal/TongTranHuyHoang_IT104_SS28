type NextCallback = () => void;

function task1(next: NextCallback): void {
  setTimeout(() => {
    console.log("Task 1 được thực thi");
    next();
  }, 1000);
}

function task2(next: NextCallback): void {
  setTimeout(() => {
    console.log("Task 2 được thực thi");
    next();
  }, 1500);
}

function task3(next: NextCallback): void {
  setTimeout(() => {
    console.log("Task 3 được thực thi");
    next();
  }, 2000);
}

task1(() => {
  task2(() => {
    task3(() => {
      console.log("Hoàn thành !");
    });
  });
});
