import React, { useEffect, useState } from "react";
import Results from "./Results";

const quizData = [
  {
    question: "Biến nào sau đây là hợp lệ trong JavaScript?",
    options: ["1variable", "_variable", "var-name", "var name"],
    answer: "_variable",
  },
  {
    question:
      "Trong JavaScript, kiểu dữ liệu nào sau đây là kiểu dữ liệu nguyên thủy (primitive)?",
    options: ["object", "array", "string", "function"],
    answer: "string",
  },
  {
    question:
      "Thuật toán sắp xếp nào sau đây có độ phức tạp trung bình là O(n log n)?",
    options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Linear Sort"],
    answer: "Merge Sort",
  },
  {
    question: "Kết quả của `typeof null` trong JavaScript là gì?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: "'object'",
  },
  {
    question: "Bộ nhớ Stack dùng để làm gì?",
    options: [
      "Lưu trữ dữ liệu dạng hàng đợi",
      "Lưu trữ các lời gọi hàm (function calls)",
      "Lưu ảnh",
      "Lưu video",
    ],
    answer: "Lưu trữ các lời gọi hàm (function calls)",
  },
  {
    question: "Toán tử nào so sánh nghiêm ngặt giá trị và kiểu dữ liệu?",
    options: ["==", "===", "!=", "="],
    answer: "===",
  },
  {
    question: "JSON là viết tắt của gì?",
    options: [
      "Java Syntax Object Notation",
      "JavaScript Object Notation",
      "JavaScript Online Network",
      "Java Server Object Notation",
    ],
    answer: "JavaScript Object Notation",
  },
  {
    question:
      "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO (First In First Out)?",
    options: ["Stack", "Queue", "Array", "Linked List"],
    answer: "Queue",
  },
  {
    question: "Câu lệnh nào in ra nội dung trong console trình duyệt?",
    options: ["print()", "console.log()", "echo()", "show()"],
    answer: "console.log()",
  },
  {
    question:
      "Khi bạn viết `let x;` trong JavaScript, giá trị ban đầu của x là gì?",
    options: ["null", "0", "undefined", "false"],
    answer: "undefined",
  },
  {
    question: "HTML là gì?",
    options: [
      "Ngôn ngữ lập trình để xử lý logic",
      "Ngôn ngữ đánh dấu để tạo cấu trúc website",
      "Framework của JavaScript",
      "Trình duyệt web",
    ],
    answer: "Ngôn ngữ đánh dấu để tạo cấu trúc website",
  },
  {
    question: "Trong thuật toán, Big O dùng để đo gì?",
    options: [
      "Tốc độ mạng",
      "Thời gian load ảnh",
      "Độ phức tạp của thuật toán",
      "Dung lượng RAM máy tính",
    ],
    answer: "Độ phức tạp của thuật toán",
  },
  {
    question:
      "Từ khóa 'this' trong một phương thức của đối tượng thường trỏ về đâu?",
    options: [
      "Đối tượng toàn cục (window)",
      "Chính đối tượng đó",
      "Hàm cha",
      "undefined",
    ],
    answer: "Chính đối tượng đó",
  },
  {
    question: "Phương thức nào dùng để thêm một phần tử vào cuối mảng?",
    options: ["pop()", "shift()", "push()", "unshift()"],
    answer: "push()",
  },
  {
    question: "Trong JavaScript, 'Closure' là gì?",
    options: [
      "Một hàm có thể truy cập các biến từ phạm vi bên ngoài của nó",
      "Một cách để đóng trình duyệt",
      "Một kiểu dữ liệu mới",
      "Một phương thức của mảng",
    ],
    answer: "Một hàm có thể truy cập các biến từ phạm vi bên ngoài của nó",
  },
  {
    question: "Kết quả của '5' + 2 trong JavaScript là gì?",
    options: ["7", "52", "NaN", "Error"],
    answer: "52",
  },
  {
    question: "Lệnh nào dùng để dừng một vòng lặp ngay lập tức?",
    options: ["continue", "stop", "exit", "break"],
    answer: "break",
  },
  {
    question: "Hàm `setTimeout` được sử dụng để làm gì?",
    options: [
      "Lặp lại một hành động mãi mãi",
      "Thực thi một hàm sau một khoảng thời gian nhất định",
      "Đo thời gian chạy của code",
      "Dừng chương trình",
    ],
    answer: "Thực thi một hàm sau một khoảng thời gian nhất định",
  },
  {
    question: "DOM là viết tắt của cụm từ nào?",
    options: [
      "Data Object Model",
      "Document Object Model",
      "Digital Objects Management",
      "Desktop Object Mode",
    ],
    answer: "Document Object Model",
  },
  {
    question: "Làm thế nào để kiểm tra một biến có phải là mảng hay không?",
    options: [
      "typeof biến === 'array'",
      "biến.isArray()",
      "Array.isArray(biến)",
      "isEnumerable(biến)",
    ],
    answer: "Array.isArray(biến)",
  },
  {
    question: "Từ khóa nào được dùng để khai báo một hằng số?",
    options: ["let", "var", "constant", "const"],
    answer: "const",
  },
  {
    question: "Promises trong JavaScript có mấy trạng thái chính?",
    options: [
      "1: Success",
      "2: Pending, Resolved",
      "3: Pending, Fulfilled, Rejected",
      "4: Start, End, Error",
    ],
    answer: "3: Pending, Fulfilled, Rejected",
  },
];

