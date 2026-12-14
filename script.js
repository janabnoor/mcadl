"use strict";

// Paste each individual Google Drive PDF sharing link between the quotes.
// Leave empty entries for subjects whose materials are pending.
const pdfLibrary = {
  "data-structure-using-c": "https://drive.google.com/file/d/1jk82PcqPwJUqfUIAsG17RZpFSNBSP_vY/view?usp=sharing",
  "advanced-dbms": "https://drive.google.com/file/d/1zGOI_AEZ11PFMUf2l8xp_lL3blkaNwFJ/view?usp=drive_link",
  "operating-systems": "https://drive.google.com/file/d/1VfcYNz0Gof0V2XR9tFO6cST7SwOkh0LH/view?usp=sharing",
  "operations-research": "https://drive.google.com/file/d/17DbNd9zXWnUaCA2VlZhFRIjuqcx9JjtL/view?usp=sharing",
  "dotnet-programming": "https://drive.google.com/file/d/1VGmahvYqqc4e93e5RuAYkU7mSP2KekDa/view?usp=drive_link",
  "deep-learning": "https://drive.google.com/file/d/1VGmahvYqqc4e93e5RuAYkU7mSP2KekDa/view?usp=drive_link",
  "foundation-of-ds": "",
  "ai-and-kr": "",
  "advanced-java-programming": "",
  "machine-learning": "https://drive.google.com/file/d/1rjKg_0jJ34QYxE65jZ-iDxJmOG-MX-Zr/view?usp=drive_link",
  "computer-networks": "",
  "data-mining-and-data-visualization": "", 
  "generative-ai-and-prompt-engineering": ""https://drive.google.com/file/d/1rjKg_0jJ34QYxE65jZ-iDxJmOG-MX-Zr/view?usp=drive_link",
  "ai-and-cyber-security": "",
  "e-learning": "",
  "full-stack-development-devops": "",
  "deep-learning-and-neural-network": "",
  "software-engineering": "",
  "mobile-application-using-flutter": "",
  "internet-of-things-and-cloud-computing": "",
  "blockchain-technology-and-ai-applications": "https://drive.google.com/file/d/1jk82PcqPwJUqfUIAsG17RZpFSNBSP_vY/view?usp=sharing"
};

// Each pair is the inclusive left edge and exclusive right edge in the original
// 817 × 2048 artwork. The row's top and bottom are measured in the same image.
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

function getDriveFileUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const isFile = /^\/file\/d\/[\w-]+(?:\/|$)/.test(url.pathname);
    const isLegacyFile = url.pathname === "/open" && /^[\w-]+$/.test(url.searchParams.get("id") ?? "");
    if (url.origin === "https://drive.google.com" && !url.username && !url.password && (isFile || isLegacyFile)) {
      return url.href;
    }
  } catch {
    // Invalid entries use the same notice as an empty entry.
  }
  return null;
}

function showUnavailable(title) {
  noticeTitle.textContent = title;
  noticeMessage.textContent = "Study material for this subject is not available yet. Please contact the MCA department.";
  if (!notice.open) notice.showModal();
}

for (const { semester, top, bottom, books } of shelves) {
  const group = document.createElement("div");
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", semester);

  for (const [id, title, left, right] of books) {
    const url = getDriveFileUrl(pdfLibrary[id]);
    const book = document.createElement(url ? "a" : "button");
    if (url) {
      book.href = url;
      book.target = "_blank";
      book.rel = "noopener noreferrer";
    } else {
      book.type = "button";
      book.addEventListener("click", () => showUnavailable(title));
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
