// Phase 1 i18n: EN / Simplified Chinese / Vietnamese.
// Language is stored in the `carnest-lang` cookie (and localStorage mirror),
// read on the server so pages render translated without a flash.
// Car names, prices, Google review quotes and seller descriptions stay original.

export const LANG_COOKIE = "carnest-lang";
export type Lang = "en" | "zh" | "vi";
export const LANGS: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
  { code: "vi", label: "Tiếng Việt" }
];

export function normalizeLang(value: string | undefined | null): Lang {
  return value === "zh" || value === "vi" ? value : "en";
}

const en = {
  navHome: "Home", navBrowse: "Browse Cars", navSold: "Sold Cars", navCommunity: "Community",
  navSell: "Sell Your Car", navAbout: "About Us", navHow: "How It Works", navFaq: "FAQ",
  navContact: "Contact Us", navLogin: "Login", navCreate: "Create account", navLogout: "Logout",
  navDashboard: "Dashboard", navInspections: "Inspections", navAccountSettings: "Account Settings",
  navMyVehicles: "My Vehicles", navSaved: "Saved Vehicles", navOffersOnMyCars: "Offers on My Cars",
  navMyOffers: "My Offers to Sellers",
  footerTerms: "Terms", footerPrivacy: "Privacy", footerDisclaimer: "Disclaimer",
  footerNote: "CarNest is a platform connecting private buyers and sellers. All transactions are conducted independently.",
  footerRights: "All rights reserved.",
  heroKicker: "Melbourne's trusted car marketplace",
  heroTitle: "Buy and sell cars with confidence",
  heroSub: "Verified listings, condition summaries and direct owner transactions. No fuss, no hidden costs.",
  browseCars: "Browse cars", sellYourCar: "Sell your car",
  chipAll: "All cars", chipSuv: "SUVs", chipEv: "Electric & hybrid", chipUnder40: "Under $40,000", chipSold: "Recently sold",
  onGoogle: "on Google", reviews: "reviews",
  featuredListing: "Featured listing",
  trustVerified: "CarNest Verified", trustCondition: "Vehicle Condition Summary",
  trustDirect: "Direct Owner Transactions", trustNoHidden: "No Hidden Costs",
  forSaleNow: "For sale now", featuredListings: "Featured listings", viewAllCars: "View all cars",
  soldWith: "Sold with CarNest", recentlySold: "Recently sold", viewSoldCars: "View sold cars", soldBadge: "Sold",
  googleReviews: "Google reviews", fromReviews: "From 52 reviews on Google",
  readAllReviews: "Read all reviews on Google", viaGoogle: "via Google",
  readyToSell: "Ready to sell your car?", listFree: "List your car for free today",
  listFreeSub: "Reach serious buyers with a listing experience built for trust, speed and direct owner conversations.",
  listMyCar: "List my car", quickEasy: "Quick. Easy. Effective.",
  invKicker: "Inventory", invTitle: "Discover listed vehicles",
  invSub1: "All vehicles are privately owned.",
  invSub2: "We help arrange the inspection. You deal directly with the owner if you proceed.",
  soldKicker: "Cars Sold Through CarNest", soldTitle: "Cars Sold Through CarNest",
  soldSub: "A selection of vehicles successfully sold through the CarNest platform."
};

const zh: typeof en = {
  navHome: "首页", navBrowse: "浏览车辆", navSold: "已售车辆", navCommunity: "社区",
  navSell: "卖车", navAbout: "关于我们", navHow: "如何运作", navFaq: "常见问题",
  navContact: "联系我们", navLogin: "登录", navCreate: "注册账号", navLogout: "退出登录",
  navDashboard: "控制台", navInspections: "验车", navAccountSettings: "账号设置",
  navMyVehicles: "我的车辆", navSaved: "收藏车辆", navOffersOnMyCars: "收到的出价",
  navMyOffers: "我的出价",
  footerTerms: "服务条款", footerPrivacy: "隐私政策", footerDisclaimer: "免责声明",
  footerNote: "CarNest 是连接私人买家与卖家的平台，所有交易均由双方独立完成。",
  footerRights: "版权所有。",
  heroKicker: "墨尔本值得信赖的汽车平台",
  heroTitle: "安心买车，放心卖车",
  heroSub: "车辆经核实上架，车况一目了然，与车主直接交易。简单直接，没有隐藏费用。",
  browseCars: "浏览车辆", sellYourCar: "我要卖车",
  chipAll: "全部车辆", chipSuv: "SUV", chipEv: "电车与混动", chipUnder40: "4万澳元以内", chipSold: "最近成交",
  onGoogle: "Google 评分", reviews: "条评价",
  featuredListing: "精选车辆",
  trustVerified: "CarNest 已核实", trustCondition: "车况报告",
  trustDirect: "与车主直接交易", trustNoHidden: "无隐藏费用",
  forSaleNow: "在售车辆", featuredListings: "精选在售", viewAllCars: "查看全部车辆",
  soldWith: "通过 CarNest 成交", recentlySold: "最近成交", viewSoldCars: "查看已售车辆", soldBadge: "已售",
  googleReviews: "Google 评价", fromReviews: "来自 Google 上的 52 条评价",
  readAllReviews: "在 Google 查看全部评价", viaGoogle: "来自 Google",
  readyToSell: "准备卖车了吗？", listFree: "今天免费上架您的爱车",
  listFreeSub: "触达认真买家，上架体验为信任、速度和与车主直接沟通而设计。",
  listMyCar: "上架我的车", quickEasy: "快速。简单。有效。",
  invKicker: "在售库存", invTitle: "浏览在售车辆",
  invSub1: "所有车辆均为私人车主所有。",
  invSub2: "我们协助安排验车，决定购买后您与车主直接交易。",
  soldKicker: "通过 CarNest 售出的车辆", soldTitle: "通过 CarNest 售出的车辆",
  soldSub: "精选通过 CarNest 平台成功售出的车辆。"
};

