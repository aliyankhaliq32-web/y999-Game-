import PageHeader from '../components/PageHeader';
import usePageMeta from '../hooks/usePageMeta';

// Starter legal text. Have it reviewed by a qualified professional before launch.
const CONTENT = {
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    meta: 'Read the Y999 Game Privacy Policy: what this website does and does not collect, how the contact form works, cookies, and links to other websites.',
    sections: [
      {
        h: 'Information we collect',
        p: 'This website does not create user accounts and does not store personal information. The contact form currently runs in demo mode: details you type are checked in your browser and are not sent to or stored on any server.',
      },
      {
        h: 'Cookies and analytics',
        p: 'This website does not currently use tracking cookies or third-party analytics. If this changes, this policy will be updated before any such tools are enabled.',
      },
      {
        h: 'Third-party links',
        p: 'Links to other websites are provided for convenience. We are not responsible for the privacy practices of other sites, so please review their policies.',
      },
      {
        h: 'Updates',
        p: 'We may update this policy from time to time. The latest version will always be available on this page.',
      },
    ],
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions',
    meta: 'Terms and Conditions for using the Y999 Game website: 18+ use, demo content, external links to the Y999 site, local laws and responsible gaming.',
    sections: [
      {
        h: 'Use of this website',
        p: 'This website provides general information about online gaming categories, guides and responsible gaming. It is intended for adults aged 18 and over.',
      },
      {
        h: 'No real-money services',
        p: 'This website does not itself offer real-money gaming, deposits, withdrawals or account registration. The Download, Login and Register buttons link to the external Y999 site (55y999.com), which is run separately; its own terms and privacy policy apply there. Gaming involves financial risk and is only for adults aged 18 and over.',
      },
      {
        h: 'Demo content',
        p: 'Game titles shown on the Games page are placeholder demo entries for illustration and are not a list of officially available games.',
      },
      {
        h: 'Local laws',
        p: 'You are responsible for making sure any online gaming activity you take part in is legal where you live.',
      },
      {
        h: 'Changes',
        p: 'These terms may be updated at any time. Continued use of the website means you accept the current version.',
      },
    ],
  },
};

export default function Legal({ type }) {
  const page = CONTENT[type];
  const breadcrumbs = [{ name: page.title, path: page.path }];
  usePageMeta({ title: `${page.title} | Y999 Game Guide`, description: page.meta, path: page.path, breadcrumbs });

  return (
    <>
      <PageHeader breadcrumbs={breadcrumbs} eyebrow="Legal" title={page.title} subtitle="Last updated: December 2026" />
      <section className="section section--top-tight">
        <div className="container container--narrow article">
          {page.sections.map((s) => (
            <section key={s.h} className="article__section">
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
