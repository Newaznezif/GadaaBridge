import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default function PrivacyPage() {
  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/" className="workspace-back"><ArrowLeft size={14}/> Gadaa Bridge home</Link><SitePreferencesControls/></div>
    <section className="workspace-panel privacy-panel">
      <span className="workspace-kicker">DATA PROTECTION & SAFEGUARDING</span>
      <h1>Privacy and participant information.</h1>
      <p className="privacy-updated">Gadaa Bridge · UnityWorks Digital · Draft notice</p>
      <p>Gadaa Bridge is designed to connect institutions and young people through dialogue, workshops, campaigns and community activities. This draft notice explains the information the platform is designed to collect and how it should be handled. It must be reviewed and formally approved by the project operator before live participant registration begins.</p>
      <h2>Information collected</h2>
      <p>Depending on the service used, the platform may collect account details, contact information, institution or district, age band, areas of interest, registration status, activity attendance, feedback and institutional service inquiries. It is designed not to request a full date of birth for youth registration.</p>
      <h2>Why information is used</h2>
      <ul><li>To create and manage platform accounts.</li><li>To assess participation requests and communicate about relevant activities.</li><li>To organize workshops, dialogue sessions and campaign activities.</li><li>To evaluate programme delivery through attendance and feedback.</li><li>To respond to institutional service inquiries and manage partnerships.</li></ul>
      <h2>Participation and media consent</h2>
      <p>Participation consent and permission to use photographs, recordings or personal stories are separate. Media consent is optional and must not determine eligibility for programme participation. For participants under 18, parent or legal guardian permission is required before registration is accepted.</p>
      <h2>Access and safeguards</h2>
      <p>Platform access is role-based. Participant information is restricted to the participant and authorized programme staff. Finance records are restricted to finance and administrator roles. Public visitors can submit an institutional inquiry but cannot browse participant records.</p>
      <h2>Retention and contact</h2>
      <p>The project operator must define a retention period, secure deletion process, incident-response contact and process for access or correction requests before collecting live data. Do not submit sensitive personal information through the public inquiry form.</p>
      <div className="privacy-draft"><ShieldCheck/><p><b>Implementation note:</b> This is a project privacy draft, not legal advice or a final approved privacy policy. The project operator should confirm the responsible legal entity, contact details, applicable requirements and retention schedule before launch.</p></div>
    </section>
  </div></main>;
}
