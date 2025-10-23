import Profile from "./Profile";

export default function App() {
    const scientists = [
        {
            name: "Maria Skłodowska-Curie",
            profession: "physicist and chemist",
            awards: ["Nobel Prize in Physics", "Nobel Prize in Chemistry", "Davy Medal", "Matteucci Medal"],
            discovery: "polonium (element)",
            imageId: "szV5sdG"
        },
        {
            name: "Katsuko Saruhashi",
            profession: "geochemist",
            awards: ["Miyake Prize for geochemistry", "Tanaka Prize"],
            discovery: "a method for measuring carbon dioxide in seawater",
            imageId: "YfeOqp2"
        }
    ];

    const scientistProfiles = scientists.map(scientistObj => <Profile key={scientistObj.name} {...scientistObj} />);

    return(
        <div>{scientistProfiles}</div>
    )
}