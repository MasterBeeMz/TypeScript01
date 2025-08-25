// ประกาศ Interface
interface employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

// กำหนดข้อมูลพนักงาน
let employeeList: employee[] = [
  { id: 1, name: "สมชาย ใจดี", position: "Programmer", salary: 35000 },
  { id: 2, name: "วิภา รัตนโกสินทร์", position: "Designer", salary: 30000 },
  { id: 3, name: "อนันต์ สุขสบาย", position: "Manager", salary: 50000 }
];

// ฟังก์ชันค้นหาพนักงาน
function findEmployeeByName(name: string): employee | undefined {
  return employeeList.find(emp => emp.name === name);
}

// ทดสอบแสดงผล
console.log("=== ข้อมูลพนักงานทั้งหมด ===");
employeeList.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

let searchName = "วิภา รัตนโกสินทร์";
let result = findEmployeeByName(searchName);

console.log("\n=== ผลการค้นหา ===");
if (result) {
  console.log(`เจอพนักงาน: ID: ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`);
} else {
  console.log(`ไม่พบพนักงานชื่อ "${searchName}"`);
}
