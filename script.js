const chapterSummaries = {
  1: [
    "Young reporter Malone speaks with Gladys in a quiet, romantic setting, which makes him want a real adventure and a new challenge in his life instead of staying ordinary, as Gladys's idea of a \"perfect husband\" directly pushes him to prove himself.",
    "The next evening, Malone goes straight to his editor, Mr. McArdle, in the busy, serious atmosphere of the newspaper office and asks for a dangerous, real assignment rather than avoiding danger the way most sensible people do.",
    "McArdle tells him about Professor George Edward Challenger, a famous, brilliant, yet extremely difficult zoologist who returned from South America two years earlier with an extraordinary story about unknown animals, supported by damaged photographs, strange sketches, and pieces of evidence.",
    "Because Challenger refuses clear details to scientists, throws reporters out of his house, and hides the exact location, most people think he is either mistaken or lying.",
    "Since Challenger hates journalists and would end an interview right away if he knew Malone worked for the Gazette, Malone visits the Savage Club that night and consults his friend Tarp Henry.",
    "Following Henry's advice not to mention newspapers, Malone writes a letter pretending to be a young student who admires Challenger's work and has a question about one of his arguments.",
    "Two days later, Challenger replies in aggressive handwriting saying the question shows poor understanding, yet agrees to explain in person at eleven o'clock on Wednesday morning.",
    "On Wednesday, Malone goes to Challenger's large house in Kensington, where a quiet servant named Austin opens the door and Mrs. Challenger warns him that George is impossible.",
    "Austin opens the closed door to Challenger's wide study—filled with books, maps, fossils, and papers—where a shorter but broad-chested man with a black beard spread across his chest and sharp grey-blue eyes sits behind a desk."
  ],
  2: [
    "Professor Challenger questions Malone about the scientific article from his letter, and as the inquiries grow increasingly technical, Malone hesitates and admits he knows very little, revealing he is a reporter for the Daily Gazette.",
    "Violent anger erupts when Challenger roars against the public and journalists, and the two struggle in the hallway, crashing into a chair and rolling down the outside steps.",
    "A policeman arrives as Malone's eye begins to swell and Challenger's coat is torn, but instead of filing a complaint, Malone admits he deliberately tricked him and refuses to press charges.",
    "Challenger's expression shifts toward something like respect. Back inside the study, Challenger locks the door, puts the key in his pocket, and makes Malone promise not to publish without permission before sharing his South American account.",
    "Challenger explains that two years earlier he traveled through the Amazon to study animal life and found a dying American named Maple White in a remote village after terrible hardship.",
    "Examining White's worn sketchbook, Malone sees river scenes, high red cliffs, an isolated rock tower, and a drawing of a prehistoric creature with a heavy body, long tail, and rising back plates—matching a stegosaurus in a reference book.",
    "Challenger opens a drawer and shows a long curved bone with a membrane attached, explaining it is part of a pterodactyl wing—a flying reptile from a prehistoric age—and compares it with a zoology diagram.",
    "He also shows a damaged river-accident photograph where an unclear dark shape appears on a tree above the cliffs and rock tower."
  ],
  3: [
    "At the crowded lecture hall of the Zoological Institute, the speaker describes how life changed over millions of years and mentions prehistoric creatures surviving in remote regions, triggering laughter and hostile interruptions.",
    "Professor Challenger angrily interrupts back, and Professor Summerlee publicly challenges him to provide physical evidence that can be tested, agreeing to examine the site himself if given enough information.",
    "Challenger asks who will volunteer as younger companions for the dangerous expedition with Summerlee. Edward Malone immediately stands up to volunteer.",
    "Lord John Roxton follows, famous as an explorer, sportsman, and hunter who knows the Amazon.",
    "Outside the hall, Lord John tests Malone's calm under pressure and shares his previous Amazon experience, including a dispute with Pedro Lopez over unfair treatment of local workers.",
    "The dispute gave him loyal friends, dangerous enemies, and valuable knowledge of rivers, local guides, and traders.",
    "Over the next weeks, they prepare for the expedition while Summerlee stays sceptical yet determined to find the truth.",
    "Malone visits Gladys before sailing across the Atlantic to Brazil.",
    "In Para, they hire Zambo, Gomez, Manuel, and indigenous boatmen. At Manaos on July 15 at noon, they open Challenger's sealed envelope and find only a blank sheet.",
    "Challenger walks in and explains that he secretly traveled to Brazil to guide them himself, spreading a map across the table as the four set out toward a possible lost world."
  ],
  4: [
    "Lord John hires a steam launch called the Esmeralda to take the team up the wide Amazon, while Challenger makes everyone promise not to publish the exact route.",
    "After days of moving through heat, rain, and forest, they enter a smaller tributary and hire two local guides who vaguely knew the return route before Challenger orders the Esmeralda back to Manaus.",
    "Moving by canoes along a green waterway, they spot monkeys, bright birds, and a puma. They hide the canoes and continue on foot through dense forest, bamboo, orchids, and rocky slopes.",
    "Summerlee and Challenger argue constantly over following the compass versus local guides.",
    "On the ninth day after leaving the canoes, Challenger spots a huge grey shape with a large bird silhouette that looks like a pterodactyl.",
    "Summerlee's stubborn insistence that it was merely a stork shows his sceptical mindset.",
    "The next day they cross a ridge and see the exact red cliffs and separate rocky tower from Maple White's drawings.",
    "After searching for a way up, Challenger realizes they can climb the tower and cross the gap to the isolated plateau.",
    "Carrying a rope, they climb the tower, cut a tree with axes so it falls across the chasm as a bridge, and cross onto the plateau.",
    "Challenger goes first and Lord John comes last, while Summerlee feels triumph at finally beginning the investigation.",
    "Moments later, they hear a cracking sound and see the tree bridge gone and Gomez standing on the opposite tower with open hatred.",
    "Gomez pushed the tree down to trap them and avenge his brother Pedro.",
    "Zambo stays loyal below and promises to help pull supplies with a thin rope.",
    "The four explorers camp near the cliff in the lost world, trapped with no known way back down."
  ]
};

