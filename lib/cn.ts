/** Joins class names, dropping falsy values. No specificity merging — our utility usage doesn't need it. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
