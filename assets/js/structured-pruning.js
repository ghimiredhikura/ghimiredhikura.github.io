(() => {
  const study = document.querySelector(".pruning-study");
  if (!study) return;

  const nepali = study.closest("html").lang === "ne";
  const localize = value => nepali
    ? String(value).replace(/\d/g, digit => "०१२३४५६७८९"[Number(digit)])
    : String(value);
  const ms = value => `${localize(value)} ${nepali ? "मि.से." : "ms"}`;

  function activate(name, update) {
    const panel = study.querySelector(`[data-interactive="${name}"]`);
    const choices = panel.querySelector("[data-choices]");
    const buttons = [...choices.querySelectorAll("button")];
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      update(panel, buttons[index].dataset.value);
    }
    choices.addEventListener("click", event => {
      const index = buttons.indexOf(event.target);
      if (index >= 0) select(index);
    });
    choices.addEventListener("keydown", event => {
      const index = buttons.indexOf(event.target);
      if (index < 0) return;
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: buttons.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const wrapped = (next + buttons.length) % buttons.length;
      buttons[wrapped].focus();
      select(wrapped);
    });
    choices.hidden = false;
    const details = panel.querySelector("[data-benchmark-table]");
    if (details) details.open = false;
  }

  function updateBars(panel, dense, pruned) {
    const max = Math.max(Number(dense), Number(pruned));
    for (const [key, value] of [["dense", dense], ["pruned", pruned]]) {
      const label = panel.querySelector(`[data-${key}]`);
      label.textContent = ms(value);
      label.previousElementSibling.style.setProperty("--latency", `${100 * Number(value) / max}%`);
    }
  }

  const lavicBudgets = {
    large: [["192", "99.7"], ["640", "95.8"]],
    medium: [["128", "98.4"], ["320", "86.1"]],
    tight: [["64", "96.0"], ["160", "83.4"]],
  };
  activate("lavic", (panel, choice) => {
    const totals = ["576", "2,880"];
    const scores = panel.querySelectorAll("[data-lavic-score]");
    const counts = panel.querySelectorAll("[data-lavic-tokens]");
    lavicBudgets[choice].forEach(([tokens, score], index) => {
      const target = localize(tokens);
      const full = localize(totals[index]);
      scores[index].textContent = `${localize(score)}%`;
      counts[index].textContent = nepali ? `${full} मध्ये ${target} टोकनको लक्ष्य` : `Target ${target} of ${full} tokens`;
    });
  });

  const ocsRows = {
    43: ["164.4", "76.00", "1.56", "0.29"],
    48: ["154.5", "75.95", "1.66", "0.34"],
    57: ["133.1", "75.49", "1.93", "0.80"],
    67: ["105.3", "74.72", "2.45", "1.57"],
  };
  activate("ocs", (panel, choice) => {
    const [latency, accuracy, speed, loss] = ocsRows[choice];
    updateBars(panel, "256.9", latency);
    panel.querySelector("[data-speed]").textContent = `${localize(speed)}×`;
    panel.querySelector("[data-accuracy]").textContent = `${localize("76.29")}% → ${localize(accuracy)}%`;
    panel.querySelector("[data-ocs-summary]").textContent = nepali
      ? `${localize(choice)}% कम FLOPs · ${localize(loss)} प्रतिशत बिन्दु कम`
      : `${choice}% fewer FLOPs · ${loss} percentage points lower`;
  });

  const roadRows = { paper: ["0.4969", "0.5027"], additional: ["0.5465", "0.6075"] };
  activate("road", (panel, choice) => {
    const [dense, pruned] = roadRows[choice];
    const label = nepali ? "औसत निरपेक्ष त्रुटि" : "Mean absolute error";
    const unit = nepali ? "सेमि." : "cm";
    panel.querySelector("[data-road-result]").textContent = `${label} · ${localize(dense)} → ${localize(pruned)} ${unit}`;
  });

  function setPrediction(panel, name, description, result) {
    const image = panel.querySelector("[data-prediction]");
    image.src = `${panel.dataset.assets}${name}.webp`;
    image.alt = description;
    panel.querySelector("[data-example-result]").textContent = result;
    if (panel.querySelector("[data-inspect]").open) updateInspection(panel);
  }

  function updateInspection(panel) {
    const prediction = panel.querySelector("[data-prediction]");
    const enlarged = panel.querySelector("[data-inspect] img");
    enlarged.src = prediction.src;
    enlarged.alt = prediction.alt;
  }

  for (const inspection of study.querySelectorAll("[data-inspect]")) {
    const panel = inspection.closest("[data-interactive]");
    inspection.addEventListener("toggle", () => {
      if (inspection.open) updateInspection(panel);
    });
    inspection.hidden = false;
  }

  const geoRows = { dense: ["0", "0.769"], 25: ["24.2", "0.767"], 50: ["51.4", "0.767"], 70: ["70.3", "0.765"] };
  activate("geo", (panel, choice) => {
    const [reduction, dice] = geoRows[choice];
    const caption = nepali
      ? `गणना ${localize(reduction)}% कम · यस तस्बिरको Dice ${localize(dice)}`
      : `${reduction}% fewer MACs · patch Dice ${dice}`;
    const description = nepali
      ? `छानिएको GeoBASP मोडेलको पहिरो अनुमान गुलाबी रङमा। ${caption}`
      : `Predicted landslide scars in magenta. ${caption}.`;
    setPrediction(panel, `geo-${choice}`, description, caption);
  });

  activate("dcap", (panel, choice) => {
    const dense = choice === "dense";
    const caption = dense
      ? (nepali ? "मूल मोडेल · पूर्ण गणना र प्यारामिटर" : "Dense reference · full compute and parameter count")
      : (nepali ? "गणना ७०.०३% कम · प्यारामिटर ८८.५६% कम" : "70.03% fewer MACs · 88.56% fewer parameters");
    const description = nepali
      ? `छानिएको मोडेलका त्रुटि। ${caption}`
      : `${dense ? "Dense reference" : "DCAP-70"} prediction errors for the selected satellite patch.`;
    setPrediction(panel, `dcap-${choice}`, description, caption);
  });

  const runtimes = [["26.819", "27.760", "3.5", false], ["6.481", "5.914", "8.8", true], ["38.383", "25.915", "32.5", true]];
  activate("runtime", (panel, choice) => {
    const [dense, pruned, change, faster] = runtimes[Number(choice)];
    updateBars(panel, dense, pruned);
    panel.querySelector("[data-runtime-change]").textContent = nepali
      ? `समय ${localize(change)}% ${faster ? "कम" : "बढी"}`
      : `${change}% ${faster ? "less" : "more"} latency`;
    panel.querySelector("[data-runtime-latency]").textContent = `${ms(dense)} → ${ms(pruned)}`;
  });
})();
