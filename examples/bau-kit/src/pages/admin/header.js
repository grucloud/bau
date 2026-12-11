export const header = ({ tr, bau }) => {
  const { header, h1 } = bau.tags;
  const Header = () => header(h1(tr("Admin")));

  return { Header };
};
