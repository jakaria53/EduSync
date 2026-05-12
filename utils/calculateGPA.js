export default function calculateCGPA(results) {

  if (!results || results.length === 0) {
    return 0;
  }

  const totalGPA = results.reduce((sum, item) => {
    return sum + item.gpa;
  }, 0);

  return (totalGPA / results.length).toFixed(2);
}