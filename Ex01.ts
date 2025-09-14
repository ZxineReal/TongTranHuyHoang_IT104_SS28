    type callBackCalculates = (result: number) => void;

    const calculates = (a: number, b: number, callback: callBackCalculates) => {
    const sum = a + b;
    callback(sum);
    };

    const handleSum = (result: number) => {
    console.log(result);
    };

    calculates(1, 2, handleSum);
