export const header = ({ tr, bau }) => {
  const { header, h1 } = bau.tags;
  function Header() {
    return header(h1(tr("Landing Page")));
  }

  return { Header };
};
