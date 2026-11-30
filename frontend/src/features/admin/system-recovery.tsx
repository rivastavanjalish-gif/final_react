"use client";
import { useRevalidator } from "react-router-dom";
import {
  ActionForm,
  Field,
  inputClass,
} from "@/shared/components/common/operation-elements";
import { requestData } from "@/shared/api/request-data";

export function SystemRecovery({
  id,
  action,
}: {
  id: string;
  action: "retry-job" | "retry-outbox" | "reconcile-order";
}) {
  const { revalidate } = useRevalidator();
  return (
    <details>
      <summary className="cursor-pointer font-semibold underline">
        Recovery options
      </summary>
      <ActionForm
        label="Confirm recovery"
        submit={async (form) => {
          await requestData("/api/admin/system/recover", "POST", {
            id,
            action,
            confirmed: form.get("confirmed") === "on",
            reason: form.get("reason"),
          });
          void revalidate();
        }}
      >
        <Field label="Audit reason">
          <input
            name="reason"
            minLength={5}
            maxLength={300}
            required
            className={inputClass}
          />
        </Field>
        <label className="flex gap-2 text-sm">
          <input type="checkbox" name="confirmed" required /> I confirm this
          recovery action
        </label>
      </ActionForm>
    </details>
  );
}
