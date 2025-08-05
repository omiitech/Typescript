function checkSign(num: number): string {
  return num > 0 ? 'Positive' : num < 0 ? 'Negative' : 'Zero';
}
console.log(checkSign(-5));
