import Link from 'next/link';
import styles from "../conference.module.css"
//Static site generation by default
async function fetchSpeakers(){
const response = await fetch(
"https://raw.githubusercontent.com/adhithiravi/Consuming-GraphQL-Apollo/master/api/data/speakers.json",
{next: {revalidate: 20}}
);
const data = await response.json();
return data;
}

export default async function Page() {
  const data = await fetchSpeakers();

  return (
    <main>
      <h1>Welcome to my Speakers</h1>
      {data.speakers.map(function ({ id, name, bio }) {
        return (
          <div key={id} className={styles.infoContainer}>
            <Link 
            className={styles.bgLinks}
            href={`/conference/speakers/${btoa(id)}`}>
            <h3 className={styles.titleText}>{name}</h3>
          </Link>
            <h5 className={styles.descText}>{bio}</h5>
          </div>
        );
      })}
    </main>
  );
}