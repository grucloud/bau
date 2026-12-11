import { type Context } from "@grucloud/bau-ui/context";
import createToast from "./toast";

// Validation is done by the browser (required, type="email") and the error
// messages are shown with CSS (:user-invalid). JavaScript only handles a
// valid submission: the browser does not submit an invalid form.
export default function (context: Context) {
  const { bau, css } = context;
  const {
    h1,
    form,
    span,
    p,
    label,
    input,
    div,
    button,
    textarea,
    fieldset,
    legend,
    strong,
  } = bau.tags;

  const toast = createToast(context, { duration: 5000 });

  const className = css`
    width: 100%;
    max-width: 736px;
    padding: 2.5rem;
    margin: 2rem 1rem;
    border-radius: 1rem;
    background-color: var(--white);
    & h1 {
      margin-bottom: 2rem;
      color: var(--grey-900);
      font-size: 2rem;
      font-weight: 700;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
      > * {
        flex: 1;
        min-width: 240px;
      }
    }
    .field-group {
      margin-bottom: 1.5rem;
      border: none;
      legend {
        margin-bottom: 1rem;
      }
      .row {
        margin-bottom: 0.5rem;
      }
    }
    & textarea {
      min-height: 6rem;
      resize: vertical;
    }

    /* Error messages: hidden until the browser finds the field invalid,
       once the user has edited it or tried to submit the form */
    .error {
      display: none;
      color: var(--danger);
      font-size: 0.875rem;
    }
    /* An empty field shows "required", a filled one the format error.
       :placeholder-shown is true while the field is empty (placeholder " ") */
    :user-invalid:placeholder-shown ~ .error.required,
    :user-invalid:not(:placeholder-shown) ~ .error.format,
    .field-group:has(:user-invalid) .error,
    .consent:has(:user-invalid) .error {
      display: block;
    }

    @media (max-width: 600px) {
      margin: 0;
      padding: 1.5rem;
    }
  `;

  // Only called for a valid form
  const onsubmit = (event: any) => {
    event.preventDefault();
    const formEl = event.currentTarget as HTMLFormElement;
    console.log("Message sent", Object.fromEntries(new FormData(formEl)));
    formEl.reset();
    toast.show();
  };

  const REQUIRED = "This field is required";

  // The browser tooltip shows the same message as the page.
  // setCustomValidity() keeps the field invalid until it is cleared: clear it
  // as soon as the user changes the value, the browser then checks it again.
  // For a radio group, every radio of the group is cleared.
  const customMessages = ({
    required = REQUIRED,
    format,
  }: {
    required?: string;
    format?: string;
  }) => ({
    oninvalid: (event: any) => {
      const { validity } = event.target;
      event.target.setCustomValidity(
        validity.typeMismatch && format ? format : required,
      );
    },
    oninput: (event: any) => {
      const { form, name, type } = event.target;
      const fields = type == "radio" ? form.elements[name] : [event.target];
      for (const field of fields) field.setCustomValidity("");
    },
  });

  const Required = () => span({ class: "error required" }, REQUIRED);

  const TextField = ({ name, text, type = "text", format }: any) =>
    label(
      span(text),
      input({
        type,
        name,
        required: true,
        placeholder: " ",
        ...customMessages({ format }),
      }),
      Required(),
      format && span({ class: "error format" }, format),
    );

  const QUERY_TYPE = "Please select a query type";
  const CONSENT = "To submit this form, please consent to being contacted";

  const ContactForm = () =>
    div(
      toast.Toast(
        strong("✓ Message Sent!"),
        p("Thanks for completing the form. We'll be in touch soon!"),
      ),
      form(
        { class: className, onsubmit },
        h1("Contact Us"),
        div(
          { class: "row" },
          TextField({ name: "firstName", text: "First Name" }),
          TextField({ name: "lastName", text: "Last Name" }),
        ),
        div(
          { class: "row" },
          TextField({
            name: "email",
            text: "Email Address",
            type: "email",
            format: "Please enter a valid email address",
          }),
        ),
        fieldset(
          { class: "field-group" },
          legend(span("Query Type")),
          div(
            { class: "row" },
            label(
              input({
                type: "radio",
                name: "queryType",
                value: "general",
                required: true,
                ...customMessages({ required: QUERY_TYPE }),
              }),
              "General Enquiry",
            ),
            label(
              input({
                type: "radio",
                name: "queryType",
                value: "support",
                ...customMessages({ required: QUERY_TYPE }),
              }),
              "Support Request",
            ),
          ),
          span({ class: "error" }, QUERY_TYPE),
        ),
        div(
          { class: "row" },
          label(
            span("Message"),
            textarea({
              name: "message",
              required: true,
              placeholder: " ",
              ...customMessages({}),
            }),
            Required(),
          ),
        ),
        div(
          { class: "row consent" },
          div(
            label(
              input({
                type: "checkbox",
                name: "consent",
                required: true,
                ...customMessages({ required: CONSENT }),
              }),
              span("I consent to being contacted by the team"),
            ),
            span({ class: "error" }, CONSENT),
          ),
        ),
        button({ type: "submit" }, "Submit"),
      ),
    );

  return { ContactForm };
}
