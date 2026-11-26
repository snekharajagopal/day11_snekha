//Employees: active ones, average salary, top scorer
const employees = [
  { name: "Ravi", active: true, salary: 25000, score: 75 },
  { name: "Meena", active: true, salary: 55000, score: 54 },
  { name: "Arjun", active: false, salary: 35000, score: 93 },
  { name: "Priya", active: true, salary: 40000, score: 65 },
  { name: "Asha", active: false, salary: 23000, score: 86 },
  { name: "Paul", active: true, salary: 55000, score: 90 },
];
const activeOnes = employees.filter((employee) => employee.active);

const totalSalary = employees.reduce((total, employee) => {
  return total + employee.salary;
}, 0);

const averageSalary = totalSalary / employees.length;

const topScrorer = employees.reduce((top, employee) => {
  return employee.score > top.score ? employee : top;
});

const firstHigh = employees.find((employee) => employee.score > 90);

console.log("active ones", activeOnes);
console.log("average salary", averageSalary.toFixed(2));
console.log("top scorer", topScrorer);
console.log("first high score", firstHigh);
console.log("first high score", firstHigh?.score);
