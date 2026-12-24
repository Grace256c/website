export type ReleaseAsset = {
  name: string;
  browser_download_url: string;
};

type Release = {
  tag_name: string;
  assets: ReleaseAsset[];
  draft?: boolean;
  prerelease?: boolean;
};

// Only the isolated signing job emits this filename after notarization,
// stapling and Gatekeeper checks. Never promote an ad-hoc DMG to this link.
export function notarizedMacDownload(
  release: Release | null,
): ReleaseAsset | undefined {
  if (
    !release ||
    release.draft ||
    release.prerelease ||
    !/^v\d+\.\d+\.\d+$/.test(release.tag_name) ||
    !Array.isArray(release.assets)
  ) {
    return undefined;
  }

  const name = `ode-desktop-darwin-universal-${release.tag_name.slice(1)}-notarized.dmg`;
  const url = `https://github.com/OpenDataEnsemble/ode/releases/download/${release.tag_name}/${name}`;
  return release.assets.find(
    (asset) => asset.name === name && asset.browser_download_url === url,
  );
}
