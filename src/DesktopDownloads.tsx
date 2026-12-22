'use client';

import { useEffect, useState } from 'react';
import { DOWNLOADS, WINDOWS_DESKTOP_INSTALLER } from './site';
import { notarizedMacDownload, type ReleaseAsset } from './desktopMacDownload';

const RELEASE_API_URL =
  'https://api.github.com/repos/OpenDataEnsemble/ode/releases/latest';

type MacDownloadState =
  | { status: 'loading' | 'missing' | 'error' }
  | { status: 'ready'; asset: ReleaseAsset };

export default function DesktopDownloads() {
  const [mac, setMac] = useState<MacDownloadState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    void fetch(RELEASE_API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load latest release');
        return response.json();
      })
      .then((release) => {
        const asset = notarizedMacDownload(release);
        setMac(asset ? { status: 'ready', asset } : { status: 'missing' });
      })
      .catch(() => {
        if (!controller.signal.aborted) setMac({ status: 'error' });
      });
    return () => controller.abort();
  }, []);

  return (
    <section
      className="container home-section desktop-downloads"
      id="desktop-downloads"
      aria-labelledby="desktop-downloads-title"
    >
      <div className="home-section-heading">
        <h2 id="desktop-downloads-title">Download ODE Desktop</h2>
        <p>Manage and synchronize your field data on your computer.</p>
      </div>
      <div className="home-grid home-grid-2">
        <div className="home-card">
          <h3>Windows</h3>
          <p>
            For x64 and ARM64 PCs. The official web installer installs the
            Store version and supports automatic updates.
          </p>
          <a className="button button-dark" href={WINDOWS_DESKTOP_INSTALLER}>
            Download for Windows
          </a>
        </div>
        <div className="home-card">
          <h3>macOS</h3>
          <p>One universal installer for Apple silicon and Intel Macs.</p>
          {mac.status === 'ready' ? (
            <a
              className="button button-dark"
              href={mac.asset.browser_download_url}
            >
              Download for Mac
            </a>
          ) : (
            <p role="status">
              {mac.status === 'loading'
                ? 'Checking for a notarized Mac installer…'
                : mac.status === 'error'
                  ? 'Unable to check the Mac download.'
                  : 'A notarized installer is not available for the latest stable release yet.'}
            </p>
          )}
          <a className="inline-link" href={`${DOWNLOADS}#ode-desktop`}>
            Installation and alternative downloads
          </a>
        </div>
      </div>
    </section>
  );
}
