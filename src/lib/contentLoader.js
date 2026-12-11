import * as XLSX from 'xlsx';

// Tự động nạp toàn bộ file .txt chi tiết trong thư mục src/content/
const rawTxtModules = import.meta.glob('../content/**/*.txt', {
  as: 'raw',
  eager: true,
});

const txtMap = {};
Object.entries(rawTxtModules).forEach(([fullPath, content]) => {
  const normalized = fullPath.replace(/\\/g, '/');
  const marker = '/content/';
  const idx = normalized.indexOf(marker);
  if (idx !== -1) {
    const key = normalized.slice(idx + marker.length);
    txtMap[key] = content;
  }
});

export function getRawText(relativePath) {
  if (!relativePath) return '';
  const cleanKey = String(relativePath).trim().replace(/^\/+/, '');
  return txtMap[cleanKey] || '';
}

export function parseRichText(raw) {
  if (!raw) return [];
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let inSpecs = false;
  let currentList = null;
  let currentSpecs = null;

  const flushList = () => {
    if (currentList && currentList.items.length > 0) blocks.push(currentList);
    currentList = null;
  };

  const flushSpecs = () => {
    if (currentSpecs && currentSpecs.rows.length > 0) blocks.push(currentSpecs);
    currentSpecs = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      if (inSpecs && currentSpecs && currentSpecs.rows.length > 0) {
        flushSpecs();
        inSpecs = false;
      }
      continue;
    }

    if (line.toUpperCase() === '[THÔNG SỐ]' || line.toUpperCase() === '[SPECS]') {
      flushList();
      flushSpecs();
      inSpecs = true;
      currentSpecs = { type: 'specs', rows: [] };
      continue;
    }

    if (inSpecs) {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0 && !line.startsWith('#') && !line.startsWith('>')) {
        currentSpecs.rows.push({
          label: line.slice(0, colonIdx).trim(),
          value: line.slice(colonIdx + 1).trim(),
        });
        continue;
      } else {
        flushSpecs();
        inSpecs = false;
      }
    }

    if (line.startsWith('## ')) {
      flushList();
      blocks.push({ type: 'h3', text: line.slice(3).trim() });
    } else if (line.startsWith('# ')) {
      flushList();
      blocks.push({ type: 'h2', text: line.slice(2).trim() });
    } else if (line.startsWith('> ')) {
      flushList();
      blocks.push({ type: 'callout', text: line.slice(2).trim() });
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!currentList) currentList = { type: 'list', items: [] };
      currentList.items.push(line.slice(2).trim());
    } else {
      flushList();
      blocks.push({ type: 'p', text: line });
    }
  }

  flushList();
  flushSpecs();
  return blocks;
}

export function getParsedText(relativePath) {
  return parseRichText(getRawText(relativePath));
}

// ===== EXCEL (.xlsx) PARSER HELPERS (ĐỌC THEO CỘT) =====

const str = (val) => (val === undefined || val === null ? '' : String(val).trim());

/**
 * Chuẩn hóa đường dẫn ảnh (/images/...) để chạy đúng cả trên localhost,
 * tên miền riêng và GitHub Pages subpath (https://user.github.io/repo/)
 */
