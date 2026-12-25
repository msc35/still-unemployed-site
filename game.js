// The small playable part of the home page. Every line of text comes from the game.
{
  const SKILLS = {
    looking_busy: "Looking Busy", nodding: "Nodding in Meetings", buzzwords: "Fluent in Buzzwords",
    spreadsheet: "Spreadsheet Sorcery", ask_ai: "Asking the AI", pressure: "Works Under Pressure",
    team_player: "Team Player", small_talk: "Small Talk", handshake: "Firm Handshake",
    passive_email: "Passive-Aggressive Emailing",
  };
  // Job, company, [skill, you, need], rejection, coins
  const JOBS = [
    ["Junior Software Engineer (10+ Years of Experience)", "SlowerCar", [["ask_ai", 1, 1], ["looking_busy", 0, 2], ["pressure", 0, 3]], "Your application left a very positive impression. It faded by lunch.", 8],
    ["CEO (Entry Level)", "Layoff & Layoff", [["handshake", 1, 3], ["nodding", 0, 3], ["buzzwords", 0, 3]], "Reason for rejection: you.", 20],
    ["Unpaid Intern (Competitive Salary)", "Unpaid & Overtime", [["team_player", 1, 1], ["pressure", 0, 1]], "After careful consideration, we moved forward with other candidates. The consideration lasted four seconds.", 3],
    ["Vice President of Fries", "Expired Foods", [["small_talk", 1, 1], ["pressure", 0, 2]], "Please don't be disheartened, but we met the other candidates.", 8],
    ["Human in the Loop (The Loop Is Unpaid)", "Forever Beta Software", [["ask_ai", 1, 2], ["looking_busy", 0, 1]], "This is hard for us to say, so we had a machine say it.", 3],
    ["Security Guard, Door That Is Always Locked", "Wrong Floor Elevators", [["looking_busy", 0, 1]], "We have chosen a different path in your case. It leads to the exit.", 3],
    ["Senior Intern, 7th Year", "Permanently Temporary Staffing", [["nodding", 0, 2], ["team_player", 1, 1], ["passive_email", 0, 2]], "Even if it's a no today, thank you for your time. It will also be a no tomorrow. We've scheduled it.", 20],
    ["Mattress Tester (Position Filled, Do Not Wake Him)", "Third Choice Insurance", [["pressure", 0, 1], ["small_talk", 1, 1]], "This position is no longer available. It saw you coming.", 3],
    ["Meeting Coordinator for Meetings About Meetings", "Nobody Asked Consulting", [["nodding", 0, 3], ["buzzwords", 0, 1]], "We are so happy you're ready for something new! We have deleted your file so you can start right away.", 8],
    ["Dog Walker, Reports Directly to the Dog", "Two Star Catering", [["small_talk", 1, 1], ["handshake", 1, 2]], "Only a nuance tipped the scales. Then the scales fell over.", 3],
  ];
  const el = (id) => document.getElementById(id);
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  let turn = 0, sent = 0, coins = 12;

  const showJob = () => {
    const [title, firm, skills] = JOBS[turn % JOBS.length];
    el("title").textContent = title;
    el("firm").textContent = firm;
    el("skills").replaceChildren(...skills.map(([id, you, need]) => {
      const row = make("li"), icon = make("img"), ok = you >= need;
      icon.src = `img/${id}.webp`;
      icon.alt = "";
      row.append(icon, make("span", SKILLS[id]), make("b", `You ${you} / Need ${need} ${ok ? "✓" : "✗"}`, ok ? "yes" : "no"));
      return row;
    }));
  };

  el("skip").addEventListener("click", () => { turn += 1; showJob(); });
  el("apply").addEventListener("click", () => {
    const [, firm, , text, paid] = JOBS[turn % JOBS.length];
    const mail = make("article", "", "mail new");
    mail.append(make("strong", firm), make("span", text), make("span", `Emotional Damages: +${paid}`, "paid"));
    el("mails").prepend(mail);
    el("mails").lastElementChild.remove();
    sent += 1; coins += paid; turn += 1;
    el("coins").textContent = coins;
    el("score").textContent = `Applications sent: ${sent}. Job offers: 0.`;
    const stamp = el("stamp");
    stamp.classList.remove("hit");
    void stamp.offsetWidth;
    stamp.classList.add("hit");
    showJob();
  });

  for (const button of document.querySelectorAll(".faces button")) {
    const image = button.querySelector("img"), calm = image.getAttribute("src");
    let timer;
    button.addEventListener("click", () => {
      clearTimeout(timer);
      image.src = calm.replace(".webp", "-bad.webp");
      button.classList.remove("shake");
      void button.offsetWidth;
      button.classList.add("shake");
      timer = setTimeout(() => { image.src = calm; button.classList.remove("shake"); }, 1800);
    });
  }
}
