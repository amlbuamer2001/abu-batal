"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

/* ================= Schema ================= */

const createRegisterSchema = (validation: {
  nameTooShort: string;
  countryRequired: string;
  cityRequired: string;
  addressTooShort: string;
}) =>
  z.object({
    name: z.string().min(2, { message: validation.nameTooShort }),
    countryId: z.string().min(1, { message: validation.countryRequired }),
    cityId: z.string().min(1, { message: validation.cityRequired }),
    address: z.string().min(5, { message: validation.addressTooShort }),
  });

type RegisterFormValues = z.infer<ReturnType<typeof createRegisterSchema>>;

export interface RegisterFormData {
  name: string;
  countryId: number;
  cityId: number;
  address: string;
}

interface RegisterStepProps {
  phone: string;
  phoneCode: string;
  onSubmit: (data: RegisterFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  translations: any;
  countries: any[];
  cities: any[];
  locale?: string;
}

export function RegisterStep({
  phone,
  phoneCode,
  onSubmit,
  onCancel,
  isLoading = false,
  translations,
  countries,
  cities,
  locale = "ar",
}: RegisterStepProps) {
  const registerSchema = React.useMemo(
    () => createRegisterSchema(translations.validation),
    [translations.validation],
  );

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      name: "",
      countryId: "",
      cityId: "",
      address: "",
    },
  });

  const [isTermsChecked, setIsTermsChecked] = React.useState(false);

  const [nameValue, countryId, cityId, addressValue] = form.watch([
    "name",
    "countryId",
    "cityId",
    "address",
  ]);

  const filteredCities = React.useMemo(() => {
    if (!countryId) return [];
    const parsedCountryId = parseInt(countryId, 10);
    if (Number.isNaN(parsedCountryId)) return [];
    return (cities || []).filter((city) => city.country_id === parsedCountryId);
  }, [cities, countryId]);

  const isFormComplete =
    nameValue.trim().length >= 2 &&
    countryId.length > 0 &&
    cityId.length > 0 &&
    addressValue.trim().length >= 5;

  const isSubmitDisabled =
    isLoading ||
    !isTermsChecked ||
    !isFormComplete ||
    form.formState.isSubmitting;

  const onFormSubmit = (values: RegisterFormValues) => {
    onSubmit({
      name: values.name.trim(),
      countryId: parseInt(values.countryId, 10),
      cityId: parseInt(values.cityId, 10),
      address: values.address.trim(),
    });
  };

  const formattedPhone = `${phoneCode}${phone}`;

  return (
    <div className="flex flex-col h-full p-[24px]">
      <h2 className="text-xl font-bold text-[#430801] mb-[24px] text-start">
        {translations.title}
      </h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onFormSubmit)}
          className="flex flex-col flex-1"
        >
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto space-y-[24px]">
            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal mb-1 block">
                    {translations.nameLabel}*
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={translations.namePlaceholder}
                      disabled={isLoading}
                      dir="rtl"
                      className="h-[50px] border-border rounded-xl bg-[#F8F8F8]"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Mobile */}
            <div>
              <label className="text-sm font-normal mb-1 block">
                {translations.mobileNumberLabel}*
              </label>
              <Input
                value={formattedPhone}
                readOnly
                disabled
                dir="ltr"
                className="h-[50px] border-border rounded-xl bg-[#F8F8F8] cursor-not-allowed"
              />
            </div>

            {/* Country */}
            <FormField
              control={form.control}
              name="countryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal block text-start mb-1">
                    {translations.countryLabel}*
                  </FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(val: string) => {
                        form.setValue("countryId", val, {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        });

                        form.setValue("cityId", "", { shouldValidate: true });
                      }}
                      defaultValue={field.value}
                      value={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger
                          className="h-[50px]! rounded-xl border-border text-start bg-[#F8F8F8] shadow-none data-[state=open]:border-primary"
                          dir="rtl"
                        >
                          <SelectValue
                            placeholder={translations.countryPlaceholder}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent dir="rtl" position="popper">
                        {countries?.map((country) => (
                          <SelectItem
                            key={country.id}
                            value={country.id.toString()}
                          >
                            {country.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <div className="text-start">
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            {/* City */}
            <FormField
              control={form.control}
              name="cityId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal block text-start mb-1">
                    {translations.cityLabel}*
                  </FormLabel>
                  <Select
                    onValueChange={(val) => {
                      form.setValue("cityId", val, {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      });
                    }}
                    defaultValue={field.value}
                    value={field.value}
                    disabled={isLoading || !countryId}
                  >
                    <FormControl>
                      <SelectTrigger
                        className="h-[50px]! rounded-xl border-border text-start bg-[#F8F8F8] shadow-none data-[state=open]:border-primary"
                        dir="rtl"
                      >
                        <SelectValue
                          placeholder={translations.cityPlaceholder}
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent dir="rtl" position="popper">
                      {filteredCities.length > 0 ? (
                        filteredCities.map((city) => (
                          <SelectItem key={city.id} value={city.id.toString()}>
                            {city.title}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-center text-sm text-muted-foreground">
                          {translations.noCitiesFound}
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                  <div className="text-start">
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal mb-1 block">
                    {translations.addressLabel}*
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder={translations.addressPlaceholder}
                      disabled={isLoading}
                      dir="rtl"
                      className="h-[50px] border-border rounded-xl bg-[#F8F8F8]"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Terms */}
            <div className="flex items-start gap-2">
              <Checkbox
                checked={isTermsChecked}
                onCheckedChange={(val) => setIsTermsChecked(!!val)}
                className="size-5"
              />
              <span className="text-base">
                {translations.termsAgreement}{" "}
                <a
                  href="/policies"
                  target="_blank"
                  className="underline font-bold text-[#430801]"
                >
                  {translations.termsLink}
                </a>
              </span>
            </div>
          </div>

          {/* Fixed Bottom Buttons */}
          <div className="flex gap-4 pt-4 mt-4">
            <Button
              type="submit"
              disabled={isSubmitDisabled}
              className={cn(
                "flex-1 h-[58px] text-[20px] rounded-3xl font-semibold bg-[#430801] text-white",
                isSubmitDisabled && "opacity-50 cursor-not-allowed",
              )}
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                translations.saveButton
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 h-[58px] text-[20px] rounded-3xl border-[#430801] text-[#430801] font-semibold"
            >
              {translations.cancelButton}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
