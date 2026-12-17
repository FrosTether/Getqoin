export function GetQoin() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <p className="mono-tight text-lamp">FINUX / QOIN · DEVELOPMENT</p>
      <h1 className="my-5 text-4xl font-bold">Get Qoin</h1>
      <p>No verified packages are available. Mainnet is blocked. The studio creates local audio receipts and pays no currency.</p>
      <a className="my-6 inline-block underline" href="https://qoin.finux.tech/#studio">Open QoinWave Studio</a>
      <h2 className="section">Planned software</h2>
      <ul className="my-4 space-y-3">
        <li><strong>Qoin.me</strong> · Desktop wallet based on WOWlet</li>
        <li><strong>My.Qoin</strong> · Android wallet only</li>
        <li><strong>Qoin CLI</strong> · Command line access to the shared wallet</li>
        <li><strong>QoinWeaver</strong> · Opt-in mining application based on WOWRig</li>
        <li><strong>Ice Lynx</strong> · Public, read-only explorer</li>
      </ul>
      <h2 className="section">Release policy</h2>
      <p>Only signed, reproducible development builds qualify for listing. Check the signing fingerprint and artifact digest independently. Never enter a wallet seed or view key on a download page.</p>
      <p className="my-4">Legacy QNR balances and keys do not migrate into the new genesis. Preserve your old backups.</p>
      <a className="underline" href="https://github.com/FrosTether/qoin/tree/native-qoin-resonance">Review the Qoin-core proposal</a>
    </main>
  );
}
