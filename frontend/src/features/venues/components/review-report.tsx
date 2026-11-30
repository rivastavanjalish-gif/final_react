import { useState } from "react";
import { requestData } from "@/shared/api/request-data";
import {
  Dialog,
  ActionForm,
  Field,
  inputClass,
} from "@/shared/components/common/operation-elements";
export function PublicReviewReport({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  return open ? (
    <Dialog title="Report review" onClose={() => setOpen(false)}>
      <ActionForm
        label="Send report"
        submit={async (form) => {
          await requestData(`/api/reviews/${id}/report`, "POST", {
            reason: form.get("reason"),
          });
          setOpen(false);
        }}
      >
        <Field label="Reason">
          <input
            name="reason"
            className={inputClass}
            required
            minLength={5}
            maxLength={300}
          />
        </Field>
      </ActionForm>
    </Dialog>
  ) : (
    <button
      onClick={() => setOpen(true)}
      className="text-xs text-muted underline"
    >
      Report
    </button>
  );
}
