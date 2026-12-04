import AuralisWidget from '@/components/common/AuralisWidget';
import Modal from '@/components/common/Modal';
import TopBar from './TopBar';
import Header from './Header';
import NewsTicker from './NewsTicker';
import Footer from './Footer';
import { site } from '@/data/site';
import { navigation } from '@/data/navigation';
import { tickerItems } from '@/data/news';
import { footerColumns, footerBottomLinks, footerTagline } from '@/data/footer';

export default function Layout({ children }) {
  return (
    <>
      <TopBar site={site} />
      <Header site={site} navigation={navigation} />
      <NewsTicker items={tickerItems} />
      <main>{children}</main>
      <Footer
        site={site}
        columns={footerColumns}
        bottomLinks={footerBottomLinks}
        tagline={footerTagline}
      />
      <Modal
        storageKey="pu-notice-dismissed"
        title="Launch of Prime University New Website (Testing Phase)"
        actionLabel="Take me to old website"
        actionHref="https://old.primeuniversity.ac.bd"
      >
        Notice: You are now viewing the new Prime University website, which is currently in a testing
        phase. Some features may not work as expected or might have errors. If you encounter any
        issues, please report them to the IT department.
      </Modal>
      <AuralisWidget />
    </>
  );
}