export function resolveAsset(url) {
  const clean = str(url);
  if (!clean) return '';
  if (/^(https?:|data:|blob:)/i.test(clean)) return clean;
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean.replace(/^\/+/, '')}`;
}

const parseBool = (val) => {
  if (typeof val === 'boolean') return val;
  const s = str(val).toLowerCase();
  return ['có', 'co', 'true', '1', 'yes', 'x', 'y'].includes(s);
};

const parseList = (val) =>
  str(val)
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);

async function fetchWorkbook(filename) {
  const base = import.meta.env.BASE_URL || '/';
  const url = `${base}data/${filename}?v=${Date.now()}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Không thể tải file Excel: /data/${filename} (HTTP ${res.status})`);
  }
  const buffer = await res.arrayBuffer();
  return XLSX.read(buffer, { type: 'array' });
}

function readSheetRows(workbook, sheetName) {
  const targetName =
    workbook.SheetNames.find(
      (n) => n.toLowerCase() === sheetName.toLowerCase()
    ) || workbook.SheetNames[0];
  const sheet = workbook.Sheets[targetName];
  if (!sheet) return [];
  const rawRows = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  // Chuẩn hóa tên cột (bỏ khoảng trắng thừa nếu người dùng vô tình gõ dư trong Excel)
  return rawRows.map((row) => {
    const cleaned = {};
    Object.entries(row).forEach(([k, v]) => {
      cleaned[String(k).trim()] = v;
    });
    return cleaned;
  });
}

function toKeyValueMap(rows, keyCol, valCol) {
  const map = {};
  rows.forEach((r) => {
    const k = str(r[keyCol]);
    if (k) map[k] = str(r[valCol]);
  });
  return map;
}

function parseSiteWorkbook(wb) {
  const info = toKeyValueMap(readSheetRows(wb, 'ThongTin'), 'ma_cau_hinh', 'gia_tri');
  const branches = readSheetRows(wb, 'ChiNhanh')
    .filter((r) => str(r.ten_chi_nhanh))
    .map((r) => ({
      name: str(r.ten_chi_nhanh),
      address: str(r.dia_chi),
      phone: str(r.dien_thoai),
      email: str(r.email),
    }));

  const navigation = readSheetRows(wb, 'Menu')
    .filter((r) => str(r.nhan_menu))
    .map((r) => ({
      label: str(r.nhan_menu),
      path: str(r.duong_dan) || '/',
      hasDropdown: str(r.loai_dropdown) || undefined,
    }));

  const footerLinks = readSheetRows(wb, 'LienKetFooter').filter((r) => str(r.nhan));
  const quickLinks = footerLinks
    .filter((r) => str(r.nhom).toLowerCase() === 'nhanh')
    .map((r) => ({ label: str(r.nhan), path: str(r.duong_dan) }));
  const policyLinks = footerLinks
    .filter((r) => str(r.nhom).toLowerCase() !== 'nhanh')
    .map((r) => ({ label: str(r.nhan), path: str(r.duong_dan) }));

  return {
    company: {
      shortName: info.ten_viet_tat || 'Công Ty ABC',
      fullName: info.ten_day_du || 'Công Ty ABC',
      tagline: info.slogan || '',
      logo: resolveAsset(info.logo || '/images/logo-pccc.svg'),
      taxCode: info.ma_so_thue || '',
      foundedYear: Number(info.nam_thanh_lap) || 2012,
      license: info.giay_phep || '',
    },
    theme: {
      primaryColor: info.mau_chinh || '#C8102E',
      primaryDark: info.mau_chinh_dam || '#9A0B22',
      navyColor: info.mau_navy || '#0F1E36',
      accentColor: info.mau_nhan || '#F59E0B',
    },
    contact: {
      hotline: info.hotline || '',
      hotlineRaw: info.hotline_so || info.hotline?.replace(/\D/g, '') || '',
      technicalHotline: info.hotline_ky_thuat || '',
      email: info.email || '',
      website: info.website || '',
      workingHours: info.gio_lam_viec || '',
      zaloPhone: info.zalo_so || info.zalo_url?.replace(/\D/g, '') || info.hotline || '',
      zaloUrl: info.zalo_url || '',
      facebookUrl: info.facebook_url || '',
      youtubeUrl: info.youtube_url || '',
      mapEmbedUrl: info.map_embed_url || '',
      branches,
    },
    navigation,
    footer: {
      description: info.mo_ta_footer || '',
      quickLinks,
      policyLinks,
      copyright: info.ban_quyen || '',
    },
  };
}

function parseHomeWorkbook(wb) {
  const heroSlides = readSheetRows(wb, 'BannerSlide')
    .filter((r) => str(r.tieu_de))
    .map((r, idx) => ({
      id: str(r.id) || `slide-${idx + 1}`,
      badge: str(r.nhan_nho),
      title: str(r.tieu_de),
      subtitle: str(r.mo_ta),
      image: resolveAsset(r.hinh_anh),
      primaryCta: {
        label: str(r.nut_chinh_text) || 'Liên hệ',
        path: str(r.nut_chinh_link) || '/lien-he',
      },
      secondaryCta: {
        label: str(r.nut_phu_text) || 'Xem thêm',
        path: str(r.nut_phu_link) || '/dich-vu',
      },
      highlights: parseList(r.diem_noi_bat),
    }));

  const trustStrip = readSheetRows(wb, 'CamKet')
    .filter((r) => str(r.tieu_de))
    .map((r) => ({
      icon: str(r.icon) || 'ShieldCheck',
      title: str(r.tieu_de),
      desc: str(r.mo_ta),
    }));

  const stats = readSheetRows(wb, 'ThongKe')
    .filter((r) => str(r.gia_tri))
    .map((r) => ({
      value: str(r.gia_tri),
      label: str(r.nhan),
      detail: str(r.chi_tiet),
    }));

  const aboutRows = readSheetRows(wb, 'GioiThieuNgan');
  const aboutMap = toKeyValueMap(aboutRows, 'ma_muc', 'gia_tri');
  const aboutBullets = aboutRows
    .filter((r) => str(r.ma_muc).startsWith('gach_dau_dong'))
    .map((r) => str(r.gia_tri))
    .filter(Boolean);

  const workflow = readSheetRows(wb, 'QuyTrinh')
    .filter((r) => str(r.tieu_de))
    .map((r, idx) => ({
      step: str(r.buoc) || String(idx + 1).padStart(2, '0'),
      title: str(r.tieu_de),
      desc: str(r.mo_ta),
    }));

  const whyChooseUs = readSheetRows(wb, 'LyDoChon')
    .filter((r) => str(r.tieu_de))
    .map((r) => ({
      icon: str(r.icon) || 'Award',
      title: str(r.tieu_de),
      desc: str(r.mo_ta),
    }));

  const partners = readSheetRows(wb, 'DoiTac')
    .filter((r) => str(r.ten_hang))
    .map((r) => ({
      name: str(r.ten_hang),
      origin: str(r.xuat_xu),
      specialty: str(r.chuyen_mon),
    }));

  const ctaRow = readSheetRows(wb, 'KhuVucCTA')[0] || {};

  return {
    heroSlides,
    trustStrip,
    stats,
    aboutPreview: {
      eyebrow: aboutMap.nhan_nho || '',
      title: aboutMap.tieu_de || '',
      summary: aboutMap.tom_tat || '',
      image: resolveAsset(aboutMap.hinh_anh || '/images/about-company.jpg'),
      bullets: aboutBullets,
    },
    workflow,
    whyChooseUs,
    partners,
    ctaBanner: {
      badge: str(ctaRow.nhan_nho),
      title: str(ctaRow.tieu_de),
      subtitle: str(ctaRow.mo_ta),
    },
  };
}

function parseServicesWorkbook(wb) {
  return readSheetRows(wb, 'DichVu')
    .filter((r) => str(r.slug) && str(r.tieu_de))
    .map((r) => ({
      slug: str(r.slug),
      title: str(r.tieu_de),
      shortTitle: str(r.tieu_de_ngan) || str(r.tieu_de),
      icon: str(r.icon) || 'ShieldCheck',
      image: resolveAsset(r.hinh_anh),
      tag: str(r.nhan_tag),
      summary: str(r.tom_tat),
      highlights: parseList(r.diem_noi_bat),
      contentFile: str(r.file_txt),
    }));
}

function parseProductsWorkbook(wb) {
  const categories = readSheetRows(wb, 'DanhMuc')
    .filter((r) => str(r.id) && str(r.ten_danh_muc))
    .map((r) => ({
      id: str(r.id),
      name: str(r.ten_danh_muc),
      shortName: str(r.ten_ngan) || str(r.ten_danh_muc),
      description: str(r.mo_ta),
      image: resolveAsset(r.hinh_anh),
    }));

  const products = readSheetRows(wb, 'SanPham')
    .filter((r) => str(r.slug) && str(r.ten_sp))
    .map((r) => ({
      slug: str(r.slug),
      code: str(r.ma_sp),
      name: str(r.ten_sp),
      categoryId: str(r.danh_muc_id),
      brand: str(r.thuong_hieu),
      origin: str(r.xuat_xu),
      price: str(r.gia) || 'Liên hệ báo giá',
      badge: str(r.nhan_badge),
      featured: parseBool(r.noi_bat),
      certified: parseBool(r.kiem_dinh_c07),
      image: resolveAsset(r.hinh_anh),
      shortDesc: str(r.mo_ta_ngan),
      contentFile: str(r.file_txt),
    }));

  return { categories, products };
}

function parseProjectsWorkbook(wb) {
  return readSheetRows(wb, 'DuAn')
    .filter((r) => str(r.slug) && str(r.tieu_de))
    .map((r) => ({
      slug: str(r.slug),
      title: str(r.tieu_de),
      sector: str(r.linh_vuc),
      location: str(r.dia_diem),
      year: str(r.nam),
      area: str(r.quy_mo),
      client: str(r.chu_dau_tu),
      scope: str(r.pham_vi_cong_viec),
      image: resolveAsset(r.hinh_anh),
      featured: parseBool(r.noi_bat),
      contentFile: str(r.file_txt),
    }));
}

function parseNewsWorkbook(wb) {
  return readSheetRows(wb, 'TinTuc')
    .filter((r) => str(r.slug) && str(r.tieu_de))
    .map((r) => ({
      slug: str(r.slug),
      title: str(r.tieu_de),
      category: str(r.chuyen_muc),
      date: str(r.ngay_dang),
      author: str(r.tac_gia),
      readTime: str(r.thoi_gian_doc),
      image: resolveAsset(r.hinh_anh),
      excerpt: str(r.tom_tat),
      contentFile: str(r.file_txt),
    }));
}

/**
 * Tải song song toàn bộ 6 file Excel (.xlsx) từ thư mục public/data/
 */
export async function loadAllExcelContent() {
  const [siteWb, homeWb, servicesWb, productsWb, projectsWb, newsWb] =
    await Promise.all([
      fetchWorkbook('cau-hinh-chung.xlsx'),
      fetchWorkbook('trang-chu.xlsx'),
      fetchWorkbook('dich-vu.xlsx'),
      fetchWorkbook('san-pham.xlsx'),
      fetchWorkbook('du-an.xlsx'),
      fetchWorkbook('tin-tuc.xlsx'),
    ]);

  const site = parseSiteWorkbook(siteWb);
  const home = parseHomeWorkbook(homeWb);
  const services = parseServicesWorkbook(servicesWb);
  const { categories, products } = parseProductsWorkbook(productsWb);
  const projects = parseProjectsWorkbook(projectsWb);
  const news = parseNewsWorkbook(newsWb);

  return { site, home, services, categories, products, projects, news };
}

export function formatDateVN(isoDate) {
  if (!isoDate) return '';
  const cleaned = String(isoDate).trim();
  const parts = cleaned.split('-');
  if (parts.length !== 3) return cleaned;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
