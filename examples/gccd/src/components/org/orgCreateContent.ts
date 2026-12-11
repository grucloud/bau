import { type Context } from "@grucloud/bau-ui/context";
import input from "@grucloud/bau-ui/input";

export default function (context: Context) {
  const { bau } = context;
  const { section, label } = bau.tags;
  const { Input } = input(context);

  function OrgCreateContent({}) {
    return section(
      label(
        "Organisation",
        Input({
          autofocus: true,
          placeholder: "Organisation",
          name: "org_id",
          minLength: 1,
          maxLength: 24,
          required: true,
        })
      ),
      label(
        "Description",
        Input({
          placeholder: "Organisation Description",
          name: "org_description",
          maxLength: 128,
        })
      )
    );
  }

  return { OrgCreateContent };
}
