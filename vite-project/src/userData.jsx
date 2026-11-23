export default function UserData({ userData }) {
    if (!userData) {
        return <p className="text-center mt-5">Select a patient</p>;
    }

    return (
        <div className="max-w-md mx-auto mt-5 p-6 border rounded-lg">
            <h2 className="text-xl font-bold">Patient Details</h2>

            <p>Name: {userData.name}</p>
            <p>Age: {userData.age}</p>
            <p>Gender: {userData.gender}</p>
            <p>Symptoms: {userData.symptoms}</p>
        </div>
    );
}