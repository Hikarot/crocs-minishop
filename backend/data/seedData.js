// Dữ liệu mẫu (Initial Seed Data) cho 4 bảng MongoDB
// Đáp ứng tiêu chuẩn: Mỗi bảng đều có thuộc tính SLUG

const categories = [
  { id: 1, name: 'Dép Clog Classic', slug: 'classic-clog', order: 1, icon: '🩴', description: 'Dòng dép biểu tượng kinh điển của Crocs với sự thoải mái tối đa.' },
  { id: 2, name: 'Dép Crocs Echo', slug: 'echo-clog', order: 2, icon: '👟', description: 'Phong cách đường phố táo bạo, thiết kế gợn sóng điêu khắc hiện đại.' },
  { id: 3, name: 'Dép Mega Crush', slug: 'mega-crush', order: 3, icon: '👠', description: 'Đế đôn cao 6cm tôn dáng, rãnh đế cao su tăng cường độ bám vững chắc.' },
  { id: 4, name: 'Sandals & Baya', slug: 'sandals-baya', order: 4, icon: '👡', description: 'Thiết kế quai ngang thoáng khí, quai hậu linh hoạt xoay 360 độ.' }
];

const products = [
  {
    id: 1,
    name: 'Crocs Classic Clog Cam Nổi Bật',
    slug: 'crocs-classic-clog-cam-noi-bat',
    categoryId: 1,
    categorySlug: 'classic-clog',
    price: 790000,
    oldPrice: 990000,
    image: '/images/crocs-orange.svg',
    hot: true,
    stock: 15,
    isNew: true,
    discountPercent: 20,
    isPromo: true,
    description: 'Phiên bản Classic Clog màu cam năng động, chất liệu Croslite™ đúc nguyên khối siêu nhẹ, chống trơn trượt hoàn hảo.'
  },
  {
    id: 2,
    name: 'Crocs Echo Clog Đen Storm',
    slug: 'crocs-echo-clog-den-storm',
    categoryId: 2,
    categorySlug: 'echo-clog',
    price: 1190000,
    oldPrice: 1490000,
    image: '/images/crocs-echo-black.svg',
    hot: true,
    stock: 8,
    isNew: true,
    discountPercent: 20,
    isPromo: false,
    description: 'BST Echo Clog 2026 với cấu trúc gợn sóng điêu khắc độc đáo, đệm lót Literide™ siêu êm ái cho bước chân vững chãi.'
  },
  {
    id: 3,
    name: 'Crocs Mega Crush Đế Cao Trắng',
    slug: 'crocs-mega-crush-de-cao-trang',
    categoryId: 3,
    categorySlug: 'mega-crush',
    price: 1390000,
    oldPrice: 1790000,
    image: '/images/crocs-mega-white.svg',
    hot: false,
    stock: 12,
    isNew: true,
    discountPercent: 22,
    isPromo: false,
    description: 'Đế đôn 6cm cá tính giúp hack chiều cao đỉnh chóp, đế ngoài viền cao su nhiệt dẻo tăng độ bám chống trơn trượt.'
  },
  {
    id: 4,
    name: 'Crocs Baya Sandal Quai Ngang Đen',
    slug: 'crocs-baya-sandal-quai-ngang-den',
    categoryId: 4,
    categorySlug: 'sandals-baya',
    price: 650000,
    oldPrice: 850000,
    image: '/images/crocs-sandal-black.svg',
    hot: true,
    stock: 20,
    isNew: false,
    discountPercent: 24,
    isPromo: false,
    description: 'Quai ngang thoáng mát in dập chữ Crocs đặc trưng, đế rãnh chống thấm nước thích hợp đi mưa, dạo phố hàng ngày.'
  },
  {
    id: 5,
    name: 'Crocs Classic Clog Trắng Tinh Khôi',
    slug: 'crocs-classic-clog-trang-tinh-khoi',
    categoryId: 1,
    categorySlug: 'classic-clog',
    price: 790000,
    oldPrice: 950000,
    image: '/images/crocs-white.svg',
    hot: true,
    stock: 25,
    isNew: false,
    discountPercent: 17,
    isPromo: false,
    description: 'Mẫu Clog trắng basic dễ phối đồ nhất mọi thời đại, bề mặt đục lỗ thông khí tương thích 100% với phụ kiện Charm Jibbitz™.'
  },
  {
    id: 6,
    name: 'Crocs Echo Slide Cam Desert',
    slug: 'crocs-echo-slide-cam-desert',
    categoryId: 2,
    categorySlug: 'echo-clog',
    price: 990000,
    oldPrice: 1290000,
    image: '/images/crocs-slide-orange.svg',
    hot: false,
    stock: 10,
    isNew: true,
    discountPercent: 23,
    isPromo: false,
    description: 'Dép quai ngang dòng Echo màu cam cát sa mạc, đệm chân công nghệ Croslite kép nâng niu bàn chân suốt ngày dài.'
  },
  {
    id: 7,
    name: 'Crocs Mega Crush Clog Hồng Pastel',
    slug: 'crocs-mega-crush-clog-hong-pastel',
    categoryId: 3,
    categorySlug: 'mega-crush',
    price: 1390000,
    oldPrice: 1850000,
    image: '/images/crocs-mega-pink.svg',
    hot: true,
    stock: 7,
    isNew: false,
    discountPercent: 25,
    isPromo: true,
    description: 'Gam màu hồng pastel ngọt ngào kết hợp đế platform hầm hố tạo điểm nhấn thời trang sành điệu cho phái đẹp.'
  },
  {
    id: 8,
    name: 'Crocs Classic Lined Clog Lót Lông',
    slug: 'crocs-classic-lined-clog-lot-long',
    categoryId: 1,
    categorySlug: 'classic-clog',
    price: 890000,
    oldPrice: 1190000,
    image: '/images/crocs-lined.svg',
    hot: false,
    stock: 9,
    isNew: false,
    discountPercent: 25,
    isPromo: true,
    description: 'Phiên bản giữ ấm mùa lạnh với lớp lót lông cừu nhân tạo mềm mịn, có thể tháo rời để vệ sinh tiện lợi.'
  },
  {
    id: 9,
    name: 'Crocs Baya Clog Xanh Navy',
    slug: 'crocs-baya-clog-xanh-navy',
    categoryId: 4,
    categorySlug: 'sandals-baya',
    price: 720000,
    oldPrice: 890000,
    image: '/images/crocs-navy.svg',
    hot: false,
    stock: 18,
    isNew: false,
    discountPercent: 19,
    isPromo: false,
    description: 'Màu xanh navy thanh lịch, các lỗ thông gió ở mũi dép giúp thoát nước và cặn bẩn nhanh chóng.'
  },
  {
    id: 10,
    name: 'Crocs Classic All-Terrain Clog Dã Ngoại',
    slug: 'crocs-classic-all-terrain-clog-da-ngoai',
    categoryId: 1,
    categorySlug: 'classic-clog',
    price: 950000,
    oldPrice: 1250000,
    image: '/images/crocs-terrain.svg',
    hot: true,
    stock: 14,
    isNew: true,
    discountPercent: 24,
    isPromo: false,
    description: 'Dòng dép dã ngoại chuyên dụng với quai hậu dán Velcro điều chỉnh được và đệm vấu gót gia cố vững chắc.'
  },
  {
    id: 11,
    name: 'Crocs Baya Sandal Xanh Rêu',
    slug: 'crocs-baya-sandal-xanh-reu',
    categoryId: 4,
    categorySlug: 'sandals-baya',
    price: 590000,
    oldPrice: 790000,
    image: '/images/crocs-sandal-green.svg',
    hot: false,
    stock: 0,
    isNew: false,
    discountPercent: 25,
    isPromo: true,
    description: 'Mẫu sandal quai kép thanh lịch màu xanh rêu quân đội, hiện đang tạm hết hàng và chờ nhập thêm.'
  },
  {
    id: 12,
    name: 'Crocs Echo Clog Xám Khói Bone',
    slug: 'crocs-echo-clog-xam-khoi-bone',
    categoryId: 2,
    categorySlug: 'echo-clog',
    price: 1190000,
    oldPrice: 1490000,
    image: '/images/crocs-echo-bone.svg',
    hot: true,
    stock: 11,
    isNew: true,
    discountPercent: 20,
    isPromo: false,
    description: 'Tone màu Bone xám khói trung tính thời thượng, phong cách unisex phù hợp cả nam lẫn nữ.'
  }
];

