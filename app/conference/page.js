import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Welcome to my Conference</h1>
            <h2><Link href="/conference/speakers">Speakers</Link></h2>
            <h2><Link href="/conference/sessions">Sessions</Link></h2>
    </main>
  )
}