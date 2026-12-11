import { type Context } from "@grucloud/bau-ui/context";
import {
  type Fault,
  type Values,
  validateCallsign,
  validateEmail,
  validatePassword,
  validateConfirm,
  validateTerms,
  passwordStrength,
  STRENGTH_LABELS,
} from "./validate";

type Name = keyof Values;
type Status = "idle" | "submitting" | "success";

// There is no server: wait this long before showing the success message
export const SUBMIT_DELAY = 1500;

const image = (name: string) =>
  `${import.meta.env.BASE_URL}assets/images/${name}`;

const FIELDS: { name: Name; label: string; validate: (v: Values) => Fault | undefined }[] = [
  { name: "callsign", label: "Callsign", validate: validateCallsign },
  { name: "email", label: "Email", validate: validateEmail },
  { name: "password", label: "Password", validate: validatePassword },
  { name: "confirm", label: "Confirm", validate: validateConfirm },
  { name: "terms", label: "Terms", validate: validateTerms },
];

export default function (context: Context) {
  const { bau, css } = context;
  const {
    main,
    div,
    section,
    header,
    h1,
    h2,
    p,
    span,
    strong,
    img,
    form,
    fieldset,
    label,
    input,
    button,
    a,
    ul,
    li,
  } = bau.tags;

  const className = css`
    min-height: 100vh;
    width: min(100%, 40rem);
    margin-inline: auto;
    padding: 2rem 1rem 3rem;
    display: grid;
    align-content: start;

    /* Brand column */
    .brand-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      img {
        display: block;
      }
    }
    .ready {
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-400);
      &.complete {
        color: var(--lime-500);
      }
    }
    h1 {
      margin-top: 2.25rem;
      font: 800 2.25rem / 2.5rem var(--font-display);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--neutral-100);
    }
    .slashes {
      color: var(--lime-500);
    }
    h1 .slashes {
      margin-right: 0.25em;
    }
    .tagline {
      margin-top: 0.75rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-300);
    }

    /* Operator ID: a one-line strip on mobile and tablet */
    .readout {
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--neutral-700);
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-areas: "label operator";
      gap: 1rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-400);
      .readout-label {
        grid-area: label;
      }
      .ready,
      ul {
        display: none;
      }
    }
    .operator {
      grid-area: operator;
      justify-self: end;
      overflow-wrap: anywhere;
      text-transform: none;
      color: var(--neutral-100);
      &.unassigned {
        text-transform: uppercase;
        color: var(--neutral-400);
      }
    }
    .rows {
      grid-area: rows;
      list-style: none;
      margin-top: 1rem;
      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        line-height: 1.5rem;
      }
      .leader {
        flex: 1;
        border-bottom: 1px dotted var(--neutral-700);
      }
      [data-tone="ok"],
      [data-tone="locked"] {
        color: var(--neutral-100);
      }
      [data-tone="fault"] {
        color: var(--red-400);
      }
    }

    /* The panel holds the form, then the success message */
    .panel {
      position: relative;
      margin-top: 2rem;
      padding: 2rem 1.25rem;
      background-color: var(--neutral-900);
      border: 1px solid var(--neutral-800);
      display: grid;
      > * {
        grid-area: 1 / 1;
        min-width: 0;
      }
      &::before,
      &::after {
        content: "";
        position: absolute;
        width: 1.5rem;
        height: 1.5rem;
        border: 0 solid var(--lime-500);
        pointer-events: none;
      }
      &::before {
        top: -1px;
        left: -1px;
        border-top-width: 2px;
        border-left-width: 2px;
      }
      &::after {
        bottom: -1px;
        right: -1px;
        border-bottom-width: 2px;
        border-right-width: 2px;
      }
      &.done form {
        display: none;
      }
    }

    form {
      display: flex;
      flex-direction: column;
    }
    .panel-header {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 1rem;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid var(--neutral-700);
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-500);
      h2 {
        font: inherit;
        color: var(--neutral-100);
      }
      .long {
        display: none;
      }
    }
    fieldset {
      border: none;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    /* Text fields */
    .field > label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-300);
      .prompt {
        margin-right: 0.5rem;
        color: var(--lime-500);
      }
    }
    .control {
      position: relative;
      input {
        display: block;
        width: 100%;
        height: 3rem;
        padding: 0 3rem 0 1rem;
        background-color: var(--navy-950);
        border: 1px solid var(--neutral-600);
        border-radius: 0;
        color: var(--neutral-50);
        font: 400 1rem / 1.5rem var(--font-mono);
        &[type="password"] {
          letter-spacing: 0.16em;
        }
        &::placeholder {
          color: var(--neutral-500);
          letter-spacing: normal;
        }
        &:hover {
          border-color: var(--neutral-400);
        }
        &:focus {
          outline: none;
        }
        &:focus-visible {
          border-color: var(--lime-500);
          outline: 2px solid var(--lime-500);
          outline-offset: 2px;
        }
      }
      &.revealable input {
        padding-right: 5.5rem;
      }
    }
    .field.invalid .control input:not(:focus-visible) {
      border-color: var(--red-400);
    }
    .adornments {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding-right: 0.25rem;
      pointer-events: none;
      .valid {
        display: block;
      }
      .valid:only-child {
        margin-right: 0.75rem;
      }
    }
    .reveal {
      pointer-events: auto;
      width: 2.5rem;
      height: 2.5rem;
      display: grid;
      place-items: center;
      background: none;
      border: none;
      cursor: pointer;
      opacity: 0.85;
      &:hover {
        opacity: 1;
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
      }
      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    }

    /* Password strength */
    .meter {
      margin-top: 0.5rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.25rem;
      span {
        height: 4px;
        background-color: var(--neutral-700);
        transition: background-color 0.2s;
      }
    }
    [data-strength="1"] .meter span:nth-child(-n + 1) {
      background-color: var(--red-400);
    }
    [data-strength="2"] .meter span:nth-child(-n + 2) {
      background-color: var(--amber-400);
    }
    [data-strength="3"] .meter span:nth-child(-n + 3),
    [data-strength="4"] .meter span {
      background-color: var(--lime-500);
    }
    .strength {
      flex-shrink: 0;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    [data-strength="1"] .strength {
      color: var(--red-400);
    }
    [data-strength="2"] .strength {
      color: var(--amber-400);
    }
    [data-strength="3"] .strength,
    [data-strength="4"] .strength {
      color: var(--lime-500);
    }

    /* Hint, error and strength under a field */
    .messages {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      font-size: 0.75rem;
      line-height: 1rem;
      color: var(--neutral-400);
      > * {
        margin-top: 0.5rem;
      }
    }
    .error {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      color: var(--red-400);
      img {
        flex-shrink: 0;
      }
    }

    /* Terms */
    .terms .check {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      color: var(--neutral-300);
      input {
        flex-shrink: 0;
        appearance: none;
        width: 1.5rem;
        height: 1.5rem;
        background: var(--navy-950) center no-repeat;
        border: 1px solid var(--neutral-600);
        cursor: pointer;
        &:hover {
          border-color: var(--neutral-400);
        }
        &:checked {
          background-color: var(--lime-500);
          background-image: url("${image("icon-tick-16.svg")}");
          border-color: var(--lime-500);
        }
        &:focus-visible {
          outline: 2px solid var(--lime-500);
          outline-offset: 2px;
        }
      }
    }
    .terms.invalid .check input {
      border-color: var(--red-400);
    }
    .terms .messages > * {
      margin-top: 0.75rem;
    }

    a {
      white-space: nowrap;
      color: var(--lime-500);
      text-decoration: underline dotted var(--lime-alpha-60);
      text-underline-offset: 4px;
      &:hover {
        color: var(--neutral-50);
        text-decoration-color: var(--neutral-300);
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
        outline-offset: 2px;
      }
    }

    .button {
      width: 100%;
      min-height: 3rem;
      padding: 0 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--lime-500);
      border: 1px solid var(--lime-500);
      border-radius: 0;
      color: var(--navy-950);
      font: 700 0.875rem / 1.5rem var(--font-mono);
      letter-spacing: 0.16em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      transition:
        background-color 0.15s,
        border-color 0.15s,
        box-shadow 0.15s;
      &:hover {
        color: var(--navy-950);
        background-color: var(--neutral-50);
        border-color: var(--neutral-50);
        box-shadow: 4px 4px 0 var(--lime-700);
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
        outline-offset: 2px;
      }
      &.busy {
        background-color: transparent;
        border-color: var(--lime-500);
        color: var(--lime-500);
        box-shadow: none;
        cursor: progress;
      }
    }
    .cursor {
      animation: blink 1s steps(1) infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0;
      }
    }
    form > .button {
      margin-top: 1.5rem;
    }
    .login {
      margin-top: 1.5rem;
      text-align: center;
      color: var(--neutral-300);
    }

    /* Success */
    .success {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      > img {
        margin: -1rem 0 -1rem -1rem;
      }
      h2 {
        margin-top: 0.75rem;
        font: 800 1.5rem / 2rem var(--font-display);
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--neutral-100);
        &:focus {
          outline: none;
        }
      }
      p {
        margin-top: 1rem;
        color: var(--neutral-300);
        overflow-wrap: anywhere;
      }
      strong {
        font-weight: 400;
        color: var(--lime-500);
      }
      .button {
        margin-top: 2rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .cursor {
        animation: none;
      }
      .meter span,
      .button {
        transition: none;
      }
    }

    @media (min-width: 40rem) {
      padding-block: 3rem;
      h1 {
        font-size: 2.5rem;
        line-height: 3rem;
      }
      .panel {
        padding: 2.5rem;
      }
      .panel-header {
        .long {
          display: inline;
        }
        .short {
          display: none;
        }
      }
    }

    /* Desktop: brand column on the left, the panel on the right */
    @media (min-width: 75rem) {
      width: auto;
      grid-template-columns: minmax(0, 35rem) 30rem;
      justify-content: center;
      align-items: center;
      align-content: center;
      column-gap: 5rem;
      padding: 5.5rem 2rem;
      .brand-bar .ready {
        display: none;
      }
      h1 {
        margin-top: 5rem;
        font-size: 4.5rem;
        line-height: 5rem;
      }
      .tagline {
        margin-top: 1.5rem;
      }
      .readout {
        margin-top: 4rem;
        padding-top: 1.5rem;
        grid-template-columns: 1fr auto;
        grid-template-areas:
          "label ready"
          "operator operator"
          "rows rows";
        gap: 0;
        .ready {
          display: block;
          grid-area: ready;
        }
        ul {
          display: block;
        }
      }
      .operator {
        justify-self: start;
        margin-top: 0.5rem;
        font: 800 1.5rem / 2rem var(--font-display);
        letter-spacing: 0.04em;
      }
      .panel {
        margin-top: 0;
        &.done form {
          display: flex;
          visibility: hidden;
        }
      }
      .success {
        align-self: center;
      }
    }
  `;

  function SignUp() {
    // The values typed by the user
    const values = {
      callsign: bau.state(""),
      email: bau.state(""),
      password: bau.state(""),
      confirm: bau.state(""),
      terms: bau.state(false),
    };
    // A field shows its error once it has been checked:
    // on blur with something in it, or on submit.
    const checked = Object.fromEntries(
      FIELDS.map(({ name }) => [name, bau.state(false)]),
    ) as Record<Name, { val: boolean }>;
    const revealed = {
      password: bau.state(false),
      confirm: bau.state(false),
    };
    const status = bau.state<Status>("idle");
    const announcement = bau.state("");

    const current = (): Values => ({
      callsign: values.callsign.val,
      email: values.email.val,
      password: values.password.val,
      confirm: values.confirm.val,
      terms: values.terms.val,
    });
    const validators = Object.fromEntries(
      FIELDS.map(({ name, validate }) => [name, validate]),
    ) as Record<Name, (v: Values) => Fault | undefined>;

    const faultOf = (name: Name) => validators[name](current());
    const shownFault = (name: Name) =>
      checked[name].val ? faultOf(name) : undefined;
    const isOk = (name: Name) =>
      name == "terms" ? !faultOf(name) : checked[name].val && !faultOf(name);
    const readyCount = () => FIELDS.filter(({ name }) => isOk(name)).length;
    const operatorId = () =>
      validateCallsign(current()) ? undefined : values.callsign.val.trim();
    const strength = () => passwordStrength(values.password.val);

    // Live region: clear it first so the same message is announced again
    const announce = (message: string) => {
      announcement.val = "";
      setTimeout(() => (announcement.val = message), 100);
    };

    const shake = (element: HTMLElement) =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      element.animate(
        [0, -8, 8, -6, 6, -3, 0].map((x) => ({
          transform: `translateX(${x}px)`,
        })),
        { duration: 400, easing: "ease-out" },
      );

    const Ready = () =>
      span(
        {
          class: () => [
            "ready",
            (status.val == "success" || readyCount() == FIELDS.length) &&
              "complete",
          ],
        },
        () =>
          status.val == "success"
            ? "Provisioned"
            : `${readyCount()}/${FIELDS.length} ready`,
      );

    const rowStatus = (name: Name) => {
      if (status.val == "success") return { tone: "locked", text: "Locked" };
      if (isOk(name)) return { tone: "ok", text: "OK" };
      const fault = shownFault(name);
      if (fault) return { tone: "fault", text: fault.code };
      return { tone: "pending", text: name == "terms" ? "Required" : "Pending" };
    };

    const Readout = () =>
      section(
        { class: "readout", "aria-label": "Operator ID" },
        span({ class: "readout-label", "aria-hidden": "true" }, "Operator ID"),
        Ready(),
        p(
          { class: () => ["operator", !operatorId() && "unassigned"] },
          () => operatorId() ?? "Unassigned",
        ),
        ul(
          { class: "rows" },
          FIELDS.map(({ name, label }) =>
            li(
              span(label),
              span({ class: "leader", "aria-hidden": "true" }),
              span(
                { "data-tone": () => rowStatus(name).tone },
                () => rowStatus(name).text,
              ),
            ),
          ),
        ),
      );

    const ErrorMessage = (name: Name) =>
      p(
        { id: `${name}-error`, class: "error" },
        img({ src: image("icon-alert.svg"), alt: "", width: 16, height: 16 }),
        shownFault(name)?.message,
      );

    const TextField = ({
      name,
      text,
      type,
      hint,
      ...rest
    }: {
      name: "callsign" | "email" | "password" | "confirm";
      text: string;
      type: string;
      hint?: string;
      [key: string]: any;
    }) => {
      const isPassword = name == "password";
      const reveal = name == "password" || name == "confirm" ? revealed[name] : undefined;
      const describedBy = () =>
        [
          shownFault(name) ? `${name}-error` : hint ? `${name}-hint` : "",
          isPassword && strength() ? "password-strength" : "",
        ]
          .filter(Boolean)
          .join(" ");

      return div(
        {
          class: () => ["field", shownFault(name) && "invalid"],
          ...(isPassword && { "data-strength": () => String(strength()) }),
        },
        label({ for: name }, span({ class: "prompt", "aria-hidden": "true" }, ">"), text),
        div(
          { class: ["control", reveal && "revealable"] },
          input({
            id: name,
            name,
            type: () => (reveal?.val ? "text" : type),
            required: true,
            spellcheck: false,
            "aria-invalid": () => String(!!shownFault(name)),
            "aria-describedby": describedBy,
            oninput: (event: any) => {
              values[name].val = event.target.value;
            },
            onblur: (event: any) => {
              if (event.target.value != "") checked[name].val = true;
            },
            ...rest,
          }),
          div(
            { class: "adornments" },
            () =>
              isOk(name)
                ? img({
                    class: "valid",
                    src: image("icon-tick-20.svg"),
                    alt: "",
                    width: 20,
                    height: 20,
                  })
                : "",
            reveal
              ? button(
                {
                  type: "button",
                  class: "reveal",
                  "aria-label": `Show ${text.toLowerCase()}`,
                  "aria-controls": name,
                  "aria-pressed": () => String(reveal.val),
                  onclick: () => {
                    reveal.val = !reveal.val;
                  },
                },
                () =>
                  img({
                    src: image(reveal.val ? "icon-eye-off.svg" : "icon-eye.svg"),
                    alt: "",
                    width: 20,
                    height: 20,
                  }),
              )
              : undefined,
          ),
        ),
        isPassword
          ? div(
              { class: "meter", "aria-hidden": "true" },
              span(),
              span(),
              span(),
              span(),
            )
          : undefined,
        div(
          { class: "messages" },
          () =>
            shownFault(name)
              ? ErrorMessage(name)
              : hint
                ? p({ id: `${name}-hint` }, hint)
                : "",
          isPassword
            ? span({ id: "password-strength", class: "strength" }, () =>
                strength()
                  ? span(
                      span({ class: "visually-hidden" }, "Strength: "),
                      STRENGTH_LABELS[strength()],
                    )
                  : "",
              )
            : undefined,
        ),
      );
    };

    const Terms = () =>
      div(
        { class: () => ["terms", shownFault("terms") && "invalid"] },
        div(
          { class: "check" },
          input({
            id: "terms",
            name: "terms",
            type: "checkbox",
            required: true,
            "aria-invalid": () => String(!!shownFault("terms")),
            "aria-describedby": () => (shownFault("terms") ? "terms-error" : ""),
            onchange: (event: any) => {
              values.terms.val = event.target.checked;
              // The terms error only shows on submit
              checked.terms.val = false;
            },
          }),
          label(
            { for: "terms" },
            "I accept the ",
            a({ href: "#" }, "Terms"),
            " and ",
            a({ href: "#" }, "Privacy Policy"),
            ".",
          ),
        ),
        div({ class: "messages" }, () =>
          shownFault("terms") ? ErrorMessage("terms") : "",
        ),
      );

    const onsubmit = (event: SubmitEvent) => {
      event.preventDefault();
      if (status.val != "idle") return;
      const formEl = event.currentTarget as HTMLFormElement;
      FIELDS.forEach(({ name }) => (checked[name].val = true));
      const invalid = FIELDS.filter(({ name }) => faultOf(name));
      if (invalid.length) {
        (formEl.elements.namedItem(invalid[0].name) as HTMLElement).focus();
        announce(
          invalid.length == 1
            ? "1 field needs attention"
            : `${invalid.length} fields need attention`,
        );
        shake(panel);
        return;
      }
      revealed.password.val = false;
      revealed.confirm.val = false;
      status.val = "submitting";
      announce("Transmitting");
      setTimeout(() => {
        status.val = "success";
      }, SUBMIT_DELAY);
    };

    const SignUpForm = () =>
      form(
        { novalidate: true, onsubmit, "aria-labelledby": "form-title" },
        header(
          { class: "panel-header" },
          h2({ id: "form-title" }, "New operator"),
          p(
            span({ class: "long" }, "All fields required"),
            span({ class: "short" }, "All required"),
          ),
        ),
        // A disabled fieldset locks every field while submitting
        fieldset(
          { disabled: () => status.val != "idle" },
          TextField({
            name: "callsign",
            text: "Callsign",
            type: "text",
            placeholder: "e.g. Vortex_07",
            hint: "3–20 characters: letters, numbers, _ or -",
            autocomplete: "username",
            autocapitalize: "none",
          }),
          TextField({
            name: "email",
            text: "Email",
            type: "email",
            placeholder: "you@example.com",
            autocomplete: "email",
          }),
          TextField({
            name: "password",
            text: "Password",
            type: "password",
            hint: "At least 8 characters",
            autocomplete: "new-password",
          }),
          TextField({
            name: "confirm",
            text: "Confirm password",
            type: "password",
            autocomplete: "new-password",
          }),
          Terms(),
        ),
        button(
          {
            type: "submit",
            class: () => ["button", status.val == "submitting" && "busy"],
            "aria-disabled": () => String(status.val != "idle"),
          },
          () =>
            status.val == "submitting"
              ? span("Transmitting", span({ class: "cursor" }, "_"))
              : span("Initialize account"),
        ),
        p({ class: "login" }, "Already an operator? ", a({ href: "#" }, "Log in")),
      );

    const Success = () =>
      section(
        { class: "success", "aria-labelledby": "success-title" },
        img({ src: image("icon-hex-check.svg"), alt: "", width: 78, height: 72 }),
        h2(
          {
            id: "success-title",
            tabindex: "-1",
            bauMounted: ({ element }: { element: HTMLElement }) => element.focus(),
          },
          span({ class: "slashes", "aria-hidden": "true" }, "//"),
          " Handshake complete",
        ),
        p(
          "Operator ",
          strong(values.callsign.val.trim()),
          " provisioned. Your account is ready.",
        ),
        a({ class: "button", href: "#" }, "Continue to log in"),
      );

    const panel = div(
      { class: () => ["panel", status.val == "success" && "done"] },
      SignUpForm(),
      () => (status.val == "success" ? Success() : ""),
    );

    return main(
      { class: className },
      div(
        { class: "brand" },
        div(
          { class: "brand-bar" },
          img({ src: image("logo.svg"), alt: "NEONCORE", width: 169, height: 32 }),
          Ready(),
        ),
        h1(span({ class: "slashes", "aria-hidden": "true" }, "//"), "Join the nexus"),
        p({ class: "tagline" }, "Initialize your NEONCORE identity"),
        Readout(),
      ),
      panel,
      p({ role: "status", class: "visually-hidden" }, announcement),
    );
  }

  return { SignUp };
}
