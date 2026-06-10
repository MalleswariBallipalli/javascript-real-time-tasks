

const students = [
  { id: 1, name: "Raghav", department: "CSE", mark: 95 },
  { id: 2, name: "Pranati", department: "ECE", mark: 82 },
  { id: 3, name: "Klinkara", department: "IT", mark: 45 },
  { id: 4, name: "Anshu", department: "EEE", mark: 77 },
  { id: 5, name: "Sam", department: "CSE", mark: 68 }
];

let totalMarks = 0;

for (let s of students) {
  console.log("Student:", s.name);
  totalMarks += s.mark;
}

console.log("Total Marks:", totalMarks);

console.log("Above 80 Students:");
for (let s of students) {
  if (s.mark > 80) console.log(s.name);
}

function getGrade(mark) {
  if (mark >= 90) return "A";
  else if (mark >= 75) return "B";
  else if (mark >= 50) return "C";
  else return "Fail";
}

for (let s of students) {
  console.log(s.name, "Grade:", getGrade(s.mark));
}

function printStudentDetails(student) {
  console.log(student);
}

for (let s of students) {
  printStudentDetails(s);
}




const employees = [
  { id: 1, name: "Rajat", salary: 35000, department: "HR" },
  { id: 2, name: "Sourav", salary: 50000, department: "IT" },
  { id: 3, name: "Kalyani", salary: 25000, department: "Finance" }
];

let totalSalary = 0;

for (let e of employees) {
  console.log(e.name);
  totalSalary += e.salary;
}

console.log("Total Salary:", totalSalary);

console.log("Above 30000:");
for (let e of employees) {
  if (e.salary > 30000) console.log(e.name);
}

for (let e of employees) {
  switch (e.department) {
    case "HR":
      console.log(e.name, "- Human Resources");
      break;
    case "IT":
      console.log(e.name, "- Information Technology");
      break;
    case "Finance":
      console.log(e.name, "- Finance Department");
      break;
  }
}

function payrollReport(callback) {
  callback();
}

payrollReport(() => {
  console.log("Payroll Report Generated");
});




const foods = [
  { id: 1, foodName: " Mutton Biryani", price: 400, category: "Main" },
  { id: 2, foodName: "Tacos", price: 750, category: "FastFood" },
  { id: 3, foodName: "Malva Pudding", price: 350, category: "Dessert" }
];

let totalFood = 0;

for (let f of foods) {
  console.log(f.foodName);
  totalFood += f.price;
}

console.log("Total Food Value:", totalFood);

for (let f of foods) {
  if (f.price > 200) console.log("Above 200:", f.foodName);
}

for (let f of foods) {
  switch (f.category) {
    case "Main":
      console.log(f.foodName, "- Main Course");
      break;
    case "FastFood":
      console.log(f.foodName, "- Fast Food");
      break;
    case "Dessert":
      console.log(f.foodName, "- Dessert");
      break;
  }
}

function orderConfirm(callback) {
  callback();
}

orderConfirm(() => {
  console.log("Order Confirmed");
});



const movies = [
  { movieName: "Hi Nanna", ticketPrice: 200, availableSeats: 50, language: "Telugu" },
  { movieName: "Sita Ramam", ticketPrice: 180, availableSeats: 0, language: "Tamil" }
];

let totalSeats = 0;

for (let m of movies) {
  console.log(m.movieName);
  totalSeats += m.availableSeats;
}

console.log("Total Seats:", totalSeats);

for (let m of movies) {
  console.log(
    m.movieName,
    m.availableSeats > 0 ? "Booking Available" : "House Full"
  );
}

for (let m of movies) {
  switch (m.language) {
    case "Telugu":
      console.log(m.movieName, "- Telugu Movie");
      break;
    case "Tamil":
      console.log(m.movieName, "- Tamil Movie");
      break;
  }
}

function booking(callback) {
  callback();
}

booking(() => {
  console.log("Booking Successful");
});



const patients = [
  { patientId: 1, patientName: "Ayesha", age: 65, disease: "Heart" },
  { patientId: 2, patientName: "Arya", age: 72, disease: "Bone" },
  { patientId: 3, patientName: "Virat", age: 45, disease: "Skin" }
];

for (let p of patients) {
  console.log(p.patientName);
}

console.log("Total Patients:", patients.length);

for (let p of patients) {
  if (p.age > 60) console.log("Senior:", p.patientName);
}

