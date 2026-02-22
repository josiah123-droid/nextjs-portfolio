import styles from "../../conference.module.css"; // add this at the top

async function getSpeakerInfo(slug){
    const speakers = await fetch(
        "https://raw.githubusercontent.com/adhithiravi/Consuming-GraphQL-Apollo/master/api/data/speakers.json",
        {next: {revalidate: 20}}
    );
    let speakersList = await speakers.json();
    speakersList = speakersList.speakers;
    return getSpeakerDetails(speakersList, (slug));
}

function getSpeakerDetails(speakers, speakerId){
    const speaker = speakers.find(({id}) => id === speakerId);
    if(speaker===undefined){
        throw new Error(`Speaker with id ${speakerId} not found`);
    }
    return speaker;
}


export default async function Page({params:{slug}}){
    const speakerInfo = await getSpeakerInfo(slug);

    const {name, bio, sessions} = speakerInfo;
        return (
 <div className={styles.infoContainer}>
    <h3 className={styles.titleText}>{name}</h3>
    <h5 className={styles.descText}>About: {bio}</h5>
    {sessions.map((name, id) => (
        <h5 key={id}>
        <h5 className={styles.descText}>Session: {name}</h5>
        </h5>
    ))}
 </div>
    );

}
