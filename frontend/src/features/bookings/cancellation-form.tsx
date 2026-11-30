import { useState } from "react";
import { requestData } from "@/shared/api/request-data";
import {
  ActionForm,
  Field,
  formatMoney,
  inputClass,
} from "@/shared/components/common/operation-elements";
export function CancellationForm({
  base,
  onChange,
}: {
  base: string;
  onChange: () => void;
}) {
  const [quote, setQuote] = useState<{
    refundAmount: number;
    nonRefundableAmount: number;
  }>();
  return quote ? (
    <ActionForm
      label="Confirm cancellation"
      submit={async (form) => {
        await requestData(base + "/cancel", "POST", {
          expectedRefundAmount: quote.refundAmount,
          reason: form.get("reason"),
          confirmed: true,
          ...(form.get("cause") ? { cause: form.get("cause") } : {}),
        });
        onChange();
      }}
    >
      <p className="text-sm">
        Refund <b>{formatMoney(quote.refundAmount)}</b> · Non-refundable{" "}
        <b>{formatMoney(quote.nonRefundableAmount)}</b>
      </p>
      {base.startsWith("/api/owner/") && (
        <Field label="Cause">
          <select name="cause" className={inputClass}>
            <option value="">Operator cancellation</option>
            <option value="WEATHER">Weather</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="EMERGENCY">Emergency</option>
          </select>
        </Field>
      )}
      <Field label="Cancellation reason">
        <textarea
          name="reason"
          className={inputClass}
          required
          minLength={5}
          maxLength={300}
        />
      </Field>
    </ActionForm>
  ) : (
    <ActionForm
      label="Review cancellation quote"
      submit={async () => {
        setQuote(await requestData(base + "/cancellation-quote", "POST", {}));
      }}
    />
  );
}
