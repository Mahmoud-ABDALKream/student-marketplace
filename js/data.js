// sample services (this is our fake database)
var services = [
  {
    id: 1,
    name: "Math Tutoring",
    category: "Tutoring",
    price: "100 EGP / hour",
    provider: "Ahmed Samir",
    phone: "01012345678",
    email: "ahmed.samir@student.edu",
    description: "Private lessons for Math 1 and Math 2. I explain the lectures step by step and solve old exam questions with you."
  },
  {
    id: 2,
    name: "English Conversation Practice",
    category: "Tutoring",
    price: "80 EGP / hour",
    provider: "Mona Hassan",
    phone: "01123456789",
    email: "mona.hassan@student.edu",
    description: "Practice speaking English in a relaxed way. Good for students who want to improve before interviews or presentations."
  },
  {
    id: 3,
    name: "Logo Design",
    category: "Graphic Design",
    price: "300 EGP",
    provider: "Omar Khaled",
    phone: "01234567890",
    email: "omar.khaled@student.edu",
    description: "I design a simple logo for your project or student club. You get 2 versions and the files in PNG and PDF."
  },
  {
    id: 4,
    name: "Social Media Post Design",
    category: "Graphic Design",
    price: "50 EGP / post",
    provider: "Sara Adel",
    phone: "01098765432",
    email: "sara.adel@student.edu",
    description: "Posters and posts for Facebook and Instagram. Send me the text and the colors you like and I will do the rest."
  },
  {
    id: 5,
    name: "Document Printing",
    category: "Printing",
    price: "1 EGP / page",
    provider: "Youssef Ali",
    phone: "01155544433",
    email: "youssef.ali@student.edu",
    description: "Black and white or color printing for reports and lecture notes. You can pick up the papers from the campus gate."
  },
  {
    id: 6,
    name: "Project Poster Printing",
    category: "Printing",
    price: "60 EGP",
    provider: "Youssef Ali",
    phone: "01155544433",
    email: "youssef.ali@student.edu",
    description: "A2 poster printing for graduation and course projects. Ready in one day."
  },
  {
    id: 7,
    name: "HTML and CSS Help",
    category: "Programming",
    price: "120 EGP / hour",
    provider: "Nada Mahmoud",
    phone: "01277788899",
    email: "nada.mahmoud@student.edu",
    description: "I help you understand HTML, CSS and basic JavaScript, and fix errors in your web pages."
  },
  {
    id: 8,
    name: "CV Writing",
    category: "Writing",
    price: "100 EGP",
    provider: "Mona Hassan",
    phone: "01123456789",
    email: "mona.hassan@student.edu",
    description: "I write and format a clean one-page CV in English. Delivered in Word and PDF within two days."
  }
];

var categories = ["Tutoring", "Graphic Design", "Printing", "Programming", "Writing"];
