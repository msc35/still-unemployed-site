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
  // Applications before each invitation, the invitation, the interviewer, the questions.
  // Answers: emoji, text, how the interviewer takes it.
  const INTERVIEWS = [
    {
      after: 4,
      invite: ["Automatic Recruiter", "You got an interview!", "Our system picked you by mistake. Fixing it takes longer than meeting you. Wednesday at 11."],
      round: "Round 1 · SlowerCar", face: "brittany", title: "The \"Quick\" Phone Screen",
      about: "Brittany from HR. She asks you to read her your CV. She has your CV.", type: "We're a Family",
      questions: [
        ["What's your biggest weakness? I'll go first: hiring.", [["🤗", "I hug for too long.", "good"], ["⚡", "I deliver too much value.", "bad"], ["🍩", "Doughnuts.", "terrible"]]],
        ["Can we call your mother? It's just a reference check.", [["🥧", "Yes! She baked you a pie.", "good"], ["☎️", "She's my strongest reference.", "bad"], ["📵", "Please don't. She'll talk.", "terrible"]]],
      ],
    },
    {
      after: 3,
      invite: ["Scheduling", "Your next interview is ready!", "Monday at 9. Don't ask who it's with. We asked twice and they just laughed."],
      round: "Round 2 · SlowerCar", face: "timmy", title: "The School Run",
      about: "Timmy, 7, the Director's son. Pick him up at 3.", type: "No Bullshit",
      questions: [
        ["Teach me how to tie a shoe. I have a meeting in ten minutes.", [["👟", "Buy slip-ons.", "good"], ["🫴", "Give me your foot.", "bad"], ["🪢", "Step one: secure both stakeholders.", "terrible"]]],
        ["What do you want to be when you grow up? I still want to be an astronaut.", [["🛏️", "Rested.", "good"], ["🧑‍🚀", "Your co-pilot!", "bad"], ["👔", "A shareholder.", "terrible"]]],
      ],
    },
  ];
  const REACTIONS = {
    good: ["✓ Good answer", "good", ["\"Finally, a normal person.\"", "\"Wow. I'm writing that down. I'll say it was mine.\"", "\"I got goosebumps. Or it's the air conditioning.\"", "\"Correct. I didn't know there was a correct one.\""]],
    bad: ["− Bad answer", "meh", ["\"Hm.\" Writes for two full minutes.", "\"Interesting.\" It was not interesting.", "\"Okay. We'll pretend you're nervous.\"", "\"I've heard worse. Not today, but I have.\""]],
    terrible: ["✗ Terrible answer", "bad", ["\"I'm going to need a minute. And a drink.\"", "\"Did you hear yourself? I did. I'd like to stop.\"", "\"Can you repeat that? I want to put it on speaker.\""]],
  };
  const LAST_REJECTION = ["SlowerCar", "Great news! We are moving to the next step. You are not, but we wanted to share our joy.", 20];
  const PORTFOLIO_URL = "https://msc35.github.io/cv/portfolio";
  // Fill this in when the game is out: the last card then offers the download.
  const APP_STORE_URL = "";
  const INVITE_COINS = 50, FIRST_COINS = 12, PAUSE = 500;

  const el = (id) => document.getElementById(id);
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const face = (name) => {
    const image = make("img", "", "face");
    image.src = `img/${name}.webp`;
    image.width = image.height = 420;
    image.alt = "";
    return image;
  };
  const card = el("card");
  const firstMails = el("mails").innerHTML;
  const mix = (list) => list.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
  let turn, sent, coins, level, sinceInvite, spoken, ready = 0;

  // A new page ignores taps for a moment, so fast tapping never skips one unread.
  const action = (text, run, className = "btn") => {
    const button = make("button", text, className);
    button.type = "button";
    button.addEventListener("click", () => { if (performance.now() >= ready) run(); });
    return button;
  };
  const link = (text, url, className = "btn") => {
    const node = make("a", text, className);
    node.href = url;
    return node;
  };
  const page = (className, ...nodes) => {
    ready = performance.now() + PAUSE;
    card.className = `job ${className}`;
    card.replaceChildren(...nodes);
    card.focus({ preventScroll: true });
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
  };
  const showScore = () => {
    el("coins").textContent = coins;
    el("score").textContent = `Applications sent: ${sent}. Interviews: ${level}. Job offers: 0.`;
  };
  const receive = (from, text, paid, isInvite) => {
    const mail = make("article", "", isInvite ? "mail new invite" : "mail new");
    mail.append(make("strong", from), make("span", text), make("span", `Emotional Damages: +${paid}`, "paid"));
    el("mails").prepend(mail);
    el("mails").lastElementChild.remove();
    coins += paid;
    showScore();
  };

  const showJob = () => {
    const [title, firm, skills] = JOBS[turn % JOBS.length];
    const list = make("ul");
    list.append(...skills.map(([id, you, need]) => {
      const row = make("li"), icon = make("img"), ok = you >= need;
      icon.src = `img/${id}.webp`;
      icon.alt = "";
      row.append(icon, make("span", SKILLS[id]), make("b", `You ${you} / Need ${need} ${ok ? "✓" : "✗"}`, ok ? "yes" : "no"));
      return row;
    }));
    el("title").textContent = title;
    el("firm").textContent = firm;
    el("skills").replaceWith(list);
    list.id = "skills";
  };
  const openJobs = () => {
    const title = make("h3"), firm = make("p", "", "firm"), skills = make("ul"), acts = make("div", "", "acts");
    title.id = "title"; firm.id = "firm"; skills.id = "skills";
    const stamp = make("span", "SENT", "stamp");
    stamp.setAttribute("aria-hidden", "true");
    acts.append(
      action("Skip", () => { turn += 1; showJob(); }, "btn quiet"),
      action("Apply", () => {
        const [, from, , text, paid] = JOBS[turn % JOBS.length];
        sent += 1; sinceInvite += 1; turn += 1;
        receive(from, text, paid);
        if (sinceInvite === INTERVIEWS[level].after) { showInvite(); return; }
        stamp.classList.remove("hit");
        void stamp.offsetWidth;
        stamp.classList.add("hit");
        showJob();
      }),
    );
    page("", title, firm, skills, stamp, acts);
    showJob();
  };

  const showInvite = () => {
    const [from, subject, text] = INTERVIEWS[level].invite;
    sinceInvite = 0;
    level += 1;
    receive(from, `${subject} ${text}`, INVITE_COINS, true);
    page("letter invited", make("p", from, "firm"), make("h3", subject), make("p", text, "body"),
      action("Start Interview", () => ask(INTERVIEWS[level - 1], 0)));
  };
  const ask = (talk, number) => {
    const [question, answers] = talk.questions[number];
    const head = make("div", "", "who"), names = make("div"), list = make("div", "", "answers");
    names.append(make("p", `${talk.round} · Q ${number + 1}/${talk.questions.length}`, "firm"), make("strong", talk.title),
      make("p", talk.about, "about"), make("span", talk.type, "tag"));
    head.append(face(talk.face), names);
    for (const [emoji, text, taken] of mix(answers)) {
      const button = action("", () => react(talk, number, taken), "answer");
      const icon = make("span", emoji);
      icon.setAttribute("aria-hidden", "true");
      button.append(icon, text);
      list.append(button);
    }
    page("talk", head, make("h3", question), list);
  };
  const react = (talk, number, taken) => {
    const [label, mood, lines] = REACTIONS[taken];
    const line = mix(lines.filter((text) => !spoken.includes(text)))[0];
    spoken.push(line);
    page(`talk after ${taken}`, face(`${talk.face}-${mood}`), make("strong", label, "label"), make("h3", line),
      action("Continue", () => {
        if (number + 1 < talk.questions.length) ask(talk, number + 1);
        else if (level < INTERVIEWS.length) openJobs();
        else showLastRejection();
      }));
  };

  const showLastRejection = () => {
    const [from, text, paid] = LAST_REJECTION;
    receive(from, text, paid);
    page("letter", make("p", from, "firm"), make("h3", text), make("p", `Emotional Damages: +${paid}`, "paid"),
      action("Continue", showEnd));
  };
  const showEnd = () => {
    const links = make("div", "", "links");
    if (APP_STORE_URL) links.append(link("Download the full game", APP_STORE_URL));
    links.append(link("Get the developer a job", PORTFOLIO_URL, APP_STORE_URL ? "btn quiet" : "btn"), action("Play Again", start, "btn quiet"));
    page("end", face("opening"), make("h3", "Still unemployed"),
      make("p", `${sent} applications, ${level} interviews, 0 job offers.`, "body"),
      make("p", APP_STORE_URL ? "The full game is on iPhone." : "The full game is coming soon to iPhone.", "body"), links);
  };

  const start = () => {
    turn = sent = level = sinceInvite = 0;
    coins = FIRST_COINS;
    spoken = [];
    el("mails").innerHTML = firstMails;
    showScore();
    openJobs();
  };
  // The first card opens without moving the page or the focus.
  const { focus } = card;
  card.focus = () => {};
  start();
  card.focus = focus;
  ready = 0;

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
