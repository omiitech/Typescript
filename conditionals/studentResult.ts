function studentResult(score: number): string {
  if (score >= 90) return 'A';
  else if (score >= 75) return 'B';
  else if (score >= 50) return 'C';
  else return 'Fail';
}
console.log('Grade:', studentResult(82));