const characters = [
  {
    name: "Edward Malone",
    role: "Reporter",
    description: "A young, ambitious, and courageous reporter for the Daily Gazette who initially seeks adventure to prove himself to Gladys, then matures to learn that true courage means facing danger to help others.",
    art: `<img src="assets/edward-malone.jpeg" alt="Edward Malone portrait">`
  },
  {
    name: "Professor Summerlee",
    role: "Scientist",
    description: "An intelligent, honest, and highly sceptical scientist who initially doubts Challenger's claims and demands clear evidence, then honestly changes his opinion and becomes an important witness after seeing prehistoric creatures himself.",
    art: `<img src="assets/professor-summerlee.jpeg" alt="Professor Summerlee portrait">`
  },
  {
    name: "Professor Challenger",
    role: "Zoologist",
    description: "A brilliant, proud, determined, and hot-tempered scientist who firmly believes prehistoric animals still live on an isolated plateau in South America and risks his life to prove it.",
    art: `<img src="assets/professor-challenger.jpeg" alt="Professor Challenger portrait">`
  },
  {
    name: "Lord John Roxton",
    role: "Explorer",
    description: "A brave, experienced, calm, and practical explorer and hunter whose knowledge of South America, composure under pressure, loyalty, and courage help save the group.",
    art: `<img src="assets/lord-john-roxton.jpeg" alt="Lord John Roxton portrait">`
  },
  {
    name: "Gladys",
    role: "Malone's Inspiration",
    description: "The woman Malone initially hopes to marry, whose admiration for brave men pushes him toward adventure before she later marries William Potts.",
    art: `<img src="assets/gladys.jpeg" alt="Gladys portrait">`
  },
  {
    name: "Zambo",
    role: "Loyal Guide",
    description: "A strong, cheerful, practical, and extremely loyal man who stays below when the explorers are trapped on the plateau and keeps helping them.",
    art: `<img src="assets/zambo.jpeg" alt="Zambo portrait">`
  }
];

