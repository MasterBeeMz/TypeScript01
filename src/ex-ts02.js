const students = ["พศวีร์", "มาร์คคริส", "ขุนพล", "ชุติวัฒน์",
    "คิมจินวุค", "ชญานนท์", "ณัฐกิตติ์", "ภูธัชชัย",
    "เดชาวัต", "อชิรกรณ์", "จั๋งธีร์", "ภีมวสุ"
];
function listStudents(names) {
    for (const n of names) {
        console.log("Student:", n);
    }
    //FOR EACH
    names.forEach(n => console.log("Student(forEach):", n));
    //MAP
    const upperNames = names.map(n => n.toUpperCase());
    console.log("Uppercase Names:", upperNames);
}
listStudents(students);
console.log("Total Students:", students.length);
export {};
//# sourceMappingURL=ex-ts02.js.map