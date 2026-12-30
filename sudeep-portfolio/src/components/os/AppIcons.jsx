/**
 * AppIcons — SVG icon components for each app/file type.
 * Consistent 24×24 viewport, 1.6 stroke, round caps.
 */

const ICON_DEFAULTS = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function FilesIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M8 11h8M8 14h5" opacity=".5" />
    </svg>
  );
}

export function ProfileIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5" />
    </svg>
  );
}

export function WorkIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 8h18" />
      <circle cx="6" cy="6" r=".5" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="6" r=".5" fill="currentColor" stroke="none" />
      <path d="M7 12h6M7 15h10" opacity=".5" />
    </svg>
  );
}

export function ToolkitIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

export function EducationIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </svg>
  );
}

export function ExperienceIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <path d="M12 11v2" />
    </svg>
  );
}

export const JourneyIcon = EducationIcon;

export function ContactIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function TerminalIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l3 3-3 3" />
      <path d="M13 15h4" />
    </svg>
  );
}

export function ResumeIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6M9 17h4" opacity=".5" />
    </svg>
  );
}

export function SettingsIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.37 1.08H21a2 2 0 1 1 0 4h-.09c-.6.06-1.11.48-1.37 1.08z" />
    </svg>
  );
}

export function FolderIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

export function FileIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

export function PdfIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" />
      <path d="M14 2v6h6" />
      <text x="8" y="17" fontSize="6" fill="currentColor" stroke="none" fontWeight="700" fontFamily="sans-serif">PDF</text>
    </svg>
  );
}

export function ChevronLeftIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} width="16" height="16" {...props} aria-hidden="true">
      <path d="M15 19l-7-7 7-7" />
    </svg>
  );
}

export function ChevronRightIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} width="16" height="16" {...props} aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function HomeIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M9 21V14h6v7" />
    </svg>
  );
}

export function ExternalLinkIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} width="14" height="14" {...props} aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  );
}

export function GithubIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export function LinkedInIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MapPinIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...ICON_DEFAULTS} {...props} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

/** Maps appId to its icon component */
export const APP_ICONS = {
  files: FilesIcon,
  profile: ProfileIcon,
  work: WorkIcon,
  toolkit: ToolkitIcon,
  education: EducationIcon,
  experience: ExperienceIcon,
  journey: JourneyIcon,
  contact: ContactIcon,
  terminal: TerminalIcon,
  resume: ResumeIcon,
  settings: SettingsIcon,
};

/** Maps appId to human-readable titles */
export const APP_TITLES = {
  files: 'Files',
  profile: 'About Me',
  work: 'Projects',
  toolkit: 'Skills',
  education: 'Education',
  experience: 'Experience',
  journey: 'Education',
  contact: 'Contact.me',
  terminal: 'Terminal',
  resume: 'Resume',
  settings: 'Settings',
};
