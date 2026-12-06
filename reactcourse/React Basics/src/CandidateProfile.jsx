export const CandidateProfile = () =>{
    const name = "Abishek";
    const role = "Web Developer";
    const yearsOfExperience = 5;
    const isAvailable = true

    return(
        <>
        <h2>{name}</h2>
        <p>
            {role} with {yearsOfExperience} years of Experience
        </p>
        <p>
            Started in {2025 - yearsOfExperience}
        </p>
        <p>
            Status : {isAvailable ? "Available for hire": "Not available"}
        </p>
        <p>
            Contact: {name.toLowerCase()}@email.com
        </p>

        </>

    )
}