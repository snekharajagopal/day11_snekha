//. Print a user card using destructuring, defaults, and a multiline template literal
const user = {
  name: "Asha",
  role: "Trainee",
  city: "chennai",
  skills: ["HTML", "CSS"],
};
const printCard = ({
  name = "unknown",
  role = "not provided",
  city = "not provided",
  skills = [],
} = {}) => {
  const card = `
          card
       name:${name}
       role:${role}
       city:${city}
       skills:${skills.join(", ")}
       `;
  console.log(card);
};
printCard(user);
