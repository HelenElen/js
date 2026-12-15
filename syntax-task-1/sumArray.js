export const sumArray = (myArr) => {
  if (!Array.isArray(myArr)) {
    throw new Error("Argument must be an array");
  } else {
    let isAllNumber = myArr.every((t) => {
      return typeof t == "number" && !isNaN(t);
    });

    if (!isAllNumber) {
      throw new Error("Array must contain only numbers");
    }
  }

  var result = myArr.reduce(function (sum, current) {
    return sum + current;
  }, 0);

  return result;
};
