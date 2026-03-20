const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

function encode(num) {
  let str = "";
  while (num > 0) {
    let rem = num % 58;
    str = BASE58[rem] + str;
    num = Math.floor(num / 58);
  }
  return str;
}

module.exports = { encode };
