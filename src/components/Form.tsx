import { useForm, FormProvider } from 'react-hook-form';
import type { SubmitHandler, UseFormProps, FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodTypeAny } from 'zod';
import type { ReactNode } from 'react';

interface FormProps<T extends FieldValues> {
  schema: ZodTypeAny;
  defaultValues?: UseFormProps<T>['defaultValues'];
  onSubmit: SubmitHandler<T>;
  children: ReactNode;
}

export function Form<T extends FieldValues>({ schema, defaultValues, onSubmit, children }: FormProps<T>) {
  const methods = useForm<T>({
    resolver: zodResolver(schema as any),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  );
}
