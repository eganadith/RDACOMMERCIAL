"use client";

import { submitContact, type ContactFormState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { useTranslations } from "next-intl";
import { useFormState, useFormStatus } from "react-dom";

const initialState: ContactFormState = {};

const businessTypeKeys = [
  "travelAgency",
  "tourOperator",
  "visaProvider",
  "investor",
  "other",
] as const;

function SubmitButton() {
  const { pending } = useFormStatus();
  const tCommon = useTranslations("common");
  return (
    <Button type="submit" variant="gold" disabled={pending} className="w-full">
      {pending ? tCommon("sending") : tCommon("submit")}
    </Button>
  );
}

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tCommon = useTranslations("common");
  const [state, formAction] = useFormState(submitContact, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
          {t("name")}
        </label>
        <Input id="name" name="name" required minLength={2} />
        {state.fieldErrors?.name && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.name[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-navy">
          {t("country")}
        </label>
        <Input id="country" name="country" required minLength={2} />
        {state.fieldErrors?.country && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.country[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="businessType" className="mb-1.5 block text-sm font-medium text-navy">
          {t("businessType")}
        </label>
        <Select id="businessType" name="businessType" required defaultValue="">
          <option value="" disabled>
            {t("selectBusinessType")}
          </option>
          {businessTypeKeys.map((key) => (
            <option key={key} value={key}>
              {t(`businessTypes.${key}`)}
            </option>
          ))}
        </Select>
        {state.fieldErrors?.businessType && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.businessType[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          {t("message")}
        </label>
        <Textarea id="message" name="message" required minLength={10} />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.message[0]}</p>
        )}
      </div>

      {state.success && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">{tCommon("success")}</p>
      )}
      {state.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error || tCommon("error")}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
