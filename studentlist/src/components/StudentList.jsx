import { useContext, useState } from "react";

import StudentContext from "../context/StudentContext";

import studentsData from "../data/students";

function StudentList() {
    const { addFavourite } =
        useContext(StudentContext);

    // Existing students
    const [students, setStudents] =
        useState(studentsData);

    // Input states
    const [name, setName] = useState("");
    const [roll, setRoll] = useState("");

    // Add student function
    const addStudent = () => {
        if (!name || !roll) {
            alert("Fill all fields");
            return;
        }

        const newStudent = {
            id: Date.now(),
            name,
            roll,
        };

        setStudents([...students, newStudent]);

        // Clear input
        setName("");
        setRoll("");
    };

    return (
        <div className="p-5 ">
            <h1 className="text-3xl font-bold flex items-center gap-2">
                Student List<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

            </h1>

            {/* Input Section */}
            <div className="bg-white p-4 rounded shadow w-72 mt-4">
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                    className="border p-2 w-full mb-3 rounded focus:outline-yellow-400 focus:border-yellow-400"
                />

                <input
                    type="text"
                    placeholder="Enter Roll Number"
                    value={roll}
                    onChange={(e) =>
                        setRoll(e.target.value)
                    }
                    className="border p-2 w-full mb-3 rounded focus:outline-yellow-400 focus:border-yellow-400"
                />
                <button
                    onClick={addStudent}
                    className="bg-green-500 text-white px-4 py-2 rounded w-full flex items-center justify-center gap-2"
                >
                    Add Student<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>

                </button>
            </div>

            {/* Student List */}
            {students.map((student) => (
                <div
                    key={student.id}
                    className="bg-white p-4 rounded mt-4 shadow w-72"
                >
                    <h2>{student.name}</h2>

                    <p>{student.roll}</p>

                    <button
                        onClick={() =>
                            addFavourite(student)
                        }
                        className="bg-[#3b82f6] text-white px-4 py-2 mt-2 rounded flex items-center gap-1"
                    >
                        Add to Favourite

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                            />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
}

export default StudentList;