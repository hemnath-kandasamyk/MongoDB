use("Practice");

db.createCollection('rec');

db.rec.insertMany([
  {
    name: "Arun",
    age: 22,
    department: "CSE",
    gender: "Male",
    marks: 85,
    skills: ["Java", "MongoDB", "Python"],
    city: "Chennai",
    active: true,
    projects: 3
  },
  {
    name: "Bala",
    age: 21,
    department: "IT",
    gender: "Male",
    marks: 72,
    skills: ["Python", "SQL"],
    city: "Coimbatore",
    active: false,
    projects: 2
  },
  {
    name: "Charan",
    age: 23,
    department: "CSE",
    gender: "Male",
    marks: 91,
    skills: ["Java", "Spring", "MongoDB"],
    city: "Karur",
    active: true,
    projects: 5
  },
  {
    name: "Deepa",
    age: 22,
    department: "AI",
    gender: "Female",
    marks: 65,
    skills: ["Python", "ML", "MongoDB"],
    city: "Salem",
    active: true,
    projects: 4
  },
  {
    name: "Priya",
    age: 20,
    department: "ECE",
    gender: "Female",
    marks: 88,
    skills: ["C", "Python", "IoT"],
    city: "Madurai",
    active: true,
    projects: 2
  },
  {
    name: "Karthik",
    age: 24,
    department: "CSE",
    gender: "Male",
    marks: 55,
    skills: ["Java", "HTML"],
    city: "Trichy",
    active: false,
    projects: 1
  },
  {
    name: "Divya",
    age: 21,
    department: "AI",
    gender: "Female",
    marks: 95,
    skills: ["Python", "TensorFlow", "ML"],
    city: "Chennai",
    active: true,
    projects: 6
  },
  {
    name: "Rahul",
    age: 22,
    department: "IT",
    gender: "Male",
    marks: 78,
    skills: ["JavaScript", "React", "Node.js"],
    city: "Bangalore",
    active: true,
    projects: 3
  },
  {
    name: "Sneha",
    age: 23,
    department: "CSE",
    gender: "Female",
    marks: 82,
    skills: ["Java", "SQL", "MongoDB"],
    city: "Coimbatore",
    active: false,
    projects: 4
  },
  {
    name: "Vijay",
    age: 21,
    department: "MECH",
    gender: "Male",
    marks: 68,
    skills: ["AutoCAD", "Python"],
    city: "Salem",
    active: true,
    projects: 2
  },
  {
    name: "Nisha",
    age: 22,
    department: "AI",
    gender: "Female",
    marks: 89,
    skills: ["Python", "ML", "Deep Learning"],
    city: "Karur",
    active: true,
    projects: 5
  },
  {
    name: "Sanjay",
    age: 25,
    department: "CSE",
    gender: "Male",
    marks: 45,
    skills: ["C++", "DSA"],
    city: "Madurai",
    active: false,
    projects: 1
  },
  {
    name: "Meena",
    age: 20,
    department: "IT",
    gender: "Female",
    marks: 76,
    skills: ["HTML", "CSS", "JavaScript"],
    city: "Trichy",
    active: true,
    projects: 3
  },
  {
    name: "Ajay",
    age: 23,
    department: "ECE",
    gender: "Male",
    marks: 93,
    skills: ["Embedded C", "IoT", "Python"],
    city: "Chennai",
    active: true,
    projects: 4
  },
  {
    name: "Kavya",
    age: 21,
    department: "CSE",
    gender: "Female",
    marks: 61,
    skills: ["Java", "SQL"],
    city: "Bangalore",
    active: false,
    projects: 2
  },
  {
    name: "Manoj",
    age: 24,
    department: "AI",
    gender: "Male",
    marks: 87,
    skills: ["Python", "MongoDB", "NLP"],
    city: "Coimbatore",
    active: true,
    projects: 5
  },
  {
    name: "Ramya",
    age: 22,
    department: "IT",
    gender: "Female",
    marks: 99,
    skills: ["React", "Node.js", "MongoDB"],
    city: "Salem",
    active: true,
    projects: 7
  },
  {
    name: "Suresh",
    age: 20,
    department: "MECH",
    gender: "Male",
    marks: 52,
    skills: ["AutoCAD", "C"],
    city: "Karur",
    active: false,
    projects: 1
  },
  {
    name: "Anitha",
    age: 23,
    department: "AI",
    gender: "Female",
    marks: 81,
    skills: ["Python", "ML", "SQL"],
    city: "Madurai",
    active: true,
    projects: 4
  },
  {
    name: "Praveen",
    age: 22,
    department: "CSE",
    gender: "Male",
    marks: 74,
    skills: ["Java", "DSA", "Spring"],
    city: "Trichy",
    active: true,
    projects: 3
  }
]);


db.rec.countDocuments();
