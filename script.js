/* ===== SAMPLE DATA (replace later with real data) ===== */
const DATA = {
  "DEEPAK KUMAR": [
    { date: "28-12-25", hdc: 7.26 },
    { date: "29-12-25", hdc: 7.52 },
    { date: "30-12-25", hdc: 7.46 },
    { date: "31-12-25", hdc: 7.78 },
    { date: "02-01-26", hdc: 7.53 },
    { date: "03-01-26", hdc: 0.00 }, // paid leave / weekoff
    { date: "04-01-26", hdc: 7.47 },
    { date: "05-01-26", hdc: 7.45 },
    { date: "06-01-26", hdc: 7.43 },
    { date: "07-01-26", hdc: 7.30 }
  ]
};

/* ===== INIT DROPDOWN ===== */
const select = document.getElementById("volunteer");
Object.keys(DATA).forEach(name => {
  const opt = document.createElement("option");
  opt.value = name;
  opt.textContent = name;
  select.appendChild(opt);
});

/* ===== PAY LOGIC ===== */
function dailyPay(H) {
  if (H <= 0) return 0;
  if (H <= 4) return H * 205;
  return (4 * 205) + ((H - 4) * 225);
}

/* ===== CALCULATE ===== */
function calculate() {
  const name = select.value;
  const rows = DATA[name];

  let totalDaily = 0;
  let weeklyIncentive = 0;
  let monthlyBonus = 4000;
  let weekCount = 0;
  let paidLeaveUsed = false;

  let html = `
  <div class="section">
    <h3>Volunteer: ${name}</h3>
    <table>
      <tr>
        <th>Date</th>
        <th>Total HDC</th>
        <th>Rate Logic</th>
        <th>Daily Pay (₹)</th>
      </tr>
  `;

  rows.forEach((r, i) => {
    let logic = "";
    let pay = 0;

    if (r.hdc === 0) {
      logic = "Paid Leave / Week Off";
      if (!paidLeaveUsed) {
        paidLeaveUsed = true;
      } else {
        monthlyBonus = 0;
      }
      weekCount = 0;
    } else {
      if (r.hdc <= 4) {
        logic = `${r.hdc} × 205`;
      } else {
        logic = `4 × 205 + ${(r.hdc - 4).toFixed(2)} × 225`;
      }
      pay = dailyPay(r.hdc);
      totalDaily += pay;
      weekCount++;
    }

    if ((i + 1) % 7 === 0) {
      if (weekCount >= 6) weeklyIncentive += 1500;
      weekCount = 0;
    }

    html += `
      <tr>
        <td>${r.date}</td>
        <td>${r.hdc.toFixed(2)}</td>
        <td>${logic}</td>
        <td>${Math.round(pay)}</td>
      </tr>
    `;
  });

  html += `
    </table>
  </div>

  <div class="section">
    <h3>Incentive Breakdown</h3>
    <p>Weekly Incentives: ₹${weeklyIncentive}</p>
    <p>Monthly Incentive: ₹${monthlyBonus}</p>
  </div>

  <div class="section">
    <h3>Total Earnings</h3>
    <p>Daily Pay Total: ₹${Math.round(totalDaily)}</p>
    <p><strong>Grand Total: ₹${Math.round(totalDaily + weeklyIncentive + monthlyBonus)}</strong></p>
  </div>
  `;

  document.getElementById("output").innerHTML = html;
}
