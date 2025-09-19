import React, { useState } from "react";
import "./App.css";  // ✅ Import the new styles

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    trainingType: "In-Person",
    attendees: 1,
    course: "",
    addons: [],
    dates: ["", "", ""],
    notes: ""
  });

  const [estimate, setEstimate] = useState(null);

  // HQ & Travel settings
  const HQ_ADDRESS = "123 Main St, Houston, TX"; // change to your HQ
  const TRAVEL_RATE = 1.5; // $ per mile
  const MIN_TRAVEL = 50; // minimum travel fee

  // Pricing (later can be from Google Sheets)
  const courses = {
    "CPR AED Adult": { inPerson: 300, blended: 280 },
    "CPR AED Adult & Pediatric": { inPerson: 350, blended: 320 },
    "BLS Provider": { inPerson: 400, blended: 380 }
  };

  const addons = {
    "First Aid": 75,
    "Narcan Training": 50,
    "Bloodborne Pathogens": 60
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAddonChange = (e) => {
    const { value, checked } = e.target;
    let newAddons = [...form.addons];
    if (checked) newAddons.push(value);
    else newAddons = newAddons.filter((a) => a !== value);
    setForm({ ...form, addons: newAddons });
  };

  // Fake travel fee calculation (replace with Google Maps API later)
  const calculateTravelFee = () => {
    return form.address ? MIN_TRAVEL : 0;
  };

  const calculateEstimate = () => {
    if (!form.course) {
      alert("Please select a course.");
      return;
    }

    const basePrice =
      form.trainingType === "Blended"
        ? courses[form.course].blended
        : courses[form.course].inPerson;

    const addonsTotal = form.addons.reduce(
      (sum, addon) => sum + addons[addon],
      0
    );

    const travelFee = calculateTravelFee();

    let subtotal = basePrice + addonsTotal + travelFee;
    let processingFee = subtotal * 0.029 + 0.3;
    let total = subtotal + processingFee;

    const summary = `
Training: ${form.course} (${form.trainingType})
Attendees: ${form.attendees}
Add-ons: ${form.addons.join(", ") || "None"}
Address: ${form.address}
Dates: ${form.dates.filter((d) => d).join(", ")}
Notes: ${form.notes}
    `;

    setEstimate({ total: total.toFixed(2), summary });
  };

  return (
    <div className="container">
      <h1>Training Estimate Tool</h1>
      <p>Fill out the form below to receive an instant estimate.</p>

      <h2>Contact Information</h2>
      <label>Name</label>
      <input type="text" name="name" value={form.name} onChange={handleChange} />

      <label>Email</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} />

      <label>Phone</label>
      <input type="tel" name="phone" value={form.phone} onChange={handleChange} />

      <label>Training Address</label>
      <input type="text" name="address" value={form.address} onChange={handleChange} />

      <h2>Training Details</h2>
      <label>Training Type</label>
      <select name="trainingType" value={form.trainingType} onChange={handleChange}>
        <option>In-Person</option>
        <option>Blended</option>
      </select>

      <label>Number of Attendees</label>
      <input type="number" name="attendees" min="1" value={form.attendees} onChange={handleChange} />

      <label>Select Course</label>
      <select name="course" value={form.course} onChange={handleChange}>
        <option value="">-- Select --</option>
        {Object.keys(courses).map((course) => (
          <option key={course} value={course}>{course}</option>
        ))}
      </select>

      <h3>Add-ons</h3>
      {Object.keys(addons).map((addon) => (
        <label key={addon}>
          <input
            type="checkbox"
            value={addon}
            checked={form.addons.includes(addon)}
            onChange={handleAddonChange}
          />
          {addon}
        </label>
      ))}

      <h3>Date Options</h3>
      {[0, 1, 2].map((i) => (
        <input
          key={i}
          type="date"
          value={form.dates[i]}
          onChange={(e) => {
            let newDates = [...form.dates];
            newDates[i] = e.target.value;
            setForm({ ...form, dates: newDates });
          }}
        />
      ))}

      <h3>Notes</h3>
      <textarea name="notes" value={form.notes} onChange={handleChange} />

      <button onClick={calculateEstimate}>Get Estimate</button>

      {estimate && (
        <div className="estimate-box">
          <h2>Estimated Total: ${estimate.total}</h2>
          <pre>{estimate.summary}</pre>
        </div>
      )}

      <h3>Terms & Conditions</h3>
      <p>
        This is an estimate only. Final pricing may vary based on training
        location, scheduling, and requirements.
      </p>
    </div>
  );
}

export default App;
