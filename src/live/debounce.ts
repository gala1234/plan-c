export const debounceFunction = (fn: () => void, delay: number) => {
  let timeoutId: number | undefined;

  const debounce = () => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      fn();
    }, delay);
  };

  debounce.cancel = () => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
      timeoutId = undefined;
    }
  };
  return debounce;
};