for (let p of patients) {
  switch (p.disease) {
    case "Heart":
      console.log(p.patientName, "- Cardiology");
      break;
    case "Bone":
      console.log(p.patientName, "- Orthopedic");
      break;
    case "Skin":
      console.log(p.patientName, "- Dermatology");
      break;
  }
}

function appointment(callback) {
  callback();
}

appointment(() => {
  console.log("Appointment Confirmed");
});



const books = [
  { bookId: 1, bookName: "JavaScript", author: "John", price: 700 },
  { bookId: 2, bookName: "HTML", author: "David", price: 300 },
  { bookId: 3, bookName: "CSS", author: "Mark", price: 550 }
];

let totalBookValue = 0;

for (let b of books) {
  console.log(b.bookName);
  totalBookValue += b.price;
}

console.log("Total Book Value:", totalBookValue);

for (let b of books) {
  if (b.price > 500) console.log("Premium Book:", b.bookName);
}

for (let b of books) {
  switch (true) {
    case b.price <= 300:
      console.log(b.bookName, "- Basic Category");
      break;
    case b.price <= 600:
      console.log(b.bookName, "- Medium Category");
      break;
    default:
      console.log(b.bookName, "- Premium Category");
  }
}

function issueBook(name) {
  return name + " Issued Successfully";
}

console.log(issueBook("JavaScript"));






const products = [
  { productName: "Laptop", price: 50000, stock: 5 },
  { productName: "Mouse", price: 500, stock: 20 },
  { productName: "Keyboard", price: 1500, stock: 8 }
];

let inventoryValue = 0;

for (let p of products) {
  console.log(p.productName);

  inventoryValue += p.price * p.stock;

  if (p.stock < 10) {
    console.log(p.productName, "Low Stock");
  } else {
    console.log(p.productName, "In Stock");
  }
}

function productReport(callback) {
  callback();
}

productReport(() => {
  console.log("Product Report Generated");
});

console.log("Inventory Value:", inventoryValue);

const applicants = [
  { name: "Revanth", age: 19, percentage: 85, department: "CSE" },
  { name: "Pihu", age: 17, percentage: 90, department: "ECE" },
  { name: "Karunya", age: 20, percentage: 55, department: "IT" }
];

let eligible = 0;

for (let a of applicants) {
  console.log(a.name);

  if (a.age >= 18 && a.percentage >= 60) {
    eligible++;
  }

  switch (a.department) {
    case "CSE":
      console.log(a.name, "- Computer Science");
      break;
    case "ECE":
      console.log(a.name, "- Electronics");
      break;
    case "IT":
      console.log(a.name, "- Information Technology");
      break;
  }
}

console.log("Eligible Students:", eligible);

function admission(callback) {
  callback();
}

admission(() => {
  console.log("Admission Process Completed");
});





const passengers = [
  {
    passengerId: 1,
    name: "Abhi",
    seatNumber: 10,
    ticketPrice: 500,
    type: "AC"
  },
  {
    passengerId: 2,
    name: "Srilakshmi",
    seatNumber: 11,
    ticketPrice: 500,
    type: "Sleeper"
  },
  {
    passengerId: 3,
    name: "Srinu",
    seatNumber: 12,
    ticketPrice: 500,
    type: "AC"
  }
];

let totalCollection = 0;

for (let p of passengers) {
  console.log(p.name);
  totalCollection += 500;

  switch (p.type) {
    case "AC":
      console.log(p.name, "- AC Bus");
      break;
    case "Sleeper":
      console.log(p.name, "- Sleeper Bus");
      break;
  }
}

console.log("Total Collection:", totalCollection);

function ticket(callback) {
  callback();
}

ticket(() => {
  console.log("Ticket Confirmed");
});





const mobiles = [
  { brand: "Samsung", model: "S24", price: 80000, stock: 5 },
  { brand: "Redmi", model: "Note 13", price: 18000, stock: 15 },
  { brand: "Apple", model: "iPhone 15", price: 75000, stock: 4 }
];

let stockValue = 0;

for (let m of mobiles) {
  console.log(m.brand, m.model);
  stockValue += m.price * m.stock;

  if (m.price > 20000) {
    console.log(m.model, "- Premium Mobile");
  }

  switch (m.brand) {
    case "Samsung":
      console.log(m.model, "- Samsung Brand");
      break;
    case "Redmi":
      console.log(m.model, "- Xiaomi Brand");
      break;
    case "Apple":
      console.log(m.model, "- Apple Brand");
      break;
  }
}

console.log("Stock Value:", stockValue);

function sales(callback) {
  callback();
}

sales(() => {
  console.log("Sales Report Generated");
});