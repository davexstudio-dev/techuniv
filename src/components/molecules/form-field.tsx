import { Input } from "@/components/atoms/input"
import { Label } from "@/components/atoms/label"

type FormFieldProps = React.ComponentProps<typeof Input> & { id: string; label: string }

/** Champ avec étiquette, cible tactile de 44 px. */
export function FormField({ id, label, ...props }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} className="h-11 text-base md:text-base" {...props} />
    </div>
  )
}
