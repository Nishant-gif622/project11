import React from "react";

function App() {
  const student = {
    name: "Nishant Kumar",
    regNo: "2500031167",
    department: "PBL",
    year: "1st Year",
  };

  const subjects = [
    { name: "Maths", attendance: 85 },
    { name: "Communication Skills", attendance: 82 },
    { name: "Front End", attendance: 55 },
    { name: "DSA", attendance: 78 },
    { name: "DDCA", attendance: 65 },
  ];
  
  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <div className="bg-orange-500 text-white p-6 rounded-xl shadow-lg mb-6">
        <h1 className="text-2xl font-bold mb-3">Student Details</h1>
        <p><span className="font-semibold">Name:</span> {student.name}</p>
        <p><span className="font-semibold">Reg No:</span> {student.regNo}</p>
        <p><span className="font-semibold">Department:</span> {student.department}</p>
        <p><span className="font-semibold">Year:</span> {student.year}</p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Subject Attendance</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className={`${getColor(subject.attendance)} text-white p-5 rounded-xl shadow-md`}
            >
              <h3 className="text-lg font-bold">{subject.name}</h3>
              <p className="mt-2 text-lg">
                Attendance: {subject.attendance}%
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;