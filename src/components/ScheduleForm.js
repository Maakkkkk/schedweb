import { useState, useEffect } from "react";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ScheduleForm({ editSchedule, setEditSchedule }) {
  const [className, setClassName] = useState("");
  const [time, setTime] = useState("");
  const [days, setDays] = useState([]);

  const availableDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Populate form when editing
  useEffect(() => {
    if (editSchedule) {
      setClassName(editSchedule.className);
      setTime(editSchedule.time);
      setDays(editSchedule.days || []);
    }
  }, [editSchedule]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!className || !time || days.length === 0) {
      alert("Please fill all fields and select at least one day.");
      return;
    }

    try {
      if (editSchedule) {
        // Update existing schedule
        const scheduleRef = doc(db, "schedules", editSchedule.id);
        await updateDoc(scheduleRef, { className, time, days });
        setEditSchedule(null);
        alert("Class updated!");
      } else {
        // Add new schedule
        await addDoc(collection(db, "schedules"), {
          className,
          time,
          days,
          createdAt: new Date()
        });
        alert("Class added!");
      }
      setClassName("");
      setTime("");
      setDays([]);
    } catch (error) {
      console.error("Error saving class: ", error);
    }
  };

  const handleDayChange = (day) => {
    if (days.includes(day)) {
      setDays(days.filter(d => d !== day));
    } else {
      setDays([...days, day]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-xl font-bold mb-4">{editSchedule ? "Edit Class" : "Add Class Schedule"}</h2>
      
      <input
        type="text"
        placeholder="Class Name"
        value={className}
        onChange={(e) => setClassName(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      {/* Time input with label */}
      <label className="block mb-2 font-semibold">Class Time:</label>
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      {/* Days checkboxes */}
      <label className="block mb-2 font-semibold">Select Days:</label>
      <div className="flex flex-wrap gap-2 mb-4">
        {availableDays.map(day => (
          <label key={day} className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={days.includes(day)}
              onChange={() => handleDayChange(day)}
              className="w-4 h-4"
            />
            {day}
          </label>
        ))}
      </div>

      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
        {editSchedule ? "Update Class" : "Add Class"}
      </button>

      {editSchedule && (
        <button
          type="button"
          onClick={() => setEditSchedule(null)}
          className="w-full mt-2 bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
        >
          Cancel
        </button>
      )}
    </form>
  );
}
