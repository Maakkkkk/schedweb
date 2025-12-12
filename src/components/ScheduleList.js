import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ScheduleList({ setEditSchedule }) {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "schedules"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setSchedules(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      await deleteDoc(doc(db, "schedules", id));
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6">
      <h2 className="text-xl font-bold mb-4">Your Schedule</h2>
      
      {/* Header Labels */}
      <div className="flex justify-between font-semibold border-b pb-2 mb-2">
        <span className="w-1/3">Class Name</span>
        <span className="w-1/4">Time</span>
        <span className="w-1/3">Days</span>
        <span className="w-1/6"></span> {/* For buttons */}
      </div>

      <ul>
        {schedules.map(schedule => (
          <li key={schedule.id} className="p-2 border-b flex justify-between items-center">
            <div className="w-1/3">{schedule.className}</div>
            <div className="w-1/4">{schedule.time}</div>
            <div className="w-1/3">{schedule.days ? schedule.days.join(", ") : ""}</div>
            <div className="flex gap-2 w-1/6">
              <button
                onClick={() => setEditSchedule(schedule)}
                className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(schedule.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
