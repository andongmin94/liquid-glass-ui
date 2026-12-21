"use client";

import { Form as Primitive } from "@base-ui/react/form";
import { mergeClassName } from "./component-utils";

type FormProps<Values extends Primitive.Values = Record<string, unknown>> = Primitive.Props<Values>;
function Form<Values extends Primitive.Values = Record<string, unknown>>({
  className,
  ...props
}: FormProps<Values>) {
  return (
    <Primitive<Values>
      data-lq=""
      data-slot="form"
      className={mergeClassName<Primitive.State>("grid min-w-0 gap-5", className)}
      {...props}
    />
  );
}
export { Form };
export type { FormProps };
