// A mock of the server: it answers after a delay, and refuses the message
// "fail"
export default async function deliverMessage(text, { delay = 1000 } = {}) {
  await new Promise((resolve) => setTimeout(resolve, delay));
  if (text.trim().toLowerCase() == "fail") throw Error("The message was not sent");
  return { text };
}
