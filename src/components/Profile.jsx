import Avatar from "./Avatar";
import Header from "./Header";

export default function Profile({name="No Name", profession="No Profession", awards=[], discovery="No Discovery", imageId}) {
    return (
        <section className="profile">
            <Header>{name}</Header>
            <Avatar alt={name} imageId={imageId} />
            <ul>
                <li>
                    <b>Profession: </b>
                    {profession}
                </li>
                <li>
                    <b>Awards: 4 </b>
                    ({awards.join(", ")})
                </li>
                <li>
                    <b>Discovered: </b>
                    {discovery}
                </li>
            </ul>
        </section>
    );
}