const vi: typeof en = {
  navHome: "Trang chủ", navBrowse: "Xem xe", navSold: "Xe đã bán", navCommunity: "Cộng đồng",
  navSell: "Bán xe của bạn", navAbout: "Về chúng tôi", navHow: "Cách hoạt động", navFaq: "Hỏi đáp",
  navContact: "Liên hệ", navLogin: "Đăng nhập", navCreate: "Tạo tài khoản", navLogout: "Đăng xuất",
  navDashboard: "Bảng điều khiển", navInspections: "Kiểm tra xe", navAccountSettings: "Cài đặt tài khoản",
  navMyVehicles: "Xe của tôi", navSaved: "Xe đã lưu", navOffersOnMyCars: "Đề nghị cho xe của tôi",
  navMyOffers: "Đề nghị của tôi",
  footerTerms: "Điều khoản", footerPrivacy: "Quyền riêng tư", footerDisclaimer: "Miễn trừ trách nhiệm",
  footerNote: "CarNest là nền tảng kết nối người mua và người bán tư nhân. Mọi giao dịch đều được thực hiện độc lập.",
  footerRights: "Bảo lưu mọi quyền.",
  heroKicker: "Chợ xe đáng tin cậy tại Melbourne",
  heroTitle: "Mua và bán xe an tâm",
  heroSub: "Tin đăng đã xác minh, tóm tắt tình trạng xe và giao dịch trực tiếp với chủ xe. Đơn giản, không phí ẩn.",
  browseCars: "Xem xe", sellYourCar: "Bán xe của bạn",
  chipAll: "Tất cả xe", chipSuv: "SUV", chipEv: "Xe điện & hybrid", chipUnder40: "Dưới $40,000", chipSold: "Mới bán",
  onGoogle: "trên Google", reviews: "đánh giá",
  featuredListing: "Xe nổi bật",
  trustVerified: "CarNest đã xác minh", trustCondition: "Tóm tắt tình trạng xe",
  trustDirect: "Giao dịch trực tiếp với chủ xe", trustNoHidden: "Không phí ẩn",
  forSaleNow: "Đang bán", featuredListings: "Xe đang bán nổi bật", viewAllCars: "Xem tất cả xe",
  soldWith: "Đã bán qua CarNest", recentlySold: "Mới bán gần đây", viewSoldCars: "Xem xe đã bán", soldBadge: "Đã bán",
  googleReviews: "Đánh giá Google", fromReviews: "Từ 52 đánh giá trên Google",
  readAllReviews: "Đọc tất cả đánh giá trên Google", viaGoogle: "qua Google",
  readyToSell: "Bạn muốn bán xe?", listFree: "Đăng bán xe miễn phí ngay hôm nay",
  listFreeSub: "Tiếp cận người mua nghiêm túc với trải nghiệm đăng tin nhanh, đáng tin và trao đổi trực tiếp.",
  listMyCar: "Đăng bán xe của tôi", quickEasy: "Nhanh. Dễ. Hiệu quả.",
  invKicker: "Xe đang bán", invTitle: "Khám phá xe đang bán",
  invSub1: "Tất cả xe đều thuộc sở hữu tư nhân.",
  invSub2: "Chúng tôi hỗ trợ sắp xếp kiểm tra xe. Bạn giao dịch trực tiếp với chủ xe nếu quyết định mua.",
  soldKicker: "Xe đã bán qua CarNest", soldTitle: "Xe đã bán qua CarNest",
  soldSub: "Một số xe đã bán thành công qua nền tảng CarNest."
};

export type Dict = typeof en;
export const DICTIONARIES: Record<Lang, Dict> = { en, zh, vi };
export function getDict(lang: Lang): Dict {
  return DICTIONARIES[lang];
}
