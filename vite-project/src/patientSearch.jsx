import { useState } from "react";
export default function PatientSearch({patients,selectedPatientId,onSelect}) {
    const [search, setSearch] = useState("");

    const filteredPatients = patients.filter((patient) =>
        patient.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-md mx-auto mt-5 p-6 border rounded-lg">

            <h2 className="text-xl font-bold mb-3">Search Patients</h2>

            <input
                className="border p-2 w-full mb-3"
                type="text"
                placeholder="Search patient by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredPatients.length === 0 ? (
                <p>No patients found</p>
            ) : (
                filteredPatients.map((patient) => (
                    <button
                        key={patient.id}
                        onClick={() => onSelect(patient.id)}
                        className={`block w-full text-left p-2 mb-2 rounded border ${
                            selectedPatientId === patient.id
                                ? "bg-blue-100 border-blue-600"
                                : "hover:bg-gray-100"
                        }`}
                    >
                        {patient.name}
                    </button>
                ))
            )}

        </div>
    );
}
