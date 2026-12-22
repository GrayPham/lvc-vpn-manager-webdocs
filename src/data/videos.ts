/**
 * DANH SÁCH VIDEO HƯỚNG DẪN — chỉ cần sửa file này để thay video.
 *
 * Cách thay: dán link YouTube vào ô `url` (giữa hai dấu nháy '').
 * Dán kiểu nào cũng được:
 *   'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
 *   'https://youtu.be/dQw4w9WgXcQ'
 *   'https://www.youtube.com/shorts/dQw4w9WgXcQ'
 *   'dQw4w9WgXcQ'
 * Để trống '' thì trang hiện khung "Video hướng dẫn đang được cập nhật".
 *
 * `title` là dòng chú thích dưới video (tiếng Việt), `en` là bản tiếng Anh. Đừng đổi tên mã bên trái
 * (ví dụ `bat-dau-cai-dat`): các trang tài liệu gọi video bằng mã đó.
 */
export const videos = {
	"intro": { url: '', title: "Giới thiệu Manager VPN", en: "Introducing Manager VPN" },
	"bat-dau-cai-dat": { url: '', title: "Cài đặt Manager VPN và mở lần đầu", en: "Installing Manager VPN and first launch" },
	"bat-dau-dang-nhap": { url: '', title: "Đăng nhập tài khoản và kích hoạt License Key", en: "Signing in and activating your License Key" },
	"bat-dau-cua-so-chinh": { url: '', title: "Tour cửa sổ chính của Manager VPN", en: "Tour of the Manager VPN main window" },
	"bat-dau-nhanh": { url: '', title: "Tạo proxy IP tĩnh đầu tiên trong 5 phút", en: "Your first static IP proxy in 5 minutes" },
	"bat-dau-cap-nhat": { url: '', title: "Cập nhật Manager VPN lên bản mới", en: "Updating Manager VPN to a new version" },
	"ip-tinh-tong-quan": { url: '', title: "Tổng quan tab IP tĩnh", en: "Static IP tab overview" },
	"ip-tinh-theo-nuoc": { url: '', title: "Tạo proxy theo nước với nhiều nhà VPN", en: "Creating proxies by country across providers" },
	"ip-tinh-nordvpn": { url: 'https://youtu.be/emdOlm4JyAA', title: "Tạo proxy NordVPN", en: "Creating NordVPN proxies" },
	"ip-tinh-surfshark": { url: '', title: "Tạo proxy Surfshark", en: "Creating Surfshark proxies" },
	"ip-tinh-expressvpn": { url: 'https://youtu.be/KeUNhjX6VtE', title: "Tạo proxy IP tĩnh ExpressVPN", en: "Creating static ExpressVPN proxies" },
	"ip-tinh-hma": { url: 'https://youtu.be/aPgyvjaFhuM', title: "Tạo proxy HMA VPN", en: "Creating HMA VPN proxies" },
	"ip-tinh-urban": { url: 'https://youtu.be/r-a7Y188GWc', title: "Tạo proxy Urban VPN miễn phí", en: "Creating free Urban VPN proxies" },
	"ip-tinh-firefox": { url: 'https://youtu.be/Gn1hqPcpDec', title: "Tạo proxy Firefox VPN", en: "Creating Firefox VPN proxies" },
	"ip-tinh-popvpn": { url: 'https://youtu.be/jqVIs04fGmE', title: "Tạo proxy PopVPN", en: "Creating PopVPN proxies" },
	"ip-tinh-gio": { url: '', title: "Giỏ tạo proxy, user và mật khẩu, nhóm", en: "The proxy cart, logins and groups" },
	"quan-ly-danh-sach": { url: '', title: "Đọc danh sách proxy và trạng thái", en: "Reading the proxy list and statuses" },
	"quan-ly-dung-proxy": { url: 'https://youtu.be/_scwa3d8Wfk', title: "Copy proxy và dán vào trình duyệt, tool", en: "Copying a proxy into a browser or tool" },
	"quan-ly-thao-tac": { url: '', title: "Kiểm, đổi IP, sửa và xóa proxy", en: "Checking, changing IP, editing and deleting proxies" },
	"quan-ly-nhom": { url: '', title: "Chia proxy theo nhóm", en: "Organising proxies into groups" },
	"quan-ly-cong-chung": { url: '', title: "Cổng chung: một proxy, nhiều IP", en: "Shared port: one proxy, many IPs" },
	"quan-ly-mang-lan": { url: '', title: "Dùng proxy từ máy khác trong mạng LAN", en: "Using proxies from other computers on the LAN" },
	"quan-ly-nhat-ky": { url: '', title: "Xem nhật ký và đo tốc độ proxy", en: "Viewing logs and testing proxy speed" },
	"ip-xoay-expressvpn": { url: 'https://youtu.be/IM4H1AEjp_8', title: "IP xoay với app ExpressVPN", en: "Rotating IP with the ExpressVPN app" },
	"ip-xoay-giu-ip": { url: '', title: "Giữ IP cố định cho proxy xoay", en: "Keeping a fixed IP for a rotating proxy" },
	"cong-cu-kiem-tra-ip": { url: 'https://youtu.be/_scwa3d8Wfk', title: "Kiểm tra IP và tra cứu proxy", en: "Checking IPs and looking up proxies" },
	"cong-cu-cai-dat": { url: '', title: "Các mục trong Cài đặt", en: "Everything in Settings" },
	"cong-cu-api": { url: '', title: "Gọi API cục bộ của Manager VPN", en: "Calling the Manager VPN local API" },
} satisfies Record<string, { url: string; title: string; en: string }>;
