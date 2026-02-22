import styles from "../conference.module.css"

async function fetchSessions(){
const response = await fetch(
"https://raw.githubusercontent.com/adhithiravi/Consuming-GraphQL-Apollo/master/api/data/sessions.json",
{cache: "no-store"}
);
const data = await response.json();
return data;
}

export default async function Page() {
  const data = await fetchSessions();
  return (
    <div className={styles.parentContainer}>
      <div className="self-start whitespace-nowrap rounded-lg bg-gray-700 px-3 py-1 text-sm font-medium text-white">
        Last Rendered: {new Date().toLocaleString()}
      </div>
      <h1>Welcome to my Sessions</h1>

            {data.sessions.map(
              ({id, title, description, room, day, track, speakers}) =>(
                <div key={id} className={styles.infoContainer}>
                  <h3 className={styles.titleText}>{title}</h3>
                  {speakers &&
                  speakers.map(({id: speakerId, name, bio}) => (
                    
                    <div key={speakerId}>
                      <h3 className={styles.titleText}>Speaker:{name}</h3>
                      <h5 className={styles.descText}>{bio}</h5>
                    </div>
                  ))}
                  <h5 className={styles.descText}>{description}</h5>
                  <h4 className={styles.descText}>Room: {room}</h4>
                  <h4 className={styles.descText}>Day: {day}</h4>
                  <h4 className={styles.descText}>Track: {track}</h4>
                </div>
              )
            )}
    </div>
  )
}