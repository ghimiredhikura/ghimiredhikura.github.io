(() => {
  const study = document.querySelector(".arm-case");
  const data = window.ARM_VISION_RESULTS;
  if (!study || !data) return;

  const nepali = document.documentElement.lang === "ne";
  const number = (value, digits) => {
    const formatted = digits === undefined ? String(value) : rounded(value, digits).toFixed(digits);
    return nepali ? formatted.replace(/\d/g, digit => "०१२३४५६७८९"[Number(digit)]) : formatted;
  };
  const rounded = (value, digits) => Math.round(value * 10 ** digits) / 10 ** digits;
  const dash = "—";
  const ms = nepali ? "मि.से." : "ms";
  const fps = nepali ? "फ्रेम/सेकेन्ड" : "fps";
  const change = (diff, digits) => `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${number(Math.abs(diff), digits)}`;
  const groups = {
    "litert+litert": "CPU / CPU",
    "tensorrt+litert": "GPU / CPU",
    "litert+tensorrt": "CPU / GPU",
    "tensorrt+tensorrt": "GPU / GPU",
  };

  function options(select, entries) {
    const previous = select.value;
    select.replaceChildren(...entries.map(([key, label]) => new Option(label, key)));
    if (entries.some(([key]) => key === previous)) select.value = previous;
  }

  function report(panel, result) {
    for (const [task, metrics] of Object.entries(result.tasks)) {
      const row = panel.querySelector(`[data-task="${task}"]`);
      const [solo, shared] = [metrics.solo, metrics.shared].map(([onTime, offered]) => 100 * onTime / offered);
      for (const [mode, percent] of [["solo", solo], ["shared", shared]]) {
        const sample = row.querySelector(`[data-mode="${mode}"]`);
        const [onTime, offered] = metrics[mode];
        sample.querySelector("strong").textContent = `${number(percent, 1)}%`;
        sample.querySelector("[data-count]").textContent = `${number(onTime)} / ${number(offered)}`;
        sample.style.setProperty("--delivery", `${percent}%`);
      }
      const diff = row.querySelector("[data-difference]");
      const difference = rounded(shared - solo, 1);
      diff.textContent = `${change(difference, 1)} ${nepali ? "प्रतिशत बिन्दु" : "pp"}`;
      diff.classList.toggle("arm-drop", difference < 0);
      row.querySelector("[data-quality]").textContent = metrics.quality === null ? dash : `${number(metrics.quality, 1)}%`;
      row.querySelector("[data-p95]").textContent = metrics.p95
        ? `${number(metrics.p95[0], 1)} → ${number(metrics.p95[1], 1)} ${ms}` : dash;
    }
    panel.querySelector("[data-memory]").textContent = `${number(result.memory, 1)} MiB`;
    panel.querySelector("[data-pass]").textContent = `${number(result.passes)} / ${number(result.runs)}`;
    panel.querySelector("[data-memory-limit]").hidden = !result.overMemory;
  }

  const compare = study.querySelector("[data-compare]");
  const board = compare.querySelector("[data-board]");
  const route = compare.querySelector("[data-route]");
  function compareCondition() {
    const selected = data.boards[board.value];
    options(route, Object.keys(selected.placements).map(key => [key, groups[key]]));
    const isPi3 = board.value.startsWith("pi3");
    compare.querySelector("[data-condition]").textContent = nepali
      ? `${selected.name} · प्रति काम ${number(selected.rate)} ${fps} · ${number(selected.seconds)} सेकेन्डका दुई परीक्षण`
      : `${selected.name} · ${number(selected.rate)} ${fps} per task · two ${number(selected.seconds)}-second runs`;
    compare.querySelector("[data-selected-route]").textContent = groups[route.value];
    compare.querySelector("[data-pi3-note]").hidden = !isPi3;
    compare.querySelector("[data-pi4-note]").hidden = board.value !== "pi4";
    report(compare, selected.placements[route.value]);
  }
  board.addEventListener("change", compareCondition);
  route.addEventListener("change", compareCondition);
  compareCondition();

  const sustained = study.querySelector("[data-sustained]");
  const referenceBoard = sustained.querySelector("[data-reference-board]");
  const session = sustained.querySelector("[data-session]");
  const ratePair = sustained.querySelector("[data-rate-pair]");
  const pairLabel = ([tracking, segmentation]) => `${number(tracking)} / ${number(segmentation)} ${fps}`;
  function sustainedCondition() {
    const cases = data.sustained[referenceBoard.value][session.value];
    options(ratePair, cases.map(({ rates }, index) => [String(index), pairLabel(rates)]));
    const count = cases.filter(trial => trial.passes).length;
    sustained.querySelector("[data-session-result]").textContent = nepali
      ? `छानिएको समूहमा ${number(cases.length)} मध्ये ${number(count)} परीक्षणले सबै सर्त पूरा गरे।`
      : `${number(count)} of ${number(cases.length)} rate pairs met every limit in this session.`;
    const sessionName = session.selectedOptions[0].textContent;
    sustained.querySelector("[data-selected-pair]").textContent = `${data.boards[referenceBoard.value].name} · ${sessionName} · ${pairLabel(cases[ratePair.value].rates)}`;
    report(sustained, cases[ratePair.value]);
  }
  for (const control of [referenceBoard, session, ratePair]) {
    control.addEventListener("change", sustainedCondition);
  }
  sustainedCondition();
  for (const controls of study.querySelectorAll("[data-controls]")) controls.hidden = false;
  study.querySelector("[data-board-table]").open = false;
})();
