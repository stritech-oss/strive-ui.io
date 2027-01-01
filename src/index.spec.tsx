import { CaretDownIcon, Icon, Select } from "./index";
import type { IconName, IconProps, SelectOption, SelectProps } from "./index";
import { Icon as IconComponent } from "./components/Icon";
import { Select as SelectComponent } from "./components/Select";
import { CaretDownIcon as CaretDownGlyph } from "./components/icons";

describe("package exports", () => {
  it("exposes Select and its option and props types", () => {
    const option: SelectOption = { label: "One", value: "1" };
    const props: SelectProps = { options: [option] };

    expect(<Select {...props} />).toHaveProperty("type", SelectComponent);
  });

  it("exposes Icon and its types alongside individual glyphs", () => {
    const name: IconName = "caretdown";
    const props: IconProps = { name };

    expect(<Icon {...props} />).toHaveProperty("type", IconComponent);
    expect(CaretDownIcon).toBe(CaretDownGlyph);
  });
});
