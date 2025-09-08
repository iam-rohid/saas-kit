import { SketchPicker } from "react-color";

export function ColorPicker({
  onChange,
  value,
  onChangeComplete,
}: {
  value?: string;
  onChange?: (color: string) => void;
  onChangeComplete?: (color: string) => void;
}) {
  return (
    <SketchPicker
      color={value}
      onChange={(e) => {
        onChange?.(e.hex);
      }}
      onChangeComplete={(e) => onChangeComplete?.(e.hex)}
      disableAlpha
      className="!bg-background !text-foreground"
      width="100%"
    />
  );
}
