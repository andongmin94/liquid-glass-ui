export type BlogSection = {
  heading: string;
  paragraphs: readonly string[];
  points?: readonly string[];
};
export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  author: string;
  published: string;
  readingMinutes: number;
  sections: readonly BlogSection[];
};

export const demoPosts: readonly BlogPost[] = [
  {
    slug: "the-review-between-releases",
    title: "The review between releases",
    summary: "How a short meeting can catch problems that a release checklist misses.",
    topic: "Practice",
    author: "Inez Pérez",
    published: "2026-10-09",
    readingMinutes: 4,
    sections: [
      {
        heading: "Bring real examples",
        paragraphs: [
          "Once a release has settled, ask the people who used it what they had to look up, who they had to contact, and what they tried twice. Ask for specific examples. They give the team something concrete to change.",
          "In one billing review, the operations team brought a screenshot of a cancelled subscription. An administrator could still see its past invoices, while a teammate with billing access had to ask support to send the same PDFs. Both people had followed the instructions they could see. The screenshot, the account permissions, and the support request helped the team replay what happened in the right order.",
          "Ask each person to bring one example they can tell in under two minutes. Keep a record of the situation, the step where someone lost momentum, and what they did to finish. Remove account names and personal details before adding examples to a shared document.",
        ],
        points: [
          "One confusing message",
          "One unexpected handoff",
          "One action that took too long",
        ],
      },
      {
        heading: "Agree on a smaller change",
        paragraphs: [
          "Pick a detail you can improve by the next release. Write down the change and who will check it. Keep the examples in the release notes so the team can see what prompted the decision.",
          "For the billing example, the team chose to keep invoice history visible after cancellation to anyone who already had billing access. The change fit within the existing permissions. The designer wrote the explanation for the subscription screen and the engineer added a test for a billing teammate opening the latest invoice on a cancelled account.",
          "Give the decision a home alongside the work. The release ticket can hold the short reproduction, the owner, and the statement the team plans to check. Save a link to the fuller notes for someone who needs to understand the decision later.",
        ],
      },
      {
        heading: "Check it next time",
        paragraphs: [
          "At the next review, revisit the original example and see what is different. A clear before and after is more informative than an abstract score.",
          "Run the same task using a test account with the same permissions. Start on the page the teammate originally saw, follow the visible controls, and record whether you can find and open the invoice. Ask support whether anyone still needed a PDF sent manually during the first week after the change.",
          "Close the item when the original path works and the follow-up observations agree. If the task still breaks, keep the new example with the old one. That record makes the next review a continuation of the work instead of a fresh search for context.",
        ],
      },
    ],
  },
  {
    slug: "the-information-in-a-status",
    title: "The information in a status",
    summary: "Give people enough context to decide what to do after they see a status.",
    topic: "Interfaces",
    author: "Nao Park",
    published: "2026-09-21",
    readingMinutes: 3,
    sections: [
      {
        heading: "Tell people what happened",
        paragraphs: [
          "A status indicates a state, but the surrounding text explains it. If an upload is delayed, tell the person what part of the process is still running and whether they can leave the screen.",
        ],
      },
      {
        heading: "Leave space for the next action",
        paragraphs: [
          "A useful status is next to the action it affects. Make it possible to retry a failed action without re-entering the same information.",
        ],
      },
    ],
  },
  {
    slug: "a-short-record-of-decisions",
    title: "A short record of decisions",
    summary: "Document the context someone will need when the same question comes up again.",
    topic: "Writing",
    author: "Owen Bell",
    published: "2026-09-03",
    readingMinutes: 5,
    sections: [
      {
        heading: "Keep the question visible",
        paragraphs: [
          "Begin with the decision the team had to make. The original question explains why some options mattered and why others were set aside.",
        ],
      },
      {
        heading: "Note the next review",
        paragraphs: [
          "Record what would change your mind. Make it easy to review the decision when a dependency changes or new evidence turns up.",
        ],
      },
    ],
  },
  {
    slug: "the-mobile-handoff",
    title: "The mobile handoff",
    summary: "Three useful checks before handing a responsive interface to another team.",
    topic: "Interfaces",
    author: "Inez Pérez",
    published: "2026-08-30",
    readingMinutes: 4,
    sections: [
      {
        heading: "Use a real label",
        paragraphs: [
          "Test the longest label that could appear in the interface. Write down how it wraps and where the next control moves.",
        ],
      },
      {
        heading: "Follow the focus",
        paragraphs: [
          "Open and close every menu using only a keyboard. Check where focus lands after a person dismisses a dialog or saves their changes.",
        ],
      },
      {
        heading: "Look at the end of the form",
        paragraphs: [
          "Fill in the form on a narrow screen. Determine whether you can still see the status beside the action after the software keyboard appears.",
        ],
      },
    ],
  },
  {
    slug: "questions-for-a-first-test",
    title: "Questions for a first test",
    summary: "Keep early sessions focused on what someone is trying to get done.",
    topic: "Practice",
    author: "Nao Park",
    published: "2026-08-14",
    readingMinutes: 3,
    sections: [
      {
        heading: "Start with their goal",
        paragraphs: [
          "Ask what the person expected to accomplish before you show them where any controls are. Let their description establish the terms you use.",
        ],
      },
      {
        heading: "Keep the script short",
        paragraphs: [
          "Use tasks that leave people room to choose a path. Ask what they expect before they take an action, then compare that expectation with what happens.",
        ],
      },
    ],
  },
];

export function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
