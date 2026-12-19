export type Block =
  | { t: "h"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "tip"; text: string }
  | { t: "code"; text: string };

export type Article = {
  slug: string;
  goal?: string;
  kicker: string;
  title: string;
  summary: string;
  minutes: number;
  blocks: Block[];
};

export const ARTICLES: Article[] = [
  {
    slug: "what-is-cybersecurity",
    kicker: "The basics",
    title: "Keeping digital things safe from the wrong people.",
    summary:
      "Start here if you have never studied security. What it is, why it matters, and how this site is laid out for you.",
    minutes: 5,
    blocks: [
      { t: "h", text: "What does cybersecurity mean?" },
      {
        t: "p",
        text: "Almost everything you do online runs on computers talking to other computers. When you send a message, pay a bill or watch a video, your phone or laptop sends a request across a network, and a computer somewhere else answers.",
      },
      {
        t: "p",
        text: "Cybersecurity is the work of making sure those computers, networks and accounts only do what their owners intend. That means keeping the wrong people out, and keeping the right people able to get in.",
      },
      { t: "h", text: "A house is a good way to picture it" },
      {
        t: "p",
        text: "Imagine your home. It has a lock on the door, curtains for privacy and maybe an alarm. Digital systems have the same pieces:",
      },
      {
        t: "ul",
        items: [
          "The lock is a password, which proves who you are.",
          "The door is a network port, a numbered entry point on a computer where one kind of traffic is allowed in.",
          "The curtains are encryption, which scrambles information so outsiders cannot read it.",
          "The alarm is monitoring, which tells you when something unusual happens.",
          "The burglar is an attacker, someone trying to get in without permission.",
        ],
      },
      { t: "h", text: "Who is involved?" },
      {
        t: "ul",
        items: [
          "Defenders build and protect systems. They are sometimes called the blue team.",
          "Attackers try to break in. Some are criminals, and some are ethical hackers paid to test a system before a criminal does. The paid testers are sometimes called the red team.",
          "Ordinary users, like you, whose habits matter more than most people think.",
        ],
      },
      { t: "h", text: "The three goals" },
      {
        t: "p",
        text: "Almost every security decision protects one of three things. Professionals call them confidentiality, integrity and availability. In plain words:",
      },
      {
        t: "ul",
        items: [
          "Secret: only the right people can see the information.",
          "Unchanged: nobody can alter the information without being noticed.",
          "Available: the information and the service work when you need them.",
        ],
      },
      {
        t: "p",
        text: "The next three articles take one goal each, in simple terms.",
      },
      { t: "h", text: "Where to go from here" },
      {
        t: "p",
        text: "Signal follows a simple path. First learn how computers talk to each other and what ports are. Then learn the tools people use to look closer. Then read the trends, so you can see how it all plays out in the real world.",
      },
      {
        t: "tip",
        text: "You do not need to memorise anything. Read the three goal articles, then open the Ports page and look up one port you have heard of, such as 443 or 22.",
      },
    ],
  },
  {
    slug: "keep-a-secret-online",
    goal: "Secret",
    kicker: "Goal 01 · Secret",
    title: "How do you keep a secret on the internet?",
    summary:
      "Confidentiality in plain words: who can see your information, how it leaks, and the habits that stop it.",
    minutes: 4,
    blocks: [
      { t: "h", text: "What confidentiality means" },
      {
        t: "p",
        text: "Confidentiality means only the people who are meant to see something can see it. Your messages, passwords, photos, medical records and bank details should be visible to you and the services you trust, and nobody else.",
      },
      { t: "h", text: "How secrets leak" },
      {
        t: "ul",
        items: [
          "Weak or reused passwords. If one website is breached and you used the same password elsewhere, attackers try it everywhere.",
          "Phishing. A fake email or message tricks you into typing your password into a page the attacker controls.",
          "Data breaches. A company you trusted is hacked and its customer records are stolen.",
          "Eavesdropping. On an unprotected network, someone nearby may be able to read traffic that is not encrypted.",
          "Oversharing. Posting a boarding pass, an ID or a work screen on social media.",
        ],
      },
      { t: "h", text: "How secrets are protected" },
      {
        t: "p",
        text: "Passwords. Use a different long password for every account. A password manager remembers them for you, so you only need to remember one strong one.",
      },
      {
        t: "p",
        text: "Two-step login. Also called two-factor authentication. Even if someone learns your password, they still need a second proof, such as a code from an app on your phone.",
      },
      {
        t: "p",
        text: "Encryption. Encryption scrambles data so that only someone with the right key can read it. When a website address starts with https and your browser shows a padlock, the traffic between you and the site is encrypted. Someone watching the network sees scrambled data instead of your password.",
      },
      {
        t: "p",
        text: "Need to know. Inside organisations, people are given access only to what their job needs. This is called least privilege, and it limits the damage if one account is stolen.",
      },
      {
        t: "tip",
        text: "Try this today: turn on two-step login for your email. Email can reset almost every other account you own, so protect it first.",
      },
      { t: "h", text: "Where ports fit in" },
      {
        t: "p",
        text: "A secret service is only as private as its open doors. Port 443 carries encrypted web traffic. Port 80 carries the older, unencrypted version. Knowing which port a service uses tells you a lot about how well it keeps secrets, and that is why the Ports page is step one of the path.",
      },
    ],
  },
  {
    slug: "how-do-you-know-nobody-changed-it",
    goal: "Unchanged",
    kicker: "Goal 02 · Unchanged",
    title: "How do you know nobody changed it?",
    summary:
      "Integrity in plain words: how data gets tampered with, and how fingerprints and signatures catch it.",
    minutes: 4,
    blocks: [
      { t: "h", text: "What integrity means" },
      {
        t: "p",
        text: "Integrity means information is accurate and has not been changed by someone who should not have changed it. A secret can stay private and still be useless if it was quietly altered.",
      },
      { t: "h", text: "Examples of tampering" },
      {
        t: "ul",
        items: [
          "A bank transfer is changed in transit so the money goes to a different account.",
          "A popular program is replaced on a download site with a version that contains malware.",
          "A website is defaced, with its pages edited by an intruder.",
          "A log file is edited to hide what an attacker did.",
        ],
      },
      { t: "h", text: "The digital fingerprint" },
      {
        t: "p",
        text: "A hash is a short fingerprint calculated from a file. Run the same file through the same hash function and you always get the same fingerprint. Change a single character in the file and the fingerprint changes completely.",
      },
      {
        t: "p",
        text: "That is why trustworthy download pages publish the expected hash next to the file. After downloading, you calculate the hash yourself and compare. If it matches, the file is what the publisher intended.",
      },
      { t: "p", text: "On Windows, in PowerShell:" },
      { t: "code", text: "Get-FileHash .\\setup.exe -Algorithm SHA256" },
      { t: "p", text: "On Linux or macOS, in a terminal:" },
      { t: "code", text: "sha256sum setup.exe" },
      {
        t: "p",
        text: "On macOS you can also use: shasum -a 256 setup.exe",
      },
      { t: "h", text: "Signatures and other protections" },
      {
        t: "ul",
        items: [
          "Digital signatures prove who published something and that it was not changed afterwards. Your phone and computer check signatures on updates automatically.",
          "Backups and version history let you go back to a known good copy.",
          "Logs record who did what, so changes can be noticed and traced.",
          "Permissions mean fewer people are allowed to change things in the first place.",
        ],
      },
      {
        t: "tip",
        text: "Download software only from the publisher's own site or an official app store, and install updates when they are offered. Updates are signed, so they are one of the safest ways to change your own software.",
      },
    ],
  },
  {
    slug: "when-a-website-disappears",
    goal: "Available",
    kicker: "Goal 03 · Available",
    title: "What happens when a website disappears?",
    summary:
      "Availability in plain words: outages, floods of traffic, ransomware, and how defenders keep services running.",
    minutes: 4,
    blocks: [
      { t: "h", text: "What availability means" },
      {
        t: "p",
        text: "Availability means a system works when people need it. A hospital that cannot open patient records, or a shop whose website is down on a sale day, has a security problem even if nothing was stolen.",
      },
      { t: "h", text: "Why things become unavailable" },
      {
        t: "ul",
        items: [
          "Hardware failure, power cuts and human mistakes. Many outages are not attacks at all.",
          "Denial-of-service attacks. Imagine thousands of people crowding the door of a shop so real customers cannot get in. An attacker sends a flood of traffic so a server cannot answer real visitors. When the flood comes from many machines at once, it is called a distributed denial of service, or DDoS.",
          "Ransomware. Malware locks a victim's files and demands payment to unlock them.",
          "Unpatched software. A known flaw is left open, and an attacker uses it to crash or take over a service.",
        ],
      },
      { t: "h", text: "How defenders keep things running" },
      {
        t: "ul",
        items: [
          "Backups. A recent copy, stored somewhere an attacker cannot reach, turns a disaster into an inconvenience. Test that you can really restore from them.",
          "Redundancy. Run more than one copy of a service so that if one fails, another takes over.",
          "Traffic filtering. Services that absorb or filter floods of traffic before they reach your server.",
          "Updates. Install security patches so known flaws are closed.",
          "A response plan. Know in advance who does what when something breaks.",
        ],
      },
      {
        t: "tip",
        text: "At home, the equivalent is simple: keep a backup of your important files on an external drive or a cloud service, and keep your devices updated.",
      },
      { t: "h", text: "Back to the doors" },
      {
        t: "p",
        text: "Every open port is a place where a service answers requests, which also makes it a place that can be flooded or attacked. Closing ports you do not need is one of the easiest ways to shrink the target. The next step on the path is the Ports page, where you can see what each common port does.",
      },
    ],
  },
];

export const getArticle = (slug: string) =>
  ARTICLES.find((a) => a.slug === slug);
