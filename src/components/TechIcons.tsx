// Inline SVG brand icons — no external package needed

export const AwsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M72.4 155.8c-.8 0-1.4-.3-1.8-.8-.4-.5-.5-1.2-.3-2.1l18.6-68.4c.4-1.4 1.4-2.1 3-2.1h11.6c1.6 0 2.6.7 3 2.1l11.4 42 11.4-42c.4-1.4 1.4-2.1 3-2.1h10.8c1.6 0 2.6.7 3 2.1l11.6 42.4 11.6-42.4c.4-1.4 1.4-2.1 3-2.1h11c1.6 0 2.4.7 2.6 2.1.2.6 0 1.3-.4 2.1l-18.8 68.4c-.4 1.4-1.4 2.1-3 2.1h-11.4c-1.6 0-2.6-.7-3-2.1l-11.6-43.2-11.4 43.2c-.4 1.4-1.4 2.1-3 2.1H72.4z" fill="#FF9900"/>
    <path d="M197.2 176.6c-14.8 10.8-36.2 16.6-54.6 16.6-25.8 0-49-9.6-66.6-25.4-1.4-1.2-.2-2.8 1.6-1.9 19 11.2 42.4 17.8 66.6 17.8 16.4 0 34.4-3.4 50.8-10.4 2.5-1 4.6 1.6 2.2 3.3z" fill="#FF9900"/>
    <path d="M203.4 169.4c-1.8-2.4-12.2-1.2-16.8-.6-1.4.2-1.6-1-.4-1.8 8.2-5.8 21.8-4.2 23.4-2.2 1.6 2-.4 15.6-8.2 22.2-1.2 1-2.4.4-1.8-.8 1.8-4.4 5.6-14.4 3.8-16.8z" fill="#FF9900"/>
  </svg>
);

export const KubernetesIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#326CE5"/>
    <path d="M128 40l-8 4v16l8 4 8-4V44l-8-4zm0 152l-8 4v16l8 4 8-4v-16l-8-4zM44 84l-4 8 8 14 9-1 5-8-8-14-10 1zm168 0l-10-1-8 14 5 8 9 1 8-14-4-8zM44 172l10 1 8-14-5-8-9-1-8 14 4 8zm168 0l4-8-8-14-9 1-5 8 8 14 10-1z" fill="white" opacity="0.9"/>
    <circle cx="128" cy="128" r="24" fill="white"/>
    <circle cx="128" cy="128" r="14" fill="#326CE5"/>
  </svg>
);

export const TerraformIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 290" xmlns="http://www.w3.org/2000/svg">
    <path d="M145.9 0l77.6 44.9v89.8l-77.6-44.9V0z" fill="#7B42BC"/>
    <path d="M32.5 51.8l77.6 44.9v89.8L32.5 141.6V51.8z" fill="#4040B2"/>
    <path d="M145.9 156.8l77.6-44.9v89.8l-77.6 44.9v-89.8z" fill="#7B42BC"/>
    <path d="M32.5 200.4l77.6 44.9V290L32.5 245.3v-44.9z" fill="#4040B2"/>
  </svg>
);

export const DockerIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 190" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 96.2c-1.6-1.2-10.6-7.2-30.4-7.2-5.2 0-10.4.4-15.6 1.4-3.8-26-25.6-38.6-26.6-39.2l-5.2-3-3.4 5c-4.4 6.6-7.4 14-9 21.8-3.4 14.2-1.4 27.6 5.6 39-8.2 4.6-21.4 5.6-24 5.8H8.4C3.8 120 0 123.8 0 128.4c-.2 16.4 2.6 32.6 8.8 47.8 7.2 17.6 18 30.4 32 37.8 15.8 8.2 41.4 12.8 70.4 12.8 13.2 0 26.4-1.2 39.4-3.4 18-3.2 35.4-9.6 51.2-19 13.2-8 25-18.6 34.4-31h2.6c16.4 0 26.6-6.6 32.2-12.2 3.8-3.6 6.6-7.8 8.4-12.4l1.2-3.4-4-2.2z" fill="#2496ED"/>
    <path d="M40 100H20V80h20v20zm26 0H46V80h20v20zm26 0H72V80h20v20zm26 0H98V80h20v20zm26 0h-20V80h20v20zm0-26h-20V54h20v20zm-26 0H98V54h20v20zm-26 0H72V54h20v20zm-26 0H46V54h20v20z" fill="white"/>
  </svg>
);

