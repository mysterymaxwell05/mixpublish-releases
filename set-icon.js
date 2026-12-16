// Sets the MixPublish icon and version info on the Windows exe (used by the build workflow).
const ResEdit = require('resedit'); const fs = require('fs');
const [exePath, icoPath, version] = process.argv.slice(2);
const exe = ResEdit.NtExecutable.from(fs.readFileSync(exePath), { ignoreCert: true });
const res = ResEdit.NtExecutableResource.from(exe);
const ico = ResEdit.Data.IconFile.from(fs.readFileSync(icoPath));
const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
const gid = groups.length ? groups[0].id : 1, lang = groups.length ? groups[0].lang : 1033;
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, gid, lang, ico.icons.map(i => i.data));
const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
if (vi) {
  const [a, b, c] = (version || '1.0.0').split('.').map(Number);
  vi.setStringValues({ lang: 1033, codepage: 1200 }, { ProductName: 'MixPublish', FileDescription: 'MixPublish', CompanyName: 'SecretSea', OriginalFilename: 'MixPublish.exe', InternalName: 'MixPublish', ProductVersion: version, FileVersion: version });
  vi.setFileVersion(a, b, c, 0, 1033); vi.setProductVersion(a, b, c, 0, 1033);
  vi.outputToResourceEntries(res.entries);
}
res.outputResource(exe);
fs.writeFileSync(exePath, Buffer.from(exe.generate()));
console.log('icon and version set');
