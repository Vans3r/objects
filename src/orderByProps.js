export default function orderByProps(obj, order) {
  const result = [];
  const remainingKeys = [];
  order.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push({ key, value: obj[key] });
    }
  });
  for (const key in obj) {
    if (
      Object.prototype.hasOwnProperty.call(obj, key) &&
      !order.includes(key)
    ) {
      remainingKeys.push(key);
    }
  }
  remainingKeys.sort().forEach((key) => {
    result.push({ key, value: obj[key] });
  });
  return result;
}

