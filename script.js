const app="https://script.google.com/macros/s/AKfycbyeb6Aqd0iSIU_QFxYRblMxlRgJkwjKLHaT9OGIuD4Dx07B58XML_W5X9_QcLKp4vsXLA/exec";
const codes={
  "data-structure-using-c": "26MCT101",
  "advanced-dbms": "26MCT102",
  "operating-systems": "26MCT103",
  "operations-research": "26MCT104",
  "dotnet-programming": "26MCE101",
  "deep-learning": "26MCE102",
  "foundation-of-ds": "26MCE103",
  "ai-and-kr": "26MCE104",
  "advanced-java-programming": "26MCT205",
  "machine-learning": "26MCT206",
  "computer-networks": "26MCT207",
  "data-mining-and-data-visualization": "26MCE205",
  "generative-ai-and-prompt-engineering": "26MCE206",
  "ai-and-cyber-security": "26MCE207",
  "e-learning": "26MCE208",
  "full-stack-development-devops": "26MCT308",
  "deep-learning-and-neural-network": "26MCT309",
  "software-engineering": "26MCE309",
  "mobile-application-using-flutter": "26MCE310",
  "internet-of-things-and-cloud-computing": "26MCE311",
  "blockchain-technology-and-ai-applications": "26MCE312"
};
const shelves = [
  {
    semester: "Semester I", top: 452, bottom: 836,
    books: [
      ["data-structure-using-c", "Data Structure Using C", 31, 123],
      ["advanced-dbms", "Advanced DBMS", 123, 214],
      ["operating-systems", "Operating Systems", 214, 306],
      ["operations-research", "Operations Research", 306, 394],
      ["dotnet-programming", ".NET Programming", 424, 518],
      ["deep-learning", "Deep Learning", 518, 610],
      ["foundation-of-ds", "Foundation of DS", 610, 701],
      ["ai-and-kr", "AI & KR", 701, 786]
    ]
  },
  {
    semester: "Semester II", top: 1018, bottom: 1366,
    books: [
      ["advanced-java-programming", "Advanced Java Programming", 31, 148],
      ["machine-learning", "Machine Learning", 148, 268],
      ["computer-networks", "Computer Networks", 268, 384],
      ["data-mining-and-data-visualization", "Data Mining & Data Visualization", 415, 516],
      ["generative-ai-and-prompt-engineering", "Generative AI and Prompt Engineering", 516, 608],
      ["ai-and-cyber-security", "AI & Cyber Security", 608, 702],
      ["e-learning", "E-Learning", 702, 792]
    ]
  },
  {
    semester: "Semester III", top: 1550, bottom: 1924,
    books: [
      ["full-stack-development-devops", "Full Stack Development – DevOps", 31, 198],
      ["deep-learning-and-neural-network", "Deep Learning and Neural Network", 198, 367],
      ["software-engineering", "Software Engineering", 400, 493],
      ["mobile-application-using-flutter", "Mobile Application Using Flutter", 493, 583],
      ["internet-of-things-and-cloud-computing", "Internet of Things and Cloud Computing", 583, 677],
      ["blockchain-technology-and-ai-applications", "Blockchain Technology and AI Applications", 677, 793]
    ]
  }
];

const image = document.querySelector("#shelf-image");
const imageWidth = Number(image.getAttribute("width"));
const imageHeight = Number(image.getAttribute("height"));
const regions = document.querySelector("#book-regions");
const notice = document.querySelector("#notice");
const noticeTitle = document.querySelector("#notice-title");
const noticeMessage = document.querySelector("#notice-message");
const percent = (pixels, dimension) => `${pixels / dimension * 100}%`;

for (const { semester, top, bottom, books } of shelves) {
  const group = document.createElement("div");
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", semester);

  for (const [id, title, left, right] of books) {
    const url = app.startsWith("https://script.google.com/") ? app+"?book="+codes[id] : null;
    const book = document.createElement(url ? "a" : "button");
    if (url) {
      book.href = url;
      book.target = "_blank";
      book.rel = "noopener noreferrer";
    } else {
      book.type = "button";
      book.addEventListener("click", () => alert("Library setup pending"));
    }
    book.className = "book";
    book.dataset.bookId = id;
    book.style.setProperty("--left", percent(left, imageWidth));
    book.style.setProperty("--top", percent(top, imageHeight));
    book.style.setProperty("--width", percent(right - left, imageWidth));
    book.style.setProperty("--height", percent(bottom - top, imageHeight));

    const label = document.createElement("span");
    label.className = "visually-hidden";
    label.textContent = title;
    book.append(label);
    group.append(book);
  }
  regions.append(group);
}

function showImageFallback() {
  const message = document.querySelector("#image-error");
  image.hidden = true;
  image.closest(".bookshelf").classList.add("image-unavailable");
  image.before(message);
  message.hidden = false;
}

image.addEventListener("error", showImageFallback);
if (image.complete && !image.naturalWidth) showImageFallback();
