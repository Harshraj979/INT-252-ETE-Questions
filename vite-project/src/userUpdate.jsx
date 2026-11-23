import { useState } from "react";

export default function UserUpdate({ userData, setUserData }) {

    const [form, setForm] = useState(userData);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setUserData(form);
        alert("Patient updated successfully");
    };

    if (!userData) return null;

    return (
        <div className="max-w-md mx-auto mt-5 p-6 border rounded-lg">

            <h2 className="text-xl font-bold">
                Update Patient
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    className="border p-2 w-full mb-2"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                />

                <input
                    className="border p-2 w-full mb-2"
                    name="age"
                    type="number"
                    value={form.age}
                    onChange={handleChange}
                    placeholder="Age"
                />

                <input
                    className="border p-2 w-full mb-2"
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    placeholder="Gender"
                />

                <textarea
                    className="border p-2 w-full mb-2"
                    name="symptoms"
                    value={form.symptoms}
                    onChange={handleChange}
                    placeholder="Symptoms"
                />

                <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Update Patient
                </button>

            </form>
        </div>
    );
}