export const JenkinsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#D33833"/>
    <circle cx="128" cy="96" r="52" fill="#F5F5F5"/>
    <circle cx="128" cy="96" r="36" fill="#335061"/>
    <path d="M90 152c0 0 10 32 38 32s38-32 38-32H90z" fill="#F5F5F5"/>
    <circle cx="110" cy="88" r="8" fill="white"/>
    <circle cx="146" cy="88" r="8" fill="white"/>
    <circle cx="113" cy="90" r="4" fill="#335061"/>
    <circle cx="149" cy="90" r="4" fill="#335061"/>
  </svg>
);

export const ArgoCDIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#EF7B4D"/>
    <circle cx="128" cy="128" r="60" fill="white" opacity="0.2"/>
    <path d="M128 68l16 32h32l-26 20 10 34-32-22-32 22 10-34-26-20h32l16-32z" fill="white"/>
  </svg>
);

export const GithubActionsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#2088FF"/>
    <path d="M128 60c-37.6 0-68 30.4-68 68 0 30 19.4 55.6 46.4 64.8-1.2-10.2-2.4-26 .4-37.2.8-3.4 5.4-22.6 5.4-22.6s-1.4-2.8-1.4-6.8c0-6.4 3.6-11.2 8.2-11.2 3.8 0 5.6 2.8 5.6 6.2 0 3.8-2.4 9.6-3.6 14.8-1 6.2 2 11.4 8.2 11.4 9.8 0 17.4-10.4 17.4-25.2 0-13.2-9.4-22.4-22.8-22.4-15.6 0-24.6 11.6-24.6 23.6 0 4.6 1.8 9.6 4 12.4.4.6.5 1 .4 1.6-.4 1.6-1.4 6.2-1.6 7-.2.8-.8 1.2-1.6.8-7.2-3.4-11.8-14.2-11.8-22.8 0-18.6 13.4-35.6 38.8-35.6 20.4 0 36.2 14.4 36.2 33.8 0 20.2-12.6 36.4-30.2 36.4-5.8 0-11.4-3-13.4-6.6l-3.6 13.8c-1.4 5.2-5 11.6-7.4 15.6 5.6 1.8 11.4 2.6 17.4 2.6 37.6 0 68-30.4 68-68s-30.4-68-68-68z" fill="white"/>
  </svg>
);

export const PrometheusIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#E6522C"/>
    <circle cx="128" cy="128" r="40" fill="none" stroke="white" strokeWidth="12"/>
    <line x1="128" y1="68" x2="128" y2="88" stroke="white" strokeWidth="12" strokeLinecap="round"/>
    <line x1="128" y1="168" x2="128" y2="188" stroke="white" strokeWidth="12" strokeLinecap="round"/>
    <line x1="68" y1="128" x2="88" y2="128" stroke="white" strokeWidth="12" strokeLinecap="round"/>
    <line x1="168" y1="128" x2="188" y2="128" stroke="white" strokeWidth="12" strokeLinecap="round"/>
    <circle cx="128" cy="128" r="14" fill="white"/>
  </svg>
);

export const GrafanaIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#F46800"/>
    <path d="M80 168V88l48 40 48-40v80" fill="none" stroke="white" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="80" cy="168" r="12" fill="white"/>
    <circle cx="176" cy="168" r="12" fill="white"/>
    <circle cx="128" cy="128" r="12" fill="white"/>
  </svg>
);

export const AnsibleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#1A1918"/>
    <path d="M128 48c-44.2 0-80 35.8-80 80s35.8 80 80 80 80-35.8 80-80-35.8-80-80-80zm32.6 114.4l-42.4-55.6v55.6H102V94h14l41.6 54.4V94h16v68.4h-13z" fill="white"/>
  </svg>
);

export const SonarQubeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" fill="#4E9BCD"/>
    <path d="M80 176c0-32 32-64 80-96" fill="none" stroke="white" strokeWidth="20" strokeLinecap="round"/>
    <path d="M64 144c0-28 28-56 80-88" fill="none" stroke="white" strokeWidth="12" strokeLinecap="round" opacity="0.6"/>
    <path d="M96 192c0-24 24-48 80-80" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" opacity="0.4"/>
  </svg>
);
