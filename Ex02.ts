type callBackDelay = () => void;

const delayedCallback = (callBack: callBackDelay, delay: number) => {
  setTimeout(callBack, delay);
};

const handleDelay = () => {
  console.log("ok");
};

delayedCallback(handleDelay, 5000);