const banners = [
  {
    id: 1,
    title: 'Siêu Hội Dép Crocs 2026',
    slug: 'sieu-hoi-crocs-2026',
    image: '/images/banner-1.svg',
    link: '/products',
    order: 1,
    active: true
  },
  {
    id: 2,
    title: 'BST Echo Clog 2026 Mới Nhất',
    slug: 'bst-echo-clog-2026',
    image: '/images/banner-2.svg',
    link: '/category/echo-clog',
    order: 2,
    active: true
  },
  {
    id: 3,
    title: 'Tặng 5 Charm Jibbitz Cho Đơn Từ 790K',
    slug: 'tang-5-charm-jibbitz',
    image: '/images/banner-3.svg',
    link: '/products',
    order: 3,
    active: true
  }
];

const blogs = [
  {
    id: 1,
    title: 'Hướng dẫn vệ sinh dép Crocs đúng chuẩn không bị co rút',
    slug: 'huong-dan-ve-sinh-dep-crocs-dung-chuan',
    summary: 'Chất liệu Croslite™ rất bền nhưng dễ bị co rút nếu phơi dưới nắng gắt. Xem ngay 4 mẹo vệ sinh Crocs luôn như mới.',
    content: 'Dép Crocs được làm từ chất liệu bọt nhựa tế bào kín Croslite™ độc quyền. Để giữ dép luôn bền đẹp và không bị co ngót: 1. Tuyệt đối không phơi dép dưới ánh nắng mặt trời trực tiếp trên 40°C. 2. Dùng nước ấm pha xà phòng nhẹ và bàn chải lông mềm chà nhẹ. 3. Để khô tự nhiên ở nơi thoáng gió. 4. Dùng xi bóng chuyên dụng để phục hồi độ sáng bóng.',
    image: '/images/promo-1.svg',
    author: 'Crocs Expert',
    readTime: '3 phút đọc'
  },
  {
    id: 2,
    title: 'Top 5 mẫu dép Crocs hot trend đáng mua nhất năm 2026',
    slug: 'top-5-mau-dep-crocs-hot-trend-2026',
    summary: 'Từ dòng Echo hầm hố đến Mega Crush hack dáng, điểm danh những mẫu Crocs làm mưa làm gió giới trẻ năm nay.',
    content: 'Năm 2026 đánh dấu sự bùng nổ của dòng dép Crocs thời trang đường phố (Streetwear). Đứng đầu là mẫu Echo Clog với kiểu dáng gợn sóng điêu khắc, tiếp theo là Mega Crush với đế đôn 6cm hack chiều cao siêu ấn tượng.',
    image: '/images/promo-2.svg',
    author: 'Fashion Stylist',
    readTime: '5 phút đọc'
  },
  {
    id: 3,
    title: 'Bí quyết chọn size dép Crocs vừa vặn chuẩn từng milimet',
    slug: 'bi-quyet-chon-size-dep-crocs-chuan-xac',
    summary: 'Hướng dẫn đo chiều dài bàn chân và bảng quy đổi size Crocs chuẩn US/UK/VN (M4/W6 đến M10/W12).',
    content: 'Dép Crocs thường có form dáng thoải mái (Roomy Fit) hoặc ôm vừa vặn (Relaxed Fit). Khi chọn size dép Crocs: Hãy đứng thẳng đo chiều dài từ gót chân đến ngón dài nhất, cộng thêm 0.5cm - 1cm để ngón chân không bị chạm vào mũi dép khi bước đi.',
    image: '/images/banner-1.svg',
    author: 'Crocs Support',
    readTime: '4 phút đọc'
  }
];

module.exports = { categories, products, banners, blogs };
