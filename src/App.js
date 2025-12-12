import { useState } from "react";
import ScheduleForm from "./components/ScheduleForm";
import ScheduleList from "./components/ScheduleList";

function App() {
  const [editSchedule, setEditSchedule] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center my-6">Class Schedule Manager</h1>
      <ScheduleForm editSchedule={editSchedule} setEditSchedule={setEditSchedule} />
      <ScheduleList setEditSchedule={setEditSchedule} />
    </div>
  );
}

export default App;