function portrait(type) {
  const female = type === "gladys";
  const beard = type === "challenger";
  const glasses = type === "summerlee";
  const darkSkin = type === "zambo";
  const sunSkin = type === "roxton";
  const skin = darkSkin ? "#79543d" : sunSkin ? "#bc8f67" : "#dac49f";
  const hair = female ? "#4a3428" : type === "summerlee" ? "#d8d4c2" : "#30291f";
  const coat = type === "challenger" ? "#34342f" : type === "summerlee" ? "#5d604f" : type === "roxton" ? "#596147" : "#4b4a3d";
  const shirt = type === "challenger" ? "#ddd4b2" : type === "summerlee" ? "#d8d2bd" : type === "zambo" ? "#8b9a62" : "#7c6d50";

  return `
  <svg viewBox="0 0 220 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Character portrait">
    <defs>
      <radialGradient id="bg-${type}" cx="48%" cy="32%" r="72%">
        <stop offset="0" stop-color="#efebcf"/><stop offset="1" stop-color="#7d8867"/>
      </radialGradient>
      <linearGradient id="skin-${type}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${skin}"/><stop offset=".72" stop-color="${skin}"/><stop offset="1" stop-color="#735842"/>
      </linearGradient>
      <filter id="shadow-${type}"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-opacity=".24"/></filter>
    </defs>
    <rect width="220" height="280" fill="url(#bg-${type})"/>
    <circle cx="110" cy="112" r="76" fill="#dfe1bd" opacity=".18"/>
    <path d="M0 234c52-22 168-22 220 0v46H0z" fill="#354731" opacity=".12"/>
    <g filter="url(#shadow-${type})">
      <path d="M35 280c7-53 31-82 75-82s68 29 75 82z" fill="${coat}"/>
      <path d="M76 207l34 25 34-25 17 73H59z" fill="${shirt}"/>
      ${type === "challenger" ? `<path d="M85 212l25 20 25-20-9 68H94z" fill="#d9cfaa"/>` : ""}
      ${female ? `<path d="M58 108c0-59 20-90 52-90 34 0 54 32 52 91l-21-29H81z" fill="${hair}"/><path d="M65 91c-16 53-11 105 2 137l24-25-12-112zM155 91c16 53 11 105-2 137l-24-25 12-112z" fill="${hair}"/>` : ""}
      ${type === "summerlee" ? `<path d="M66 90c8-44 26-61 44-61 24 0 43 21 46 61-25-17-67-17-90 0z" fill="${hair}"/>` : ""}
      ${type === "challenger" ? `<path d="M66 86c8-43 29-59 44-59 23 0 43 20 44 59-19-15-68-15-88 0z" fill="#30291f"/><path d="M67 91c-6 67 11 101 43 101 34 0 50-35 43-101-15 18-71 18-86 0z" fill="#30291f"/>` : ""}
      ${type === "roxton" ? `<path d="M66 89c9-41 27-58 44-58 22 0 41 18 44 58-20-15-68-15-88 0z" fill="#5a4a35"/>` : ""}
      ${type === "malone" ? `<path d="M67 89c8-40 25-56 43-56 22 0 40 17 43 56-19-14-67-14-86 0z" fill="#604d35"/>` : ""}
      ${type === "zambo" ? `<path d="M62 91c3-48 24-68 48-68 28 0 49 22 50 68-18-18-80-18-98 0z" fill="#241f19"/><path d="M58 91c1-51 24-74 52-74 30 0 53 24 54 74-13-28-93-28-106 0z" fill="#241f19"/>` : ""}
      <ellipse cx="110" cy="116" rx="44" ry="57" fill="url(#skin-${type})"/>
      ${beard ? "" : `<path d="M68 91c10-34 28-48 42-48 18 0 35 14 42 48-23-12-62-12-84 0z" fill="${hair}" opacity="${type === "malone" || type === "roxton" ? ".36" : "0"}"/>`}
      <path d="M79 112c7-5 15-5 22 0M119 112c7-5 15-5 22 0" fill="none" stroke="#4c4032" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="91" cy="119" rx="3.5" ry="4" fill="#26312c"/>
      <ellipse cx="129" cy="119" rx="3.5" ry="4" fill="#26312c"/>
      <circle cx="90" cy="118" r="1" fill="#edf0dc"/><circle cx="128" cy="118" r="1" fill="#edf0dc"/>
      <path d="M110 118l-5 21h11" fill="none" stroke="#7b6048" stroke-width="2"/>
      ${female ? `<path d="M96 151c8 6 20 6 28 0" fill="none" stroke="#7a4d45" stroke-width="3" stroke-linecap="round"/>` : `<path d="M99 151c7 4 15 4 22 0" fill="none" stroke="#684e3e" stroke-width="2.5" stroke-linecap="round"/>`}
      ${glasses ? `<g fill="rgba(235,230,200,.12)" stroke="#4d4b3f" stroke-width="3"><circle cx="91" cy="119" r="14"/><circle cx="129" cy="119" r="14"/><path d="M105 119h10"/></g>` : ""}
      ${beard ? `<path d="M66 130c6 47 21 67 44 67 24 0 40-21 44-67-10 16-24 23-44 23-19 0-34-7-44-23z" fill="#30291f"/><path d="M78 145c8 34 56 34 64 0-15 21-49 21-64 0z" fill="#242019" opacity=".92"/>` : ""}
      ${type === "zambo" ? `<path d="M87 148c12 12 34 12 46 0" fill="none" stroke="#f1dfbc" stroke-width="3" stroke-linecap="round"/>` : ""}
    </g>
  </svg>`;
}

