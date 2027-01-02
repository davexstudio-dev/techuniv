import { Checkbox } from "@/components/atoms/checkbox"

type CheckboxFieldProps = React.ComponentProps<typeof Checkbox> & { label: string }

/** Case à cocher et son libellé : toute la ligne est cliquable, 44 px sur mobile. */
export function CheckboxField({ label, ...props }: CheckboxFieldProps) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: la case Base UI est le contrôle imbriqué.
    <label className="flex cursor-pointer items-center gap-2 text-sm max-md:min-h-11 max-md:text-base">
      <Checkbox {...props} />
      {label}
    </label>
  )
}
