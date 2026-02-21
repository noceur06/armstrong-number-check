function armstrong(num) {
  let change = String(num).split("");
  let sum = 0;
  for (let i = 0; i < change.length; i++) {
    sum += Number(change[i]) ** change.length;
  }

  if (num === sum) {
    return true;
  } else {
    return false;
  }
}

console.log("the given number is", armstrong(153));
