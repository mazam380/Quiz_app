function showPopup() {
alert("Assalum Alaikum! Welcome to C++ Learning Quiz App (m_azam_dev)") 
}
window.onload = showPopup

var quizData = [
  {
    quizQuestion: "Q1. Who developed C++ language?",
    otp1_Text: "Bjarne Stroustrup",
    opt2_Text: "Dennis Ritchie",
    opt3_Text: "James Gosling",
    opt4_Text: "Guido van Rossum",
    answer: "Bjarne Stroustrup"
  },
  {
    quizQuestion: "Q2. C++ is an extension of which language?",
    otp1_Text: "Java",
    opt2_Text: "C",
    opt3_Text: "Python",
    opt4_Text: "C#",
    answer: "C"
  },
  {
    quizQuestion: "Q3. Which symbol is used to end a statement in C++?",
    otp1_Text: ".",
    opt2_Text: ",",
    opt3_Text: ";",
    opt4_Text: ":",
    answer: ";"
  },
  {
    quizQuestion: "Q4. Which function is the entry point of C++ program?",
    otp1_Text: "start()",
    opt2_Text: "run()",
    opt3_Text: "main()",
    opt4_Text: "init()",
    answer: "main()"
  },
  {
    quizQuestion: "Q5. Which header file is used for input/output?",
    otp1_Text: "<stdio.h>",
    opt2_Text: "<iostream>",
    opt3_Text: "<conio.h>",
    opt4_Text: "<fstream>",
    answer: "<iostream>"
  },
  {
    quizQuestion: "Q6. Which operator is used for output in C++?",
    otp1_Text: "<<",
    opt2_Text: ">>",
    opt3_Text: "=",
    opt4_Text: "->",
    answer: "<<"
  },
  {
    quizQuestion: "Q7. Which operator is used for input?",
    otp1_Text: "<<",
    opt2_Text: ">>",
    opt3_Text: "::",
    opt4_Text: "==",
    answer: ">>"
  },
  {
    quizQuestion: "Q8. Which keyword is used to declare a variable?",
    otp1_Text: "var",
    opt2_Text: "let",
    opt3_Text: "int",
    opt4_Text: "declare",
    answer: "int"
  },
  {
    quizQuestion: "Q9. Which data type stores decimal numbers?",
    otp1_Text: "int",
    opt2_Text: "float",
    opt3_Text: "char",
    opt4_Text: "bool",
    answer: "float"
  },
  {
    quizQuestion: "Q10. Which data type stores a single character?",
    otp1_Text: "string",
    opt2_Text: "char",
    opt3_Text: "text",
    opt4_Text: "int",
    answer: "char"
  },
  {
    quizQuestion: "Q11. Which keyword is used for conditional statement?",
    otp1_Text: "loop",
    opt2_Text: "if",
    opt3_Text: "check",
    opt4_Text: "condition",
    answer: "if"
  },
  {
    quizQuestion: "Q12. Which loop is used when iterations are known?",
    otp1_Text: "while",
    opt2_Text: "do-while",
    opt3_Text: "for",
    opt4_Text: "repeat",
    answer: "for"
  },
  {
    quizQuestion: "Q13. Which loop runs at least once?",
    otp1_Text: "for",
    opt2_Text: "while",
    opt3_Text: "do-while",
    opt4_Text: "loop",
    answer: "do-while"
  },
  {
    quizQuestion: "Q14. Which symbol is used for comments (single line)?",
    otp1_Text: "//",
    opt2_Text: "/* */",
    opt3_Text: "#",
    opt4_Text: "<!-- -->",
    answer: "//"
  },
  {
    quizQuestion: "Q15. Which OOP concept hides data?",
    otp1_Text: "Inheritance",
    opt2_Text: "Encapsulation",
    opt3_Text: "Polymorphism",
    opt4_Text: "Abstraction",
    answer: "Encapsulation"
  },
  {
    quizQuestion: "Q16. Which keyword is used to create a class?",
    otp1_Text: "object",
    opt2_Text: "class",
    opt3_Text: "struct",
    opt4_Text: "define",
    answer: "class"
  },
  {
    quizQuestion: "Q17. Which concept allows multiple functions same name?",
    otp1_Text: "Overloading",
    opt2_Text: "Overriding",
    opt3_Text: "Hiding",
    opt4_Text: "Binding",
    answer: "Overloading"
  },
  {
    quizQuestion: "Q18. Which operator allocates memory dynamically?",
    otp1_Text: "alloc",
    opt2_Text: "malloc",
    opt3_Text: "new",
    opt4_Text: "create",
    answer: "new"
  },
  {
    quizQuestion: "Q19. Which operator deallocates memory?",
    otp1_Text: "remove",
    opt2_Text: "delete",
    opt3_Text: "free",
    opt4_Text: "clear",
    answer: "delete"
  },
  {
    quizQuestion: "Q20. Which file extension is used for C++?",
    otp1_Text: ".c",
    opt2_Text: ".cpp",
    opt3_Text: ".cs",
    opt4_Text: ".java",
    answer: ".cpp"
  }
];



