"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Equipment, Exercise } from "../../types/exercise";
import { getAlternativeEquipmentOptions } from "../../engine/exerciseAlternative";

type AlternativePickerProps = {
  exercise: Exercise;
  selectedEquipment: Equipment[];
  onEquipmentChange: (equipment: Equipment[]) => void;
  onSelectAlternative: (alternative: Exercise) => void;
  onClose: () => void;
  findOptions: (equipment: Equipment[]) => Exercise[];
};

function formatEquipmentLabel(equipment: Equipment): string {
  return equipment.replace("_", " ");
}

export function AlternativePicker({
  exercise,
  selectedEquipment,
  onEquipmentChange,
  onSelectAlternative,
  onClose,
  findOptions,
}: AlternativePickerProps) {
  const equipmentOptions = getAlternativeEquipmentOptions(exercise);
  const alternatives =
    selectedEquipment.length > 0 ? findOptions(selectedEquipment) : [];

  function toggleEquipment(item: Equipment) {
    onEquipmentChange(
      selectedEquipment.includes(item)
        ? selectedEquipment.filter((entry) => entry !== item)
        : [...selectedEquipment, item]
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="w-full max-w-lg rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Swap Exercise
          </p>
          <h2 className="mt-2 text-2xl font-bold">{exercise.name}</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Select equipment available for this movement. We&apos;ll find a
            variation that preserves intent and reduces joint stress if needed.
          </p>

          <div className="mt-6">
            <p className="mb-3 text-sm text-neutral-400">Equipment for this exercise</p>
            <div className="flex flex-wrap gap-2">
              {equipmentOptions.map((item) => {
                const selected = selectedEquipment.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleEquipment(item)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition ${
                      selected
                        ? "bg-white text-black"
                        : "bg-neutral-800 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {formatEquipmentLabel(item)}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedEquipment.length > 0 && (
            <div className="mt-6 space-y-2">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                Available Variations
              </p>
              {alternatives.length === 0 ? (
                <p className="rounded-2xl bg-neutral-950 px-4 py-3 text-sm text-neutral-400">
                  No alternatives found for this equipment. Try another option.
                </p>
              ) : (
                alternatives.map((alternative) => (
                  <button
                    key={alternative.id}
                    type="button"
                    onClick={() => onSelectAlternative(alternative)}
                    className="flex w-full items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-left transition hover:border-neutral-600"
                  >
                    <div>
                      <p className="font-medium text-white">{alternative.name}</p>
                      <p className="mt-1 text-xs capitalize text-neutral-500">
                        {alternative.equipment.join(", ")}
                      </p>
                    </div>
                    <span className="text-sm text-neutral-400">Use →</span>
                  </button>
                ))
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-2xl border border-neutral-700 px-4 py-3 text-sm font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
          >
            Cancel
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
