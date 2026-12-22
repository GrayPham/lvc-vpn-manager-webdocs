/**
 * MỤC LỤC SIDEBAR — sửa ở đây để thêm, bớt, đổi thứ tự các bài.
 *
 * Mỗi nhóm có `title` (chữ in hoa nhỏ trên sidebar) và `items`.
 * Một mục là { label, en, link, icon } hoặc một nhóm gập/mở:
 * { label, en, icon, children: [{ label, en, link }, …] }.
 *
 * - `label`: tên tiếng Việt; `en`: tên tiếng Anh (trang /en/…).
 * - `link`: đường dẫn bản tiếng Việt; bản tiếng Anh tự thêm /en ở đầu.
 * - `icon`: tên icon có sẵn của Starlight,
 *   xem https://starlight.astro.build/reference/icons/
 *
 * File này dùng cho CẢ sidebar lẫn nút "Trang trước / Trang sau" cuối bài,
 * nên thứ tự ở đây cũng là thứ tự đọc.
 */
export const navigation = [
	{
		title: 'Bắt đầu',
		en: 'Getting started',
		items: [
			{ label: 'Giới thiệu', en: 'Introduction', link: '/', icon: 'star' },
			{ label: 'Cài đặt tool', en: 'Install the tool', link: '/bat-dau/cai-dat/', icon: 'laptop' },
			{ label: 'Đăng nhập bản quyền', en: 'License sign-in', link: '/bat-dau/dang-nhap/', icon: 'padlock' },
			{ label: 'Tour cửa sổ chính', en: 'Main window tour', link: '/bat-dau/cua-so-chinh/', icon: 'puzzle' },
			{ label: 'Tạo proxy đầu tiên', en: 'Your first proxy', link: '/bat-dau/bat-dau-nhanh/', icon: 'rocket' },
			{ label: 'Cập nhật tool', en: 'Update the tool', link: '/bat-dau/cap-nhat/', icon: 'cloud-download' },
		],
	},
	{
		title: 'Tạo proxy IP tĩnh',
		en: 'Static IP proxies',
		items: [
			{ label: 'Tổng quan IP tĩnh', en: 'Static IP overview', link: '/ip-tinh/tong-quan/', icon: 'information' },
			{ label: 'Tạo theo nước', en: 'Create by country', link: '/ip-tinh/theo-nuoc/', icon: 'translate' },
			{
				label: 'Hướng dẫn Tạo proxy',
				en: 'Proxy creation guides',
				icon: 'seti:config',
				children: [
					{ label: 'NordVPN', en: 'NordVPN', link: '/ip-tinh/nordvpn/' },
					{ label: 'Surfshark', en: 'Surfshark', link: '/ip-tinh/surfshark/' },
					{ label: 'ExpressVPN', en: 'ExpressVPN', link: '/ip-tinh/expressvpn/' },
					{ label: 'HMA VPN', en: 'HMA VPN', link: '/ip-tinh/hma-vpn/' },
					{ label: 'Urban VPN', en: 'Urban VPN', link: '/ip-tinh/urban-vpn/' },
					{ label: 'Firefox VPN', en: 'Firefox VPN', link: '/ip-tinh/firefox-vpn/' },
					{ label: 'PopVPN', en: 'PopVPN', link: '/ip-tinh/popvpn/' },
				],
			},
			{ label: 'Giỏ tạo proxy và tài khoản', en: 'Proxy cart and logins', link: '/ip-tinh/gio-tao-proxy/', icon: 'add-document' },
		],
	},
	{
		title: 'Quản lý proxy',
		en: 'Manage proxies',
		items: [
			{ label: 'Danh sách và trạng thái', en: 'List and status', link: '/quan-ly/danh-sach/', icon: 'list-format' },
			{ label: 'Copy và dùng proxy', en: 'Copy and use a proxy', link: '/quan-ly/dung-proxy/', icon: 'external' },
			{ label: 'Kiểm, đổi IP, sửa, xóa', en: 'Check, change IP, edit, delete', link: '/quan-ly/thao-tac/', icon: 'pencil' },
			{ label: 'Nhóm proxy', en: 'Proxy groups', link: '/quan-ly/nhom/', icon: 'document' },
			{ label: 'Cổng chung', en: 'Shared port', link: '/quan-ly/cong-chung/', icon: 'random' },
			{ label: 'Mở mạng LAN', en: 'LAN access', link: '/quan-ly/mang-lan/', icon: 'laptop' },
			{ label: 'Nhật ký và đo tốc độ', en: 'Logs and speed test', link: '/quan-ly/nhat-ky/', icon: 'magnifier' },
		],
	},
	{
		title: 'IP xoay',
		en: 'Rotating IP',
		items: [
			{ label: 'IP xoay với ExpressVPN', en: 'Rotating IP with ExpressVPN', link: '/ip-xoay/expressvpn/', icon: 'random' },
			{ label: 'Giữ IP cố định', en: 'Keep a fixed IP', link: '/ip-xoay/giu-ip-co-dinh/', icon: 'padlock' },
		],
	},
	{
		title: 'Công cụ và cài đặt',
		en: 'Tools and settings',
		items: [
			{ label: 'Kiểm tra IP', en: 'IP check', link: '/cong-cu/kiem-tra-ip/', icon: 'magnifier' },
			{ label: 'Cài đặt', en: 'Settings', link: '/cong-cu/cai-dat/', icon: 'setting' },
			{ label: 'API cục bộ', en: 'Local API', link: '/cong-cu/api-cuc-bo/', icon: 'seti:json' },
		],
	},
	{
		title: 'Hỗ trợ',
		en: 'Support',
		items: [
			{ label: 'Lỗi thường gặp', en: 'Common problems', link: '/ho-tro/loi-thuong-gap/', icon: 'warning' },
			{ label: 'Liên hệ hỗ trợ', en: 'Contact support', link: '/ho-tro/lien-he/', icon: 'comment-alt' },
		],
	},
];

/** Đường dẫn của một bài theo ngôn ngữ ('en' thêm /en ở đầu). */
export function localizedLink(link, locale) {
	return locale === 'en' ? `/en${link}` : link;
}

/** '/bat-dau/cai-dat/' -> 'bat-dau/cai-dat', '/' -> 'index' (slug của Starlight). */
const toSlug = (link) => link.replace(/^\/|\/$/g, '') || 'index';

/**
 * Cùng mục lục, đổi sang dạng `sidebar` của Starlight — chỉ dùng cho nút
 * Trang trước / Trang sau. Dùng `slug` để Starlight tự trỏ đúng bản ngôn ngữ.
 */
export function toStarlightSidebar(nav = navigation) {
	const entry = (item) => ({ slug: toSlug(item.link), label: item.label, translations: { en: item.en } });
	return nav.map((section) => ({
		label: section.title,
		translations: { en: section.en },
		items: section.items.map((item) =>
			item.children
				? { label: item.label, translations: { en: item.en }, items: item.children.map(entry) }
				: entry(item),
		),
	}));
}


/** Nhóm Zalo hỗ trợ của Manager VPN (cùng link với nút Zalo trong tool). */
export const SUPPORT_LINK = 'https://zalo.me/g/lnkgug288';
