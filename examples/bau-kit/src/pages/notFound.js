export default function (context) {
  const { bau, tr } = context;
  const { div } = bau.tags;
  const NotFound = () => div(tr("NotFound"));

  return { NotFound };
}