function renderChapters() {
  const list = document.getElementById("chapterList");
  list.innerHTML = "";
  for (let i = 1; i <= 4; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chapter-button${i === 1 ? " active" : ""}`;
    button.dataset.chapter = i;
    button.innerHTML = `<span class="number">${String(i).padStart(2, "0")}</span><span class="label">Chapter ${i}</span>`;
    button.addEventListener("click", () => showChapter(i));
    list.appendChild(button);
  }
}

function showChapter(number) {
  document.getElementById("storyShell").classList.add("detail-open");
  document.getElementById("landingArt").hidden = true;
  document.getElementById("chapterArt").hidden = false;
  document.getElementById("storyContent").hidden = false;
  const chapterImages = {
    1: "assets/dinosaurs-world.jpeg",
    2: "assets/challenge-lecture.jpeg",
    3: "assets/explorers.jpeg",
    4: "assets/dinosaurs-volcano.jpeg"
  };
  document.getElementById("chapterArt").style.backgroundImage = `url('${chapterImages[number]}')`;
  document.querySelectorAll(".chapter-button").forEach(button => {
    button.classList.toggle("active", Number(button.dataset.chapter) === number);
  });

  const titles = {
    1: "The Beginning of an Adventure",
    2: "The Challenge",
    3: "The Expedition Begins",
    4: "The Lost World"
  };
  document.getElementById("chapterKicker").textContent = `Chapter ${number}`;
  document.getElementById("chapterTitle").textContent = titles[number];
  document.getElementById("chapterSummary").innerHTML =
    chapterSummaries[number].map(text => `<p>${text}</p>`).join("");

  const next = document.getElementById("nextChapter");
  if (number < 4) {
    next.hidden = false;
    next.querySelector("span").textContent = `Go to Chapter ${number + 1}`;
  } else {
    next.hidden = false;
    next.querySelector("span").textContent = "Back";
  }
  document.getElementById("storyPage").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCharacters() {
  const grid = document.getElementById("characterGrid");
  grid.innerHTML = "";
  characters.forEach((character, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "character-card";
    card.innerHTML = `
      <div class="portrait">${character.art}</div>
      <div class="character-info">
        <strong>${character.name}</strong>
        <span>${character.role}</span>
      </div>`;
    card.addEventListener("click", () => openCharacter(index));
    grid.appendChild(card);
  });
}

function openCharacter(index) {
  const character = characters[index];
  document.getElementById("storyShell").classList.add("detail-open");
  document.getElementById("characterModal").style.setProperty(
    "--character-background",
    index % 2 === 0 ? "url('assets/dinosaurs-world.jpeg')" : "url('assets/dinosaurs-volcano.jpeg')"
  );
  document.getElementById("modalArt").innerHTML = character.art;
  document.getElementById("modalRole").textContent = character.role;
  document.getElementById("modalName").textContent = character.name;
  document.getElementById("modalDescription").textContent = character.description;
  document.getElementById("characterModal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCharacter() {
  document.getElementById("characterModal").hidden = true;
  showHome();
}

function showHome() {
  document.getElementById("storyShell").classList.remove("detail-open");
  document.getElementById("characterModal").hidden = true;
  document.querySelectorAll(".chapter-button").forEach(button => button.classList.remove("active"));
  document.getElementById("landingArt").hidden = false;
  document.getElementById("landingArt").style.backgroundImage = "url('assets/dinosaurs-world.jpeg')";
  document.getElementById("chapterArt").hidden = true;
  document.getElementById("storyContent").hidden = true;
  document.body.style.overflow = "";
}

document.querySelector(".brand").addEventListener("click", showHome);
document.getElementById("backHome").addEventListener("click", showHome);
document.getElementById("characterBack").addEventListener("click", closeCharacter);
document.getElementById("nextChapter").addEventListener("click", () => {
  const active = document.querySelector(".chapter-button.active");
  const current = Number(active.dataset.chapter);
  if (current < 4) {
    showChapter(current + 1);
  } else {
    showHome();
  }
});
document.querySelector(".modal-close").addEventListener("click", closeCharacter);
document.getElementById("characterModal").addEventListener("click", event => {
  if (event.target.id === "characterModal") closeCharacter();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCharacter();
});

renderChapters();
renderCharacters();
document.getElementById("landingArt").hidden = false;
document.getElementById("landingArt").style.backgroundImage = "url('assets/dinosaurs-world.jpeg')";
document.getElementById("storyContent").hidden = true;
document.querySelectorAll(".chapter-button").forEach(button => button.classList.remove("active"));
