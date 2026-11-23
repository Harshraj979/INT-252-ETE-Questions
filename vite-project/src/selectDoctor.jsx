export default function SelectDoctor({doctors,onSelectDoctor,selectedDoctor}) {
    return (
        <div className="max-w-md mx-auto mt-5 p-6 border rounded-lg">
            <h2 className="text-xl font-bold mb-3">
                Select Doctor
            </h2>

            {doctors.map((doctor) => (

                <div key={doctor.id} className="mb-3">

                    <button
                        disabled={!doctor.isAvailable}
                        onClick={() => onSelectDoctor(doctor)}
                        className="bg-blue-600 text-white px-3 py-1 rounded disabled:bg-gray-400"
                    >
                        {doctor.name}
                    </button>

                    <span className="ml-2">
                        {doctor.isAvailable
                            ? "Available"
                            : "Unavailable"}
                    </span>

                </div>
            ))}

            <p className="mt-3 font-bold">
                Selected Doctor: {selectedDoctor || "None"}
            </p>

        </div>
    );
}