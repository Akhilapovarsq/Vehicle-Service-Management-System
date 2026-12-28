
let services = JSON.parse(
  localStorage.getItem("vehicleServices") || "[]"
);

const form = document.getElementById("serviceForm");
const serviceList = document.getElementById("serviceList");
const search = document.getElementById("search");

function saveServices() {
  localStorage.setItem("vehicleServices", JSON.stringify(services));
}

function displayServices() {
  const keyword = search.value.toLowerCase();

  const filtered = services.filter(s =>
    s.customer.toLowerCase().includes(keyword) ||
    s.number.toLowerCase().includes(keyword) ||
    s.vehicle.toLowerCase().includes(keyword)
  );

  serviceList.innerHTML = "";

  document.getElementById("emptyMessage").style.display =
    filtered.length ? "none" : "block";

  filtered.forEach(s => {
    const row = document.createElement("tr");

    const values = [
      s.customer, s.phone, s.vehicle, s.number,
      s.serviceType, s.date, "₹" + Number(s.cost).toFixed(2), s.status
    ];

    values.forEach((value, index) => {
      const td = document.createElement("td");
      td.textContent = value;

      if (index === 7) {
        td.className = "status " + s.status.replace(" ", "-");
      }

      row.appendChild(td);
    });

    const actions = document.createElement("td");

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.className = "edit-btn";
    edit.onclick = () => editService(s.id);

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete-btn";
    del.onclick = () => deleteService(s.id);

    actions.append(edit, del);
    row.appendChild(actions);
    serviceList.appendChild(row);
  });

  document.getElementById("total").textContent = services.length;
  document.getElementById("pending").textContent =
    services.filter(s => s.status === "Pending").length;
  document.getElementById("completed").textContent =
    services.filter(s => s.status === "Completed").length;
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("editId").value;
  const customer = document.getElementById("customer").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const vehicle = document.getElementById("vehicle").value.trim();
  const number = document.getElementById("number").value.trim().toUpperCase();
  const serviceType = document.getElementById("serviceType").value;
  const date = document.getElementById("date").value;
  const cost = Number(document.getElementById("cost").value);
  const status = document.getElementById("status").value;

  if (!/^[0-9+\-\s]{10,15}$/.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  if (!Number.isFinite(cost) || cost < 0) {
    alert("Please enter a valid service cost.");
    return;
  }

  const data = {
    customer, phone, vehicle, number,
    serviceType, date, cost, status
  };

  if (id) {
    const existing = services.find(s => s.id === Number(id));
    if (existing) Object.assign(existing, data);
  } else {
    services.push({ id: Date.now(), ...data });
  }

  saveServices();
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent = "Add Vehicle Service";
  document.getElementById("submitBtn").textContent = "Add Service";

  displayServices();
});

function editService(id) {
  const s = services.find(item => item.id === id);
  if (!s) return;

  document.getElementById("editId").value = s.id;
  document.getElementById("customer").value = s.customer;
  document.getElementById("phone").value = s.phone;
  document.getElementById("vehicle").value = s.vehicle;
  document.getElementById("number").value = s.number;
  document.getElementById("serviceType").value = s.serviceType;
  document.getElementById("date").value = s.date;
  document.getElementById("cost").value = s.cost;
  document.getElementById("status").value = s.status;

  document.getElementById("formTitle").textContent = "Edit Vehicle Service";
  document.getElementById("submitBtn").textContent = "Update Service";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteService(id) {
  if (!confirm("Delete this service record?")) return;

  services = services.filter(s => s.id !== id);
  saveServices();
  displayServices();
}

search.addEventListener("input", displayServices);

displayServices();
