import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bagRepo, basketRepo, brewRepo, coffeeRepo, getActiveBag, puckPrepToolRepo } from "../../dal";
import { clearDraft, readDraft, useAutosaveDraft } from "../../hooks/useAutosaveDraft";
import { getBrewFormSettings } from "../../lib/formSettings";
import { toNumberOrUndefined } from "../../lib/numbers";
import { datetimeLocalValue, localToIso, nowIso } from "../../lib/time";
import { validateBrew } from "../../lib/validation";
import type { Bag, BasketProfile, Coffee, PuckPrepTool } from "../../types/domain";
import { BrewForm, type BrewFormState } from "./BrewForm";

const DRAFT_KEY = "brewlog:draft:new-brew";

const defaultState = (): BrewFormState => ({
  createdAt: datetimeLocalValue(nowIso()),
  bagId: "",
  drinkType: "espresso",
  doseGrams: "",
  yieldGrams: "",
  timeSeconds: "",
  preinfusionSeconds: "",
  shotTimeMode: "includes_preinfusion",
  grindSetting: "",
  basketId: "",
  basket: "",
  selectedPuckPrepToolIds: [],
  tempC: "",
  pressureBar: "",
  overall: "",
  extractionNote: "unknown",
  notesText: "",
  tags: "",
});

export const NewBrewPage = () => {
  const navigate = useNavigate();
  const [bags, setBags] = useState<Bag[]>([]);
  const [baskets, setBaskets] = useState<BasketProfile[]>([]);
  const [puckPrepTools, setPuckPrepTools] = useState<PuckPrepTool[]>([]);
  const [coffeeById, setCoffeeById] = useState<Map<string, Coffee>>(new Map());
  const [state, setState] = useState<BrewFormState>(() => readDraft<BrewFormState>(DRAFT_KEY) ?? defaultState());
  const [errors, setErrors] = useState<string[]>([]);
  const [formSettings] = useState(getBrewFormSettings());

  useAutosaveDraft(DRAFT_KEY, state);

  useEffect(() => {
    const load = async () => {
      const [allBags, activeBag, coffees, allBaskets, allPuckPrepTools] = await Promise.all([
        bagRepo.list(),
        getActiveBag(),
        coffeeRepo.list(true),
        basketRepo.list(),
        puckPrepToolRepo.list(),
      ]);
      setBags(allBags.filter((bag) => !bag.archived));
      setBaskets(allBaskets);
      setPuckPrepTools(allPuckPrepTools);
      setCoffeeById(new Map(coffees.map((coffee) => [coffee.id, coffee])));
      if (!state.bagId && activeBag) {
        setState((current) => ({ ...current, bagId: activeBag.id }));
      }
    };
    void load();
  }, []);

  const save = async () => {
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

    await brewRepo.create({
      createdAt: localToIso(state.createdAt),
      bagId: state.bagId || undefined,
      drinkType: state.drinkType,
      doseGrams: payload.doseGrams,
      yieldGrams: payload.yieldGrams,
      timeSeconds: toNumberOrUndefined(state.timeSeconds),
      preinfusionSeconds: toNumberOrUndefined(state.preinfusionSeconds),
      shotTimeMode: state.shotTimeMode,
      grindSetting: state.grindSetting || undefined,
      basketId: state.basketId || undefined,
      basket: state.basket || undefined,
      puckPrep: {
        toolsUsed: state.selectedPuckPrepToolIds,
      },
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
    });

    clearDraft(DRAFT_KEY);
    navigate("/brews");
  };

  return (
    <BrewForm
      title="Log Espresso Brew"
      bags={bags}
      coffeeById={coffeeById}
      baskets={baskets}
      puckPrepTools={puckPrepTools}
      value={state}
      settings={formSettings}
      onChange={setState}
      onSubmit={save}
      errors={errors}
      submitLabel="Save brew"
    />
  );
};
