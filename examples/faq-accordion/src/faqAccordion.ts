import { type Context } from "@grucloud/bau-ui/context";

const FAQS = [
  {
    question: "What is Frontend Mentor, and how will it help me?",
    answer:
      "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
  },
  {
    question: "Is Frontend Mentor free?",
    answer:
      "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
  },
  {
    question: "Can I use Frontend Mentor projects in my portfolio?",
    answer:
      "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
  },
  {
    question: "How can I get help if I'm stuck on a challenge?",
    answer:
      "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
  },
];

// The accordion is HTML only: <details> and <summary> open and close the
// answers, with keyboard support and the expanded state for screen readers.
// The same `name` on every <details> keeps a single answer open at a time.
export default function (context: Context) {
  const { bau, css } = context;
  const { h1, article, img, details, summary, p } = bau.tags;

  const className = css`
    width: min(600px, 100% - 2rem);
    margin: 2rem auto;
    padding: 2.5rem;
    border-radius: 1rem;
    background-color: var(--White);
    box-shadow: 0 2rem 3.5rem hsl(275 100% 50% / 0.1);
    h1 {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 1rem;
      color: var(--Dark-purple);
      font-size: 3.5rem;
      font-weight: 700;
    }
    details {
      padding-block: 1.5rem;
      border-bottom: 1px solid var(--Light-pink);
      &:last-of-type {
        border-bottom: none;
        padding-bottom: 0;
      }
      /* Animate the opening and the closing, where supported */
      interpolate-size: allow-keywords;
      &::details-content {
        height: 0;
        overflow: clip;
        transition: height 0.3s ease, content-visibility 0.3s allow-discrete;
      }
      &[open]::details-content {
        height: auto;
      }
    }
    summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      color: var(--Dark-purple);
      font-size: 1.125rem;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
      &::-webkit-details-marker {
        display: none;
      }
      &::after {
        content: url("./assets/images/icon-plus.svg");
        flex-shrink: 0;
        width: 30px;
        height: 30px;
      }
      &:hover,
      &:focus-visible {
        color: var(--pink);
      }
    }
    details[open] > summary::after {
      content: url("./assets/images/icon-minus.svg");
    }
    details p {
      padding-top: 1.5rem;
      color: var(--Grayish-purple);
      line-height: 1.5;
    }
    @media (max-width: 600px) {
      padding: 1.5rem;
      h1 {
        font-size: 2rem;
      }
      summary {
        font-size: 1rem;
      }
    }
  `;

  function FaqAccordion() {
    return article(
      { class: className },
      h1(img({ src: "./assets/images/icon-star.svg", alt: "" }), "FAQs"),
      FAQS.map(({ question, answer }, index) =>
        details(
          // The first answer is open, as in the design
          { name: "faq", open: index == 0 },
          summary(question),
          p(answer)
        )
      )
    );
  }

  return { FaqAccordion };
}
