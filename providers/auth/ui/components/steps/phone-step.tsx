"use client";

import * as React from "react";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { CountrySelect } from "../country/country-select";
import { Button } from "@/components/ui/button";

type PhoneFormValues = {
  phone: string;
  countryId: string;
};

interface PhoneStepProps {
  onSubmit: (phone: string, code: string) => void;

  isLoading?: boolean;
  errorMessage?: string;

  translations: {
    title: string;
    subtitle: string;
    phonePlaceholder: string;
    submitButton: string;
  };

  countries: any[];
}

export function PhoneStep({
  onSubmit,
  isLoading,
  errorMessage,
  translations,
  countries,
}: PhoneStepProps) {
  const form = useForm<PhoneFormValues>({
    defaultValues: {
      phone: "",
      countryId: "",
    },
  });

  const handleSubmit = (values: PhoneFormValues) => {
    const country = countries.find(
      (c) => c.id.toString() === values.countryId
    );

    onSubmit(values.phone, country?.code || "");
  };

  return (
    <div className="flex flex-col p-[32px_24px] h-full justify-center">
      <div className="mb-[24px]">
        <h2 className="text-2xl font-bold">{translations.title}</h2>
        <p className="text-sm text-muted-foreground">
          {translations.subtitle}
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="space-y-[24px]"
        >
          <div className="flex gap-3" dir="ltr">
            <FormField
              control={form.control}
              name="countryId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <CountrySelect
                      value={field.value}
                      onValueChange={field.onChange}
                      countries={countries}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={translations.phonePlaceholder}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          {errorMessage && (
            <p className="text-sm text-destructive">
              {errorMessage}
            </p>
          )}

          <Button type="submit" disabled={isLoading}>
            {translations.submitButton}
          </Button>
        </form>
      </Form>
    </div>
  );
}