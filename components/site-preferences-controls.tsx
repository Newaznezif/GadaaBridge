'use client';

import { Languages, Moon, Sun } from 'lucide-react';
import { useSitePreferences } from '@/components/site-preferences';

export function SitePreferencesControls(){
 const {language,setLanguage,theme,toggleTheme}=useSitePreferences();
 return <div className="nav-tools subpage-tools"><label className="language-control"><Languages size={15}/><select aria-label="Choose language" value={language} onChange={e=>setLanguage(e.target.value as 'en'|'om'|'am')}><option value="en">English</option><option value="om">Afaan Oromoo</option><option value="am">አማርኛ</option></select></label><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme==='light'?'Switch to dark mode':'Switch to light mode'} title={theme==='light'?'Dark mode':'Light mode'}>{theme==='light'?<Moon size={17}/>:<Sun size={17}/>}</button></div>;
}
