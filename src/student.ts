// คลาสรายวิชา
class Course {
  subjectName: string;
  grade: number;

  constructor(subjectName: string, grade: number) {
    this.subjectName = subjectName;
    this.grade = grade;
  }
}

// คลาสนักศึกษา
class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID;
    this.name = name;
    this.courses = courses;
  }

  // เพิ่มรายวิชาใหม่
  addCourse(course: Course): void {
    this.courses.push(course);
  }

  // คำนวณเกรดเฉลี่ย
  getAverage(): number {
    if (this.courses.length === 0) return 0;
    let sum = this.courses.reduce((acc, c) => acc + c.grade, 0);
    return sum / this.courses.length;
  }

  // แสดงข้อมูลนักศึกษา
  displayInfo(): void {
    console.log(`รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
    console.log("รายวิชา:");
    this.courses.forEach(c => {
      console.log(`   - ${c.subjectName}: ${c.grade}`);
    });
    console.log(`เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
    console.log("-------------------------");
  }
}

// นักศึกษา 3 คน คนละ 4 วิชา
let s1 = new Student(1, "สมชาย", [
  new Course("คณิตศาสตร์", 3.5),
  new Course("วิทยาศาสตร์", 3.0),
  new Course("ภาษาอังกฤษ", 2.5),
  new Course("ประวัติศาสตร์", 3.0),
]);

let s2 = new Student(2, "วิภา", [
  new Course("คณิตศาสตร์", 4.0),
  new Course("วิทยาศาสตร์", 3.5),
  new Course("ภาษาอังกฤษ", 3.0),
  new Course("ศิลปะ", 2.5),
]);

let s3 = new Student(3, "อนันต์", [
  new Course("คณิตศาสตร์", 2.0),
  new Course("วิทยาศาสตร์", 2.5),
  new Course("ภาษาอังกฤษ", 3.0),
  new Course("ดนตรี", 3.5),
]);

let studentList: Student[] = [s1, s2, s3];

// แสดงข้อมูลนักศึกษาทุกคน
console.log("=== ก่อนเพิ่มรายวิชาใหม่ ===");
studentList.forEach(s => s.displayInfo());

// เพิ่มวิชาใหม่ให้แต่ละคน
s1.addCourse(new Course("ฟิสิกส์", 3.0));
s2.addCourse(new Course("ชีววิทยา", 3.5));
s3.addCourse(new Course("เคมี", 2.5));

// แสดงข้อมูลนักศึกษาทุกคน หลังเพิ่มวิชา
console.log("=== หลังเพิ่มรายวิชาใหม่ ===");
studentList.forEach(s => s.displayInfo());
