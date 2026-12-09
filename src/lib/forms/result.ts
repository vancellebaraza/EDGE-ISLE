/** What a form Server Action returns to the browser. */
export type FormResult<Field extends string = string> =
  | { status: "success" }
  | {
      status: "error";
      /** Friendly, shown above the button. */
      message: string;
      /** Per-field messages when server validation fails. */
      fieldErrors?: Partial<Record<Field, string>>;
    };
