import { type Context } from "@grucloud/bau-ui/context";

export const RATES_URL = "https://api.exchangerate-api.com/v4/latest";

export const currencies = ["USD", "EUR", "GBP", "BRL", "COP"];

export default function (context: Context) {
  const { bau } = context;
  const { h1, p, body, img, div, select, option, input, button } = bau.tags;

  const currencyOne = bau.state("USD");
  const currencyTwo = bau.state("EUR");
  const amountOne = bau.state("1");
  // Rates relative to currencyOne, e.g. { USD: 1, EUR: 0.92, ... }
  const rates = bau.state<Record<string, number> | undefined>(undefined);
  const error = bau.state("");

  const rate = bau.derive(() => rates.val?.[currencyTwo.val]);

  const amountTwo = bau.derive(() => {
    const amount = Number(amountOne.val);
    return rate.val == undefined || amountOne.val === "" || isNaN(amount)
      ? ""
      : (amount * rate.val).toFixed(2);
  });

  const rateText = bau.derive(() =>
    error.val
      ? error.val
      : rate.val == undefined
      ? "Loading rates..."
      : `1 ${currencyOne.val} = ${rate.val.toFixed(4)} ${currencyTwo.val}`
  );

  // Only the response of the latest request is used
  let requestId = 0;
  const fetchRates = async () => {
    const id = ++requestId;
    rates.val = undefined;
    error.val = "";
    try {
      const response = await fetch(`${RATES_URL}/${currencyOne.val}`);
      if (!response.ok) {
        throw Error(`status ${response.status}`);
      }
      const data = await response.json();
      if (id == requestId) {
        rates.val = data.rates;
      }
    } catch (exception: any) {
      if (id == requestId) {
        error.val = `Cannot load the exchange rates: ${exception.message}`;
      }
    }
  };

  const swap = () => {
    const tmp = currencyOne.val;
    currencyOne.val = currencyTwo.val;
    currencyTwo.val = tmp;
    fetchRates();
  };

  const SelectCurrency = ({ id, state, onchange }: any) =>
    select(
      { id, onchange },
      currencies.map((currency) =>
        option(
          { value: currency, selected: () => state.val == currency },
          currency
        )
      )
    );

  function ExchangeRate() {
    fetchRates();
    return body(
      img({ src: "img/money.png", class: "money-img", alt: "money" }),
      h1("Exchange Rate Calculator"),
      p("Choose the currency and the amounts to get the exchange rate"),
      div(
        { class: "container" },
        div(
          { class: "currency" },
          SelectCurrency({
            id: "currency-one",
            state: currencyOne,
            onchange: (event: any) => {
              currencyOne.val = event.target.value;
              // Rates are relative to the first currency
              fetchRates();
            },
          }),
          input({
            type: "number",
            id: "amount-one",
            placeholder: "0",
            value: amountOne,
            oninput: (event: any) => (amountOne.val = event.target.value),
          })
        ),
        div(
          { class: "swap-rate-container" },
          button({ class: "btn", id: "swap", onclick: swap }, "Swap"),
          div({ class: "rate", id: "rate" }, rateText)
        ),
        div(
          { class: "currency" },
          SelectCurrency({
            id: "currency-two",
            state: currencyTwo,
            onchange: (event: any) => (currencyTwo.val = event.target.value),
          }),
          input({
            type: "number",
            id: "amount-two",
            placeholder: "0",
            readOnly: true,
            value: amountTwo,
          })
        )
      )
    );
  }

  return { ExchangeRate };
}
