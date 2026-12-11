import { type Context } from "@grucloud/bau-ui/context";
import BN from "bignumber.js";

import data from "./data.json";

const locale = "en-US";
const currency = "USD";

const formatCurrency = (number: number) =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(number);

const lineTotal = ({ price, quantity }: { price: number; quantity: number }) =>
  formatCurrency(BN(price).times(quantity).toNumber());

// Breakpoints of the design: mobile 375px, tablet 768px, desktop 1440px
const MOBILE = "(max-width: 599px)";
const TABLET = "(max-width: 1023px)";

export default function (context: Context) {
  const { bau, css } = context;
  const {
    h1,
    h2,
    div,
    p,
    ul,
    li,
    article,
    section,
    span,
    picture,
    button,
    img,
    source,
    strong,
    dialog,
    form,
  } = bau.tags;

  type CartItem = {
    name: string;
    price: number;
    quantity: number;
    thumbnail: string;
  };

  const cartState = bau.state<CartItem[]>([]);

  const totalPriceState = bau.derive(() =>
    formatCurrency(
      cartState.val
        .reduce(
          (acc, { price, quantity }) => acc.plus(BN(price).times(BN(quantity))),
          BN(0)
        )
        .toNumber()
    )
  );

  const totalQuantityState = bau.derive(() =>
    cartState.val.reduce((acc, { quantity }) => acc + quantity, 0)
  );

  const addToCart = (item: any) => () => {
    const currentItem = cartState.val.find(({ name }) => name == item.name);
    if (currentItem) {
      currentItem.quantity++;
    } else {
      cartState.val.push({
        name: item.name,
        price: item.price,
        quantity: 1,
        thumbnail: item.image.thumbnail,
      });
    }
  };

  const removeFromCart = (item: any) => () => {
    const currentItemIndex = cartState.val.findIndex(
      ({ name }) => name == item.name
    );
    if (currentItemIndex >= 0) {
      cartState.val.splice(currentItemIndex, 1);
    }
  };

  const decrementQuantity = (item: any) => () => {
    const currentItemIndex = cartState.val.findIndex(
      ({ name }) => name == item.name
    );
    if (currentItemIndex >= 0) {
      const currentItem = cartState.val[currentItemIndex];
      if (currentItem.quantity <= 1) {
        cartState.val.splice(currentItemIndex, 1);
      } else {
        currentItem.quantity--;
      }
    }
  };

  const confirmDialog = () =>
    document.getElementById("confirm-dialog") as HTMLDialogElement;

  const confirmOrder = () => confirmDialog().showModal();

  const newOrder = (event: Event) => {
    // The button submits the dialog's form: don't let it reload the page
    event.preventDefault();
    cartState.val = [];
    confirmDialog().close();
  };

  const className = css`
    display: grid;
    grid-template-columns: 1fr 384px;
    align-items: start;
    gap: 2rem;
    width: 100%;
    max-width: 1216px;
    margin: 0 auto;
    padding: 5.5rem 1.5rem;
    color: var(--rose-900);

    button {
      font: inherit;
      cursor: pointer;
    }

    .primary {
      width: 100%;
      padding: 1rem;
      border: none;
      border-radius: 999px;
      background-color: var(--red);
      color: white;
      font-size: 1rem;
      font-weight: 600;
      transition: background-color 0.2s;
      &:hover,
      &:focus-visible {
        background-color: hsl(14, 86%, 30%);
      }
    }

    @media ${TABLET} {
      grid-template-columns: 1fr;
      padding: 2.5rem 2.5rem;
    }
    @media ${MOBILE} {
      padding: 1.5rem;
    }
  `;

  const ItemAction = ({ item, hasQuantity, cartByItem }: any) => {
    const quantity = bau.derive(() => cartByItem?.val?.quantity);

    return div(
      {
        class: css`
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translate(-50%, 50%);
          width: 160px;
          height: 44px;

          .add-to-cart,
          .quantity-selector {
            width: 100%;
            height: 100%;
            border-radius: 999px;
          }
          .add-to-cart {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border: 1px solid var(--rose-400);
            background-color: white;
            color: var(--rose-900);
            font-size: 0.875rem;
            font-weight: 600;
            transition: color 0.2s, border-color 0.2s;
            &:hover,
            &:focus-visible {
              color: var(--red);
              border-color: var(--red);
            }
          }
          .quantity-selector {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-inline: 0.75rem;
            background-color: var(--red);
            color: white;
            font-size: 0.875rem;
            font-weight: 600;
            > button {
              display: grid;
              place-items: center;
              width: 20px;
              height: 20px;
              padding: 0;
              border: 1px solid white;
              border-radius: 50%;
              background: none;
              transition: background-color 0.2s;
              & img {
                width: 10px;
                height: 10px;
              }
              &:hover,
              &:focus-visible {
                background-color: white;
                & img {
                  /* Icons turn red on a white background */
                  filter: brightness(0) saturate(100%) invert(26%) sepia(90%)
                    saturate(2190%) hue-rotate(5deg) brightness(93%)
                    contrast(96%);
                }
              }
            }
          }
        `,
      },
      () =>
        hasQuantity.val
          ? div(
              { class: "quantity-selector" },
              button(
                {
                  type: "button",
                  onclick: decrementQuantity(item),
                  "aria-label": "decrement quantity",
                },
                img({
                  src: "./assets/images/icon-decrement-quantity.svg",
                  alt: "",
                })
              ),
              div({ class: "quantity" }, quantity),
              button(
                {
                  type: "button",
                  onclick: addToCart(item),
                  "aria-label": "increment quantity",
                },
                img({
                  src: "./assets/images/icon-increment-quantity.svg",
                  alt: "",
                })
              )
            )
          : button(
              {
                type: "button",
                class: "add-to-cart",
                onclick: addToCart(item),
                "aria-label": "add to cart",
              },
              img({ src: "./assets/images/icon-add-to-cart.svg", alt: "" }),
              "Add to Cart"
            )
    );
  };

  const Item = (item: any) => {
    const { name, category, price, image } = item;
    const cartByItem = bau.derive(() =>
      cartState.val.find(({ name }) => name == item.name)
    );
    const hasQuantity = bau.derive(() => !!cartByItem.val);

    return div(
      { class: "item" },
      div(
        { class: "item-picture" },
        picture(
          source({ srcset: image.mobile, media: MOBILE }),
          source({ srcset: image.tablet, media: TABLET }),
          img({
            class: () => ["item-img", hasQuantity.val && "active"],
            src: image.desktop,
            alt: name,
          })
        ),
        ItemAction({ item, hasQuantity, cartByItem })
      ),
      div({ class: "category" }, category),
      h2({ class: "name" }, name),
      div({ class: "price" }, formatCurrency(price))
    );
  };

  const ProductList = () =>
    section(
      {
        class: css`
          & h1 {
            margin-bottom: 2rem;
            font-size: 2.5rem;
            font-weight: 700;
          }
          .item-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem 1.5rem;
          }
          .item-picture {
            position: relative;
            margin-bottom: 2.4rem;
          }
          .item-img {
            display: block;
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border: 2px solid transparent;
            border-radius: 0.5rem;
            &.active {
              border-color: var(--red);
            }
          }
          .category {
            color: var(--rose-500);
            font-size: 0.875rem;
          }
          .name {
            margin-block: 0.25rem;
            font-size: 1rem;
            font-weight: 600;
          }
          .price {
            color: var(--red);
            font-size: 1rem;
            font-weight: 600;
          }
          @media ${MOBILE} {
            .item-container {
              grid-template-columns: 1fr;
              gap: 1.5rem;
            }
            .item-img {
              aspect-ratio: 327 / 212;
            }
          }
        `,
      },
      h1("Desserts"),
      div({ class: "item-container" }, data.map(Item))
    );

  const Cart = () =>
    section(
      {
        class: css`
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 1.5rem;
          border-radius: 0.75rem;
          background-color: white;
          & h1 {
            color: var(--red);
            font-size: 1.5rem;
            font-weight: 700;
          }
          .cart-empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            padding-block: 1rem;
            & p {
              color: var(--rose-500);
              font-size: 0.875rem;
              font-weight: 600;
              text-align: center;
            }
          }
          .cart-inner {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          ul {
            padding: 0;
            list-style: none;
            > li {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              padding-block: 1rem;
              border-bottom: 1px solid var(--rose-100);
              &:first-child {
                padding-top: 0;
              }
            }
            .name {
              margin-bottom: 0.5rem;
              font-size: 0.875rem;
              font-weight: 600;
            }
            .details {
              display: flex;
              gap: 0.5rem;
              font-size: 0.875rem;
            }
            .quantity {
              color: var(--red);
              font-weight: 600;
              margin-right: 0.5rem;
            }
            .price {
              color: var(--rose-500);
            }
            .price-total {
              color: var(--rose-500);
              font-weight: 600;
            }
            .remove {
              display: grid;
              place-items: center;
              flex-shrink: 0;
              width: 20px;
              height: 20px;
              padding: 0;
              border: 1px solid var(--rose-400);
              border-radius: 50%;
              background: none;
              transition: border-color 0.2s;
              & img {
                width: 10px;
                height: 10px;
              }
              &:hover,
              &:focus-visible {
                border-color: var(--rose-900);
                & img {
                  filter: brightness(0);
                }
              }
            }
          }
          .order-total-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.875rem;
            .order-value {
              font-size: 1.5rem;
              font-weight: 700;
            }
          }
          .carbon-neutral {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 1rem;
            border-radius: 0.5rem;
            background-color: var(--rose-50);
            font-size: 0.875rem;
          }
        `,
      },
      h1("Your Cart (", totalQuantityState, ")"),
      () =>
        cartState.val.length == 0 &&
        div(
          { class: "cart-empty" },
          img({
            src: "./assets/images/illustration-empty-cart.svg",
            alt: "",
          }),
          p("Your added items will appear here")
        ),
      div(
        {
          class: () => (cartState.val.length == 0 ? "hide" : "cart-inner"),
        },
        bau.loop(cartState, ul(), (item) =>
          li(
            div(
              div({ class: "name" }, item.name),
              div(
                { class: "details" },
                span({ class: "quantity" }, item.quantity, "x"),
                span({ class: "price" }, "@ ", formatCurrency(item.price)),
                span({ class: "price-total" }, lineTotal(item))
              )
            ),
            button(
              {
                type: "button",
                class: "remove",
                "aria-label": `Remove ${item.name}`,
                onclick: removeFromCart(item),
              },
              img({ src: "./assets/images/icon-remove-item.svg", alt: "" })
            )
          )
        ),
        div(
          { class: "order-total-container" },
          span({ class: "order-total-key" }, "Order Total"),
          span({ class: "order-value" }, totalPriceState)
        ),
        p(
          { class: "carbon-neutral" },
          img({ src: "./assets/images/icon-carbon-neutral.svg", alt: "" }),
          span("This is a ", strong("carbon-neutral"), " delivery")
        ),
        button(
          { type: "button", class: "primary", onclick: confirmOrder },
          "Confirm Order"
        )
      )
    );

  const DialogConfirm = () =>
    dialog(
      {
        id: "confirm-dialog",
        "aria-labelledby": "confirm-dialog-title",
        class: css`
          /* Centered: the global "* { margin: 0 }" removes the default */
          margin: auto;
          width: min(592px, calc(100% - 2rem));
          padding: 2.5rem;
          border: none;
          border-radius: 0.75rem;
          color: var(--rose-900);
          &::backdrop {
            background-color: hsl(0 0% 0% / 0.5);
          }
          & h1 {
            margin-top: 1.5rem;
            font-size: 2.5rem;
            font-weight: 700;
            line-height: 1.2;
          }
          & > form > p {
            margin-block: 0.5rem 2rem;
            color: var(--rose-500);
          }
          .order {
            margin-bottom: 2rem;
            padding: 1.5rem;
            border-radius: 0.5rem;
            background-color: var(--rose-50);
          }
          ul {
            padding: 0;
            list-style: none;
            > li {
              display: flex;
              align-items: center;
              gap: 1rem;
              padding-block: 1rem;
              border-bottom: 1px solid var(--rose-100);
              &:first-child {
                padding-top: 0;
              }
              > img {
                width: 48px;
                height: 48px;
                border-radius: 0.25rem;
              }
            }
            .content {
              flex-grow: 1;
              min-width: 0;
            }
            .name {
              margin-bottom: 0.5rem;
              overflow: hidden;
              font-size: 0.875rem;
              font-weight: 600;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .details {
              display: flex;
              gap: 1rem;
              font-size: 0.875rem;
            }
            .quantity {
              color: var(--red);
              font-weight: 600;
            }
            .price {
              color: var(--rose-500);
            }
            .price-total {
              font-weight: 600;
            }
          }
          .order-total-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1.5rem;
            font-size: 0.875rem;
            .order-value {
              font-size: 1.5rem;
              font-weight: 700;
            }
          }
          /* A sheet from the bottom of the screen on mobile */
          @media ${MOBILE} {
            width: 100%;
            max-width: 100%;
            max-height: 90vh;
            margin: auto 0 0;
            padding: 1.5rem;
            border-radius: 0.75rem 0.75rem 0 0;
          }
        `,
      },
      form(
        img({
          src: "./assets/images/icon-order-confirmed.svg",
          alt: "",
          width: 48,
          height: 48,
        }),
        h1({ id: "confirm-dialog-title" }, "Order Confirmed"),
        p("We hope you enjoy your food!"),
        div(
          { class: "order" },
          bau.loop(cartState, ul(), (item) =>
            li(
              img({ src: item.thumbnail, alt: "" }),
              div(
                { class: "content" },
                div({ class: "name" }, item.name),
                div(
                  { class: "details" },
                  span({ class: "quantity" }, item.quantity, "x"),
                  span({ class: "price" }, "@ ", formatCurrency(item.price))
                )
              ),
              div({ class: "price-total" }, lineTotal(item))
            )
          ),
          div(
            { class: "order-total-container" },
            span({ class: "order-total-key" }, "Order Total"),
            span({ class: "order-value" }, totalPriceState)
          )
        ),
        button(
          { type: "submit", class: "primary", onclick: newOrder },
          "Start New Order"
        )
      )
    );

  const ProductListCart = () =>
    article({ class: className }, ProductList(), Cart(), DialogConfirm());

  return { ProductListCart };
}
