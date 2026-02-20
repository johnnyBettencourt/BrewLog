import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { bagRepo, brewRepo } from "../../dal";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { SecondaryButton } from "../../components/ui/Button";
import { datetimeLocalValue, localToIso } from "../../lib/time";
import { toNumberOrUndefined } from "../../lib/numbers";
import { validateBrew } from "../../lib/validation";
import type { Bag } from "../../types/domain";
import { BrewForm, type BrewFormState } from "./BrewForm";

const toFormState = (createdAt: string): BrewFormState => ({
  createdAt: datetimeLocalValue(createdAt),
  bagId: "",
  drinkType: "espresso",
  doseGrams: "",
  yieldGrams: "",
  timeSeconds: "",
  grindSetting: "",
  basket: "",
  tempC: "",
  pressureBar: "",
  overall: "",
  extractionNote: "unknown",
  notesText: "",
  tags: "",
});

export const BrewDetailPage = () => {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const [bags, setBags] = useState<Bag[]>([]);
  const [state, setState] = useState<BrewFormState | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [brew, allBags] = await Promise.all([brewRepo.getById(id), bagRepo.list(true)]);
      if (!brew) {
        navigate("/brews");
        return;
      }

      setBags(allBags);
      setState({
        ...toFormState(brew.createdAt),
        bagId: brew.bagId || "",
        drinkType: brew.drinkType || "espresso",
        doseGrams: brew.doseGrams?.toString() || "",
        yieldGrams: brew.yieldGrams?.toString() || "",
        timeSeconds: brew.timeSeconds?.toString() || "",
        grindSetting: brew.grindSetting || "",
        basket: brew.basket || "",
        tempC: brew.tempC?.toString() || "",
        pressureBar: brew.pressureBar?.toString() || "",
        overall: brew.tasting?.overall?.toString() || "",
        extractionNote: brew.tasting?.extractionNote || "unknown",
        notesText: brew.tasting?.notesText || "",
        tags: brew.tags?.join(", ") || "",
      });
    };

    void load();
  }, [id, navigate]);

  const save = async () => {
    if (!state) return;

    const payload = {
      doseGrams: toNumberOrUndefined(state.doseGrams),
      yieldGrams: toNumberOrUndefined(state.yieldGrams),
      tastingOverall: toNumberOrUndefined(state.overall),
    };
    const result = validateBrew(payload);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    await brewRepo.update(id, {
      bagId: state.bagId || undefined,
      drinkType: state.drinkType,
      doseGrams: payload.doseGrams,
      yieldGrams: payload.yieldGrams,
      timeSeconds: toNumberOrUndefined(state.timeSeconds),
      grindSetting: state.grindSetting || undefined,
      basket: state.basket || undefined,
      tempC: toNumberOrUndefined(state.tempC) ?? null,
      pressureBar: toNumberOrUndefined(state.pressureBar) ?? null,
      tasting: {
        overall: payload.tastingOverall,
        extractionNote: state.extractionNote,
        notesText: state.notesText || undefined,
      },
      tags: state.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      createdAt: localToIso(state.createdAt),
    });

    navigate("/brews");
  };

  const remove = async () => {
    await brewRepo.delete(id);
    navigate("/brews");
  };

  const content = useMemo(() => {
    if (!state) return <p className="text-sm text-slate-500">Loading...</p>;

    return (
      <>
        <BrewForm title="Edit Brew" bags={bags} value={state} onChange={setState} onSubmit={save} errors={errors} submitLabel="Save changes" />
        <SecondaryButton className="w-full border-red-300 text-red-700" onClick={() => setShowConfirm(true)}>
          Delete brew
        </SecondaryButton>
      </>
    );
  }, [state, bags, errors]);

  return (
    <section className="space-y-4">
      {content}
      {showConfirm ? (
        <ConfirmDialog message="Delete this brew permanently?" onCancel={() => setShowConfirm(false)} onConfirm={remove} />
      ) : null}
    </section>
  );
};
