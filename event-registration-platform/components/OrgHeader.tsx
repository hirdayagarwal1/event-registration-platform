// Change the name here; it is used across the whole app.
export const ORG_NAME = "Your Organisation Name";

export default function OrgHeader() {
  return (
    <header className="org-header">
      <img src="/logo.png" alt={`${ORG_NAME} logo`} />
      <div><b>{ORG_NAME}</b><br /><span>Event Registration Portal</span></div>
    </header>
  );
}
