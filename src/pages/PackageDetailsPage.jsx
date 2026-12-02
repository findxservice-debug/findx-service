import { useEffect } from 'react';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { getPackageById } from '../data/packages';
import { siteConfig } from '../data/siteConfig';
import { FindXLogo } from '../components/FindXLogo';
import { PackageDetails } from '../components/PackageDetails';
import { ProfileSelection } from '../components/ProfileSelection';
import { Footer } from '../components/Footer';

export function PackageDetailsPage({ packageId }) {
  const selectedPackage = getPackageById(packageId);

  useEffect(() => {
    if (selectedPackage) {
      document.title = `${selectedPackage.name} (${selectedPackage.priceDisplay}) | FindX`;
    } else {
      document.title = 'Package Not Found | FindX';
    }
  }, [selectedPackage]);

  return (
    <div className="details-page">
      <a href="#package-details-main" className="skip-link visually-hidden">
        Skip to package details
      </a>

      <header className="details-topbar">
        <div className="container details-topbar-inner">
          <a href="./" className="brand-link" aria-label="Return to FindX Home">
            <FindXLogo size="md" />
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span
              lang="si"
              style={{
                fontFamily: 'var(--font-sinhala)',
                color: 'var(--white)',
                fontWeight: 700,
                fontSize: '0.9rem',
              }}
            >
              {siteConfig.brand.taglineSinhala}
            </span>
            <a href="./#package" className="btn btn-outline-dark">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>All Packages</span>
            </a>
          </div>
        </div>
      </header>

      <main id="package-details-main" className="details-main" tabIndex={-1}>
        <div className="container">
          {selectedPackage ? (
            <div className="details-grid">
              <PackageDetails selectedPackage={selectedPackage} />
              <ProfileSelection selectedPackage={selectedPackage} />
            </div>
          ) : (
            <section
              className="details-summary-card"
              style={{ maxWidth: '620px', marginInline: 'auto', textAlign: 'center' }}
            >
              <div style={{ display: 'inline-flex', color: 'var(--black)', marginBottom: '0.75rem' }}>
                <AlertTriangle size={32} aria-hidden="true" />
              </div>
              <h1 className="section-title">Package Not Found</h1>
              <p className="section-subtitle" style={{ color: 'var(--text-muted-on-light)', marginBottom: '1.5rem' }}>
                We couldn&apos;t locate the requested FindX package. Please return to the packages
                section and select a package to continue.
              </p>
              <a href="./#package" className="btn btn-black">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Browse FindX Packages</span>
              </a>
            </section>
          )}
        </div>
      </main>

      <Footer isSubpage />
    </div>
  );
}
