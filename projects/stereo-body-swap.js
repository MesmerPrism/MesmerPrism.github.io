(() => {
    const controls = document.getElementById("sbs-search");
    const entries = [...document.querySelectorAll("#sbs-results details")];
    if (!controls || !entries.length) return;

    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Try drawing, touch or Hachiya";
    function field(label, element) {
        const wrapper = document.createElement("label");
        wrapper.append(label, element);
        controls.append(wrapper);
        element.setAttribute("aria-controls", "sbs-results");
        return element;
    }
    function choices(key, label, all) {
        const select = document.createElement("select");
        select.add(new Option(all, ""));
        const values = [...new Set(entries.map(entry => entry.dataset[key]))].sort();
        for (const value of values) select.add(new Option(value, value));
        return field(label, select);
    }

    field("Search the catalogue", search);
    const type = choices("type", "Format", "All formats");
    const view = choices("view", "View", "All views");
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Reset";
    const status = document.createElement("div");
    status.setAttribute("role", "status");
    controls.append(reset, status);
    const normalize = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const texts = entries.map(entry => normalize(entry.textContent));
    function filter() {
        const words = normalize(search.value.trim()).split(/\s+/);
        let count = 0;
        entries.forEach((entry, index) => {
            const matches = (!type.value || entry.dataset.type === type.value)
                && (!view.value || entry.dataset.view === view.value)
                && words.every(word => texts[index].includes(word));
            entry.hidden = !matches;
            if (matches) count++;
        });
        status.textContent = count ? `${count} of ${entries.length} entries` : "No matches. Try another word or reset the filters.";
    }
    search.addEventListener("input", filter);
    type.addEventListener("change", filter);
    view.addEventListener("change", filter);
    reset.addEventListener("click", () => {
        type.value = view.value = search.value = "";
        filter();
        search.focus();
    });
    filter();
    controls.hidden = false;
})();
