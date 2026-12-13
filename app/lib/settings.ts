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
		specialoffer: {
			title: string|null;
			tour_id: string|null
		}
	}
}

const FALLBACK_SETTINGS: SiteSettings = {
  	header: {
		title: 'کاکتوس',
		logo: `/images/logo/logo-green-400.webp`,
		logo_alt: 'Kaktoos Seir logo'
	},
	footer: {
		title: 'کاکتوس',
		description: '',
		logo: `/images/logo/logo-green-400.webp`,
		logo_alt: 'Kaktoos Seir logo',
		phone: 'نامشخص',
		address: 'نامشخص'
	},
	mainpage: {
		title: 'عنوان',
		subtitle: 'زیرعنوان',
		specialoffer: {
			title: 'پیشنهاد ویژه',
			tour_id: null
		}
	}
};

export async function getSiteSettings(): Promise<SiteSettings> {
	const baseUrl = `${process.env.SERVICE_API}/api`;

	try {
		const res = await fetch(`${baseUrl}/settings`, {
			signal: AbortSignal.timeout(3000),
			// next: { tags: ['site-settings2'], revalidate: 60 },
		});

		if (!res.ok) return FALLBACK_SETTINGS;
		return res.json();
	} catch {
		return FALLBACK_SETTINGS;
	}
}