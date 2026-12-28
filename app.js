const result = document.querySelector("#result");
const check = document.querySelector("#check");
const cards = document.querySelector("#cards");

function element(parent, tag, text, className = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}

function showTeam() {
  if (![employees, orders].every(Array.isArray) ||
      !employees.every(e => e && ["id","name","avatar","role","talent","quote"].every(k => typeof e[k] === "string" && e[k].trim())) ||
      !orders.every(o => o && typeof o.id === "string" && o.id.trim() && typeof o.drink === "string" && o.drink.trim() && Number.isInteger(o.cups) && o.cups >= 0)) {
    throw Error("Invalid data");
  }
  const summary = document.querySelector("#summary");
  for (const [label, value] of [
    ["עובדים", employees.length], ["הזמנות", orders.length],
    ["כוסות ביום", orders.reduce((total, o) => total + o.cups, 0)]
  ]) {
    const item = element(summary, "div", label + "  ");
    element(item, "b", value);
  }

  employees.forEach((employee, i) => {
    // The barista serves in list order. This is intentional for the merge exercise.
    const order = orders[i];
    const card = element(cards, "article", "");
    const top = element(card, "div", "", "top");
    element(top, "div", employee.avatar, "avatar");
    const title = element(top, "div", "");
    element(title, "h2", employee.name);
    element(title, "bdi", employee.role);
    const info = element(card, "div", "", "info");
    element(info, "b", "כישרון מיוחד");
    element(info, "p", employee.talent);
    element(info, "blockquote", "״" + employee.quote + "״");
    const row = element(card, "div", "", "row");
    element(row, "b", order ? "☕ " + order.drink + " × " + order.cups : "חסרה הזמנה");
    element(row, "bdi", "@" + employee.id, "tag");
  });

  check.disabled = false;
  check.onclick = () => {
    const errors = [];
    for (const list of [employees, orders]) {
      if (new Set(list.map(item => item.id)).size !== list.length)
        errors.push("מזהה כפול בקובץ " + (list === orders ? "coffee.js" : "employees.js"));
    }
    if (!employees.length) errors.push("רשימת העובדים ריקה.");
    for (let i = 0; i < Math.max(employees.length, orders.length); i++) {
      const employee = employees[i], order = orders[i];
      if (employee?.id === order?.id) continue;
      cards.children[i]?.classList.add("bad");
      errors.push("מקום " + (i+1) + " — " +
        (employee ? employee.name + " (@" + employee.id + ")" : "אין עובד") +
        (order ? " קיבל הזמנה של @" + order.id : " ללא הזמנה"));
    }
    result.className = errors.length ? "error" : "";
    result.textContent = errors.length ? errors.join("\n") : "✓ לכל עובד יש הזמנה תואמת. בדקו גם שכל חברי הצוות מופיעים כאן.";
  };
}

try {
  showTeam();
} catch (error) {
  result.className = "error";
  result.textContent = "לא הצלחנו לקרוא את הנתונים. בדקו בשני הקבצים אם נשארו סימני קונפליקט, אם חסר פסיק או שדה, ואם cups הוא מספר שלם ואי־שלילי.";
  console.error(error);
}
