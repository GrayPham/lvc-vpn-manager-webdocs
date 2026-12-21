// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { SUPPORT_LINK, toStarlightSidebar } from './src/data/navigation.mjs';

// Tên miền chính của trang (gắn ở Worker → Settings → Domains & Routes).
const SITE = 'https://vpndocs.lvcmedia.vn';

// Google Analytics (GA4) của vpndocs.lvcmedia.vn.
const GA_ID = 'G-CCTRBRMPT6';

export default defineConfig({
	site: SITE,
	integrations: [
		starlight({
			title: 'Manager VPN',
			description: 'Hướng dẫn sử dụng Manager VPN: biến tài khoản VPN bạn đang có thành nhiều proxy IPv4 riêng, IP tĩnh hoặc IP xoay, dùng cho trình duyệt và tool.',
			logo: { src: './src/assets/logo.png', alt: 'Manager VPN' },
			favicon: '/favicon.png',
			// Google tag (gtag.js), có trên mọi trang.
			head: [
				{ tag: 'script', attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}` } },
				{
					tag: 'script',
					content: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
				},
			],
			defaultLocale: 'root',
			// Tiếng Việt ở gốc (/…), tiếng Anh dưới /en/….
			locales: {
				root: { label: 'Tiếng Việt', lang: 'vi' },
				en: { label: 'English', lang: 'en' },
			},
			customCss: ['./src/styles/custom.css'],
			components: {
				// Sidebar xanh có icon — mục lục ở src/data/navigation.mjs.
				Sidebar: './src/components/overrides/Sidebar.astro',
				// Nút icon sáng/tối và nút VI | EN thay cho hai ô chọn bị cắt chữ.
				ThemeSelect: './src/components/overrides/ThemeSelect.astro',
				LanguageSelect: './src/components/overrides/LanguageSelect.astro',
			},
			social: [{ icon: 'comment-alt', label: 'Nhóm Zalo hỗ trợ', href: SUPPORT_LINK }],
			lastUpdated: false,
			pagination: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			// Chỉ dùng cho nút Trang trước / Trang sau; sidebar tự vẽ ở trên.
			sidebar: toStarlightSidebar(),
		}),
	],
});
