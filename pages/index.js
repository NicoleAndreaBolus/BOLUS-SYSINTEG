import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p><strong>Hello!</strong></p>
        <p>I am a Bachelor of Science in Information Technology student driven by a curiosity for how technology shapes our world. I am actively seeking opportunities to apply my knowledge in front-end development, system administration and contribute to a team.</p>
        <p>
          This is my sample Digital CV:{' '}
          <a href="https://nicoleandreabolus.github.io/IPT-MIDTERM/" target='_blank'>View Digital CV</a>.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}