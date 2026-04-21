export const create = async (profile) => {
    const transformedProfile = {
        name: profile.firstName + " " + profile.lastName,
        birthdate: profile.dob,
        "program": profile.course + " " + profile.major,
        "studentStatus": profile.status,
    }

    const Response = await fetch(`https://ais-simulated-legacy.onrender.com/api/student `, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transformedProfile)
    });

    return await Response.json();
}