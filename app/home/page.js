import Image from 'next/image';
import OurStoryPic from "../../images/home-image-1.jpg"
import styles from "./home.module.css"
export default function Page() {
  return (
    <main>
      <div className={styles.bgWrap}>
        <Image 
        src={OurStoryPic} 
        alt="Our Story Picture"
        quality={100}
        placeholder="blur"
        sizes={"100vw"}
        fill
        style={{
          objectFit: "cover",
        }}
        priority
        />
      </div>
      <h1 className={styles.bgHeader}>Our Story of humble beginnings</h1>
      <p className={styles.bgText}>From a small stall in the heart of the city to a thriving business, our journey has been nothing short of extraordinary. We started with a simple idea and a lot of hard work, and today, we are proud to say that we have achieved our dreams.</p>
    </main>
  )
}