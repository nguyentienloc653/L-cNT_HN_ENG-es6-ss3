const username: string = "Lộc";
const age: number = 20;
const job: string = "Developer";

function showInfo(name: string, age: number, job: string): void {
  console.log(`Tên: ${name}`);
  console.log(`Tuổi: ${age}`);
  console.log(`Nghề: ${job}`);
}

showInfo(username, age, job);
