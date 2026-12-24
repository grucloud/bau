import { assign, get, pipe } from "riocuru";

const createFeature = ({
  bau: {
    tags: { div, h4, p },
  },
}) => ({
  Feature: ({ title, Content }) =>
    div({ className: "feature" }, h4(title), p(Content())),
});

export default pipe(
  assign({
    className: ({ css }) => css`
      margin: 1rem;
      padding: 1rem;
      display: flex;
      flex-direction: row;
      justify-content: space-around;
      & .feature {
        background-color: var(--color-emphasis-50);
        border-radius: 0.5rem;
        margin: 1rem;
        padding: 1rem;
        flex-grow: 1;
        & p {
          color: var(--font-color-secondary);
        }
      }
    `,
    Feature: pipe(createFeature, get("Feature")),
  }),
  ({
    bau: {
      tags: { div },
    },
    className,
    Feature,
  }) => ({
    Features: ({ featuresContent }) =>
      div(
        {
          class: className,
        },
        featuresContent.map(Feature)
      ),
  })
);
