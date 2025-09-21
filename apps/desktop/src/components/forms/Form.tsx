import { type ReactNode } from 'react';
import { FormProvider, type SubmitHandler, type UseFormReturn } from 'react-hook-form';

export type FormProps<TFormValues> = {
  form: UseFormReturn<TFormValues>;
  onSubmit: SubmitHandler<TFormValues>;
  className?: string;
  children: ReactNode;
  id?: string;
};

function Form<TFormValues>({ form, onSubmit, className, children, id }: FormProps<TFormValues>): JSX.Element {
  return (
    <FormProvider {...form}>
      <form id={id} className={className} onSubmit={form.handleSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  );
}

export default Form;
