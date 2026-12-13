export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface ProfileHighlight {
  readonly label: string;
  readonly value: string;
}

export interface Profile {
  readonly fullName: string;
  readonly role: string;
  readonly location: string;
  readonly availability: {
    readonly isAvailable: boolean;
    readonly statusText: string;
  };
  readonly headline: string;
  readonly subheadline: string;
  readonly bio: readonly string[];
  readonly email: string;
  readonly photo: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
  readonly resumePath: string;
  readonly socials: readonly SocialLink[];
  readonly highlights: readonly ProfileHighlight[];
}
