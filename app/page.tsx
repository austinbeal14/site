import Link from 'next/link';
import './style.css';

export default function Home() {
  return (
    

    <main>
      <h1>Hello, I'm Austin!</h1>
      <p>Welcome to my personal website.</p>
      <body>
        <nav>
            <Link href='/about'>About me</Link>
        </nav>
      </body>
    </main>

  );
}