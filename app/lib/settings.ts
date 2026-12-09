// lib/settings.ts

export interface HeaderSettings {
	logo: string,
	logo_alt: string,
	title: string,
}
export interface SiteSettings {
	header: HeaderSettings,
	footer: {
		title: string;
		description: string;
		logo: string,
		logo_alt: string,
		phone: string,
		address: string
	},
	mainpage: {
		title: string;
		subtitle: string;
	}
}

const FALLBACK_SETTINGS: SiteSettings = {
  	header: {
		title: 'کاکتوس',
		logo: `/images/logo/logo-green-400.webp`,
		logo_alt: 'Kaktoos Seir logo'
	},
	footer: {
		logo: `/images/logo/logo-green-400.webp`,
		logo_alt: 'Kaktoos Seir logo',
		phone: 'نامشخص',
		address: 'نامشخص'
	},
	mainpage: {
		title: 'عنوان',
		subtitle: 'زیرعنوان'
	}
};

export async function getSiteSettings(): Promise<SiteSettings> {
	const baseUrl = `${process.env.SERVICE_API}/api`;

	try {
		const res = await fetch(`${baseUrl}/settings`, {
			// next: { tags: ['site-settings2'], revalidate: 60 },
		});

		if (!res.ok) return FALLBACK_SETTINGS;
		return res.json();
	} catch {
		return FALLBACK_SETTINGS;
	}
}