const Quiz = () => {
  const [optionSelected, setOptionSelected] = useState("");

  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length })
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [isQuizEnded, setIsQuizEnded] = useState(false);

  const [score, setScore] = useState(0);

  const handleSelectedOption = (option, index) => {
    // tính điểm
    if (option === quizData[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    setOptionSelected(option);

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = index;
    setUserAnswers(newUserAnswers);
  };

  const goNext = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
    setOptionSelected("");
    setScore(0);
    setUserAnswers(Array.from({ length: quizData.length }));
  };

  const rewatchQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
  };

  useEffect(() => {
    const answer = Number(userAnswers[currentQuestion]);
    const pastOptionSelected = quizData[currentQuestion].options[answer];

    if (answer !== undefined) {
      setOptionSelected(pastOptionSelected);
    } else {
      setOptionSelected("");
    }
  }, [currentQuestion, userAnswers]);

  // useEffect(() => {
  //   if (optionSelected === quizData[currentQuestion].answer) {
  //     setScore((prev) => prev + 1);
  //   }
  // }, [optionSelected]);

  if (isQuizEnded) {
    return (
      <Results
        score={score}
        totalQuestionNum={quizData.length}
        restartQuiz={restartQuiz}
        rewatchQuiz={rewatchQuiz}
      />
    );
  }

  return (
    <div>
      <h2>Câu {currentQuestion + 1}</h2>
      <p className="question">{quizData[currentQuestion].question}</p>

      {quizData[currentQuestion].options.map((option, index) => (
        <button
          key={option}
          className={`option ${optionSelected === option ? "selected" : ""}`}
          disabled={!!optionSelected && optionSelected !== option}
          onClick={() => handleSelectedOption(option, index)}
        >
          {option}
        </button>
      ))}

      {optionSelected ? (
        optionSelected === quizData[currentQuestion].answer ? (
          <p className="correct-answer">Câu trả lời của bạn chính xác</p>
        ) : (
          <p className="incorrect-answer">Câu trả lời của bạn chưa chính xác</p>
        )
      ) : (
        ""
      )}

      <div className="nav-buttons">
        <button onClick={goBack} disabled={currentQuestion === 0}>
          Quay Lại
        </button>
        <button onClick={goNext} disabled={!optionSelected}>
          {currentQuestion === quizData.length - 1
            ? "Hoàn Thành Quiz"
            : "Kế Tiếp"}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