var count = 0
var score = 0 
function updateData(index) {
    var q = document.getElementById("questions")
    var opt1_Text = document.getElementById("opt1_Text")
    var opt2_Text = document.getElementById("opt2_Text")
    var opt3_Text = document.getElementById("opt3_Text")
    var opt4_Text = document.getElementById("opt4_Text")
    var option1 = document.getElementById("option1")
    var option2 = document.getElementById("option2")
    var option3 = document.getElementById("option3")
    var option4 = document.getElementById("option4")


    q.innerText = quizData[index].quizQuestion
    opt1_Text.innerText= quizData[index].otp1_Text
    opt2_Text.innerText= quizData[index].opt2_Text
    opt3_Text.innerText= quizData[index].opt3_Text
    opt4_Text.innerText= quizData[index].opt4_Text
    option1.checked = false
    option2.checked = false
    option3.checked = false
    option4.checked = false
}
function nextHandler() {
  var selectedAnswer = ""
  if (document.getElementById("option1").checked) {
    selectedAnswer = document.getElementById("opt1_Text").innerText
  }
  else if (document.getElementById("option2").checked) {
    selectedAnswer = document.getElementById("opt2_Text").innerText
  }
  else if (document.getElementById("option3").checked) {
    selectedAnswer = document.getElementById("opt3_Text").innerText
  }
  else if (document.getElementById("option4").checked) {
    selectedAnswer = document.getElementById("opt4_Text").innerText
  }
  if(selectedAnswer===quizData[count].answer){
    score++
  }
  count++
  if(count<quizData.length) {
    updateData(count)
  }
  else{
    showResult()
  }
}

 function startQuiz() {
    document.getElementById("home").style.display = "none"
    document.getElementById("quiz-box").style.display= "block"
    updateData(count)
}

function showResult() {
  var scoreElement = document.getElementById("score")
  var remarks = document.getElementById("remarks")
  scoreElement.innerHTML = `your score ${score} out of ${quizData.length}`
  if (score > 15) {
    remarks.innerHTML = "🌟 <b>Excellent-</b> You did a great job!";
    remarks.style.color = "green";
  } else if (score >= 10 && score <= 15) {
    remarks.innerHTML = "👍 <b>Good-</b> Keep it up!";
    remarks.style.color = "orange";
  } else { 
    remarks.innerHTML = "😔 <b>Poor-</b> Best of luck for next time!";
    remarks.style.color = "white";
  }
  document.getElementById("quiz-box").style.display = "none"
  document.getElementById("showResult").style.display= "block"

}

function restartHandler() {
  count = 0
  score = 0
  document.getElementById("showResult").style.display = "none"
  document.getElementById("quiz-box").style.display = "block"
  updateData(count)
}
function goHomepage() {
  document.getElementById("showResult").style.display = "none"
  document.getElementById("home").style.display = "block"
  updateData(count)

}



