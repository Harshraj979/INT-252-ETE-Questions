import { useState } from "react";

import PatientValue from "./patient";
import getDoctorData from "./doctor";

import PatientSearch from "./patientSearch";
import UserData from "./userData";
import UserUpdate from "./userUpdate";
import SelectDoctor from "./selectDoctor";

export default function App() {

    const [users, setUsers] = useState(PatientValue());

    const [selectedPatientId, setSelectedPatientId] = useState(users[0].id);

    const [doctors, setDoctors] = useState(getDoctorData());

    const [appointments, setAppointments] = useState({});

    const userData = users.find(
        (user) => user.id === selectedPatientId
    );

    const selectedDoctor = appointments[selectedPatientId] || "";

    // Update patient details
    const updateUser = (updatedUser) => {
        setUsers(
            users.map((user) =>
                user.id === updatedUser.id ? updatedUser : user
            )
        );
    };

    // Select doctor
    const handleSelectDoctor = (doctor) => {

        if (!doctor.isAvailable || appointments[selectedPatientId]) {
            return;
        }

        setDoctors(
            doctors.map((d) =>
                d.id === doctor.id
                    ? { ...d, isAvailable: false }
                    : d
            )
        );

        setAppointments({
            ...appointments,
            [selectedPatientId]: doctor.name
        });
    };

    return (
        <div className="p-5">

            <PatientSearch
                patients={users}
                selectedPatientId={selectedPatientId}
                onSelect={setSelectedPatientId}
            />

            <UserData userData={userData} />

            <UserUpdate
                userData={userData}
                setUserData={updateUser}
            />

            <SelectDoctor
                doctors={doctors}
                onSelectDoctor={handleSelectDoctor}
                selectedDoctor={selectedDoctor}
            />

        </div>
    );
}