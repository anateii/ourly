import { forwardRef, useState } from "react";
import type { Goal, GoalCategory, Person } from "../types";
import { categoryIcons } from "../helpers/goals";
import { usePeople } from "../helpers/people";
import PhotoField from "./PhotoField";

const categories = Object.keys(categoryIcons) as GoalCategory[];

type NewGoal = Omit<Goal, "id">;
// The fields the dialog edits on an existing goal. Steps aren't part of
// them: they're tasks, added and ticked on the Tasks page.
export type GoalEdits = Pick<
  Goal,
  "title" | "category" | "owner" | "traveller" | "targetDate" | "image"
>;

// Creates a goal, or edits `goal` when one is passed.
const NewGoalDialog = forwardRef<
  HTMLDialogElement,
  {
    goal?: Goal | null;
    onCreate: (g: NewGoal) => void;
    onEdit: (id: string, edits: GoalEdits) => void;
  }
>(function NewGoalDialog(
  { goal, onCreate, onEdit },
  ref,
) {
  const { choices, name, partner } = usePeople();
  const [error, setError] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  // Bumped on every close: the form remounts, dropping unsaved typing and photos.
  const [session, setSession] = useState(0);
  const formKey = `${goal?.id ?? "new"}-${session}`;
  // The category picked in this form; a new form starts from the goal's (or Visit).
  const [picked, setPicked] = useState<{ form: string; category: GoalCategory } | null>(null);
  const category =
    picked?.form === formKey ? picked.category : (goal?.category ?? "Visit");
  const isVisit = category === "Visit";

  const close = () => (ref as React.RefObject<HTMLDialogElement | null>).current?.close();

  const submit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    if (!title) {
      setError("Give your goal a name, e.g. “Weekend in Lisbon”.");
      e.currentTarget.querySelector<HTMLInputElement>("#goal-title")?.focus();
      return;
    }
    const targetDate = String(data.get("targetDate") ?? "");
    const image = String(data.get("image") ?? "");
    const fields: GoalEdits = {
      title,
      category,
      owner: data.get("owner") as Person,
      // Only a Visit has a traveller; with no partner yet there's no one to travel.
      traveller: isVisit ? ((data.get("traveller") as Person | null) ?? "Both") : undefined,
      targetDate: targetDate || undefined,
      image: image || undefined,
    };
    if (goal) onEdit(goal.id, fields);
    else onCreate({ ...fields, stepsDone: 0, stepsTotal: 0 });
    close();
  };

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="new-goal-title"
      // No click-outside-to-close: a stray click shouldn't lose what was typed.
      // It closes on Save, Cancel, or Esc.
      onClose={() => {
        // However it closed (Cancel, Esc, backdrop), start fresh next time.
        setError("");
        setPhotoBusy(false);
        setSession((s) => s + 1);
      }}
    >
      {/* key: a new goal, another goal or a new session remounts the fields with fresh defaults */}
      <form key={formKey} onSubmit={submit} noValidate>
        <div className="dialog-head">
          <h2 id="new-goal-title">{goal ? "Edit goal" : "New goal"}</h2>
        </div>

        <PhotoField initial={goal?.image} onBusyChange={setPhotoBusy} />

        <div className="field">
          <label htmlFor="goal-title">Goal name</label>
          <input
            id="goal-title"
            name="title"
            type="text"
            maxLength={80}
            autoComplete="off"
            defaultValue={goal?.title}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "goal-title-error" : undefined}
          />
          {error && (
            <p id="goal-title-error" className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="goal-category">Category</label>
            <select
              id="goal-category"
              name="category"
              value={category}
              // Instant, not smoothly(): a view transition draws the goal cards
              // behind this dialog above it until the transition ends.
              onChange={(e) =>
                setPicked({ form: formKey, category: e.target.value as GoalCategory })
              }
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="goal-owner">Who's leading</label>
            <select id="goal-owner" name="owner" defaultValue={goal?.owner ?? "Both"}>
              {choices.map((o) => (
                <option key={o} value={o}>
                  {name(o)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* One date input for every category, so a date typed before switching
            category is kept. A Visit is about the day you see each other. */}
        <div className="field-row">
          <div className="field">
            <label htmlFor="goal-date">{isVisit ? "When do you see each other?" : "Target date"}</label>
            <input
              id="goal-date"
              name="targetDate"
              type="date"
              defaultValue={goal?.targetDate}
            />
          </div>
          {isVisit && partner && (
            <div className="field">
              <label htmlFor="goal-traveller">Who travels?</label>
              <select id="goal-traveller" name="traveller" defaultValue={goal?.traveller ?? "Both"}>
                <option value="partner">
                  {name("partner")} to {name("owner")}
                </option>
                <option value="owner">
                  {name("owner")} to {name("partner")}
                </option>
                <option value="Both">We meet somewhere</option>
              </select>
            </div>
          )}
        </div>

        <div className="dialog-actions">
          <button type="button" className="btn-secondary" onClick={close}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={photoBusy}>
            {goal ? "Save changes" : "Create goal"}
          </button>
        </div>
      </form>
    </dialog>
  );
});

export default NewGoalDialog;
