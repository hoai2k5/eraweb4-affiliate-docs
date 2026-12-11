import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={`Trang chủ | ${siteConfig.title}`} description="Đặc tả và hướng dẫn Affiliate Eraweb 4">
      <header className={clsx('hero hero--primary', styles.heroBanner)} style={{ backgroundColor: '#1e293b', padding: '100px 0' }}>
        <div className="container">
          <Heading as="h1" className="hero__title" style={{ color: '#fff', fontSize: '3rem' }}>
            Affiliate trên Eraweb 4
          </Heading>
          <p className="hero__subtitle" style={{ color: '#cbd5e1', marginBottom: '40px' }}>
            Đặc tả nghiệp vụ và hướng dẫn cho Admin, Cộng tác viên: Affiliate của website và Affiliate SaaS
          </p>
          <div className={styles.buttons}>
            <Link className="button button--secondary button--lg" to="/docs/tong-quan" style={{ borderRadius: '30px', padding: '15px 30px', fontWeight: 'bold' }}>
              Xem tài liệu
            </Link>
          </div>
        </div>
      </header>
    </Layout>
  );
}
