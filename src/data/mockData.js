// Realistic Mock Data for Saigon Port IT Department KPI Evaluation System

export const INITIAL_ROLES = [
  {
    id: 'ROLE_ADMIN',
    name: 'Trưởng phòng IT (Admin)',
    categoryAccess: 'ALL',
    canEdit: true,
    canLockPeriod: true,
    avatar: '👨‍💼',
    badge: 'Quản trị viên'
  },
  {
    id: 'ROLE_INFRA',
    name: 'Trưởng nhóm Hạ tầng & Network',
    categoryAccess: 'INFRA',
    canEdit: true,
    canLockPeriod: false,
    avatar: '👨‍💻',
    badge: 'Hạ tầng Mạng'
  },
  {
    id: 'ROLE_SOFTWARE',
    name: 'Trưởng nhóm Phần mềm TOS & ERP',
    categoryAccess: 'SOFTWARE',
    canEdit: true,
    canLockPeriod: false,
    avatar: '👩‍💻',
    badge: 'Phần mềm Cảng'
  },
  {
    id: 'ROLE_SECURITY',
    name: 'Chuyên viên An toàn Thông tin',
    categoryAccess: 'SECURITY',
    canEdit: true,
    canLockPeriod: false,
    avatar: '🛡️',
    badge: 'An ninh mạng'
  },
  {
    id: 'ROLE_HELPDESK',
    name: 'Tổ trưởng IT Helpdesk',
    categoryAccess: 'HELPDESK',
    canEdit: true,
    canLockPeriod: false,
    avatar: '🎧',
    badge: 'Hỗ trợ Kỹ thuật'
  }
];

export const INITIAL_PERIODS = [
  {
    id: 'P-2026-M08',
    code: '2026-M08',
    name: 'Tháng 08/2026 (Kỳ hiện tại)',
    periodType: 'MONTH',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    isLocked: false
  },
  {
    id: 'P-2026-M07',
    code: '2026-M07',
    name: 'Tháng 07/2026',
    periodType: 'MONTH',
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    isLocked: true
  },
  {
    id: 'P-2026-M06',
    code: '2026-M06',
    name: 'Tháng 06/2026',
    periodType: 'MONTH',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    isLocked: true
  },
  {
    id: 'P-2026-Q2',
    code: '2026-Q2',
    name: 'Quý 2/2026',
    periodType: 'QUARTER',
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    isLocked: true
  }
];

export const INITIAL_KPI_TEMPLATES = [
  {
    id: 'T-INF-01',
    code: 'KPI-INF-01',
    name: 'Tỷ lệ Uptime hệ thống mạng Cảng & Server',
    category: 'INFRA',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 15,
    defaultTarget: 99.8,
    description: 'Đảm bảo kết nối mạng hạ tầng cầu tàu, bãi container và hệ thống máy chủ liên tục 24/7'
  },
  {
    id: 'T-INF-02',
    code: 'KPI-INF-02',
    name: 'Thời gian xử lý sự cố Camera bãi & thiết bị đầu cuối',
    category: 'INFRA',
    unit: 'HOURS',
    unitLabel: 'Giờ',
    direction: 'INVERSE',
    defaultWeight: 10,
    defaultTarget: 2.0,
    description: 'Thời gian phản ứng và thay thế thiết bị camera giám sát bãi container khi xảy ra sự cố'
  },
  {
    id: 'T-INF-03',
    code: 'KPI-INF-03',
    name: 'Tỷ lệ hoàn thành bảo trì định kỳ hạ tầng Server Cảng',
    category: 'INFRA',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 5,
    defaultTarget: 98.0,
    description: 'Bảo dưỡng phần cứng, cập nhật firmware các cụm SAN/NAS và máy chủ ứng dụng cảng'
  },
  {
    id: 'T-SOFT-01',
    code: 'KPI-SOFT-01',
    name: 'Độ ổn định & hỗ trợ hệ thống TOS (Terminal Operating System)',
    category: 'SOFTWARE',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 15,
    defaultTarget: 99.5,
    description: 'Sẵn sàng hệ thống quản lý khai thác tàu, bãi container và cổng giao nhận Cảng Sài Gòn'
  },
  {
    id: 'T-SOFT-02',
    code: 'KPI-SOFT-02',
    name: 'Độ ổn định ERP, Hải quan 1 cửa & Hóa đơn điện tử',
    category: 'SOFTWARE',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 10,
    defaultTarget: 99.0,
    description: 'Thời gian hoạt động thông suốt của hệ thống kế toán, xuất hóa đơn e-Invoice và cổng thông quan hải quan'
  },
  {
    id: 'T-SOFT-03',
    code: 'KPI-SOFT-03',
    name: 'Tỷ lệ hoàn thành đúng hạn tính năng API & nâng cấp nội bộ',
    category: 'SOFTWARE',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 10,
    defaultTarget: 90.0,
    description: 'Tiến độ nghiệm thu các Module tích hợp tra cứu tàu, lệnh giao nhận điện tử eDO'
  },
  {
    id: 'T-SEC-01',
    code: 'KPI-SEC-01',
    name: 'Tỷ lệ diễn tập sao lưu khôi phục dữ liệu (Backup drills)',
    category: 'SECURITY',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 10,
    defaultTarget: 100.0,
    description: 'Tỷ lệ thực hiện thành công kịch bản backup khôi phục dữ liệu định kỳ tuần/tháng'
  },
  {
    id: 'T-SEC-02',
    code: 'KPI-SEC-02',
    name: 'Số sự cố vi phạm an ninh thông tin mạng Cảng Sài Gòn',
    category: 'SECURITY',
    unit: 'COUNT',
    unitLabel: 'Sự cố',
    direction: 'INVERSE',
    defaultWeight: 5,
    defaultTarget: 0,
    description: 'Số vụ việc malware, ransomware hoặc truy cập trái phép được ghi nhận'
  },
  {
    id: 'T-SEC-03',
    code: 'KPI-SEC-03',
    name: 'Thời gian khắc phục lỗ hổng bảo mật MTTR',
    category: 'SECURITY',
    unit: 'HOURS',
    unitLabel: 'Giờ',
    direction: 'INVERSE',
    defaultWeight: 5,
    defaultTarget: 4.0,
    description: 'Thời gian trung bình từ khi phát hiện lỗ hổng hệ thống đến khi áp bản vá Patch thành công'
  },
  {
    id: 'T-HELP-01',
    code: 'KPI-HELP-01',
    name: 'Điểm chất lượng SLA xử lý Ticket hỗ trợ các phòng ban Cảng',
    category: 'HELPDESK',
    unit: 'SCORE',
    unitLabel: 'Điểm',
    direction: 'DIRECT',
    defaultWeight: 10,
    defaultTarget: 95.0,
    description: 'Đánh giá mức độ hài lòng người dùng và thời gian phản hồi ticket đúng cam kết SLA'
  },
  {
    id: 'T-HELP-02',
    code: 'KPI-HELP-02',
    name: 'Tỷ lệ cán bộ cảng hoàn thành đào tạo ATTT & CĐS',
    category: 'HELPDESK',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    defaultWeight: 5,
    defaultTarget: 85.0,
    description: 'Số lượng nhân viên các phòng ban hoàn thành khóa tập huấn nhận thức an toàn thông tin'
  }
];

// Seed records for the 4 periods
export const INITIAL_RECORDS = {
  // THÁNG 08/2026 (Kỳ hiện tại)
  'P-2026-M08': [
    {
      id: 'REC-08-01',
      periodId: 'P-2026-M08',
      templateId: 'T-INF-01',
      code: 'KPI-INF-01',
      name: 'Tỷ lệ Uptime hệ thống mạng Cảng & Server',
      category: 'INFRA',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 15,
      target: 99.8,
      actual: 99.92,
      assignedRole: 'ROLE_INFRA',
      updatedBy: 'Trần Văn Mạnh (Infra Lead)',
      updatedAt: '2026-08-16 14:30',
      notes: 'Đã hoàn thành nâng cấp đường truyền cáp quang dự phòng tại Cầu cảng số 3'
    },
    {
      id: 'REC-08-02',
      periodId: 'P-2026-M08',
      templateId: 'T-INF-02',
      code: 'KPI-INF-02',
      name: 'Thời gian xử lý sự cố Camera bãi & thiết bị đầu cuối',
      category: 'INFRA',
      unit: 'HOURS',
      unitLabel: 'Giờ',
      direction: 'INVERSE',
      weight: 10,
      target: 2.0,
      actual: 1.5,
      assignedRole: 'ROLE_INFRA',
      updatedBy: 'Trần Văn Mạnh (Infra Lead)',
      updatedAt: '2026-08-15 10:15',
      notes: 'Xử lý 14/14 sự cố camera bãi container trung bình 1.5 giờ'
    },
    {
      id: 'REC-08-03',
      periodId: 'P-2026-M08',
      templateId: 'T-INF-03',
      code: 'KPI-INF-03',
      name: 'Tỷ lệ hoàn thành bảo trì định kỳ hạ tầng Server Cảng',
      category: 'INFRA',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 5,
      target: 98.0,
      actual: 100.0,
      assignedRole: 'ROLE_INFRA',
      updatedBy: 'Trần Văn Mạnh (Infra Lead)',
      updatedAt: '2026-08-12 16:45',
      notes: 'Đã cập nhật hệ điều hành và firmware 12 máy chủ Dell PowerEdge'
    },
    {
      id: 'REC-08-04',
      periodId: 'P-2026-M08',
      templateId: 'T-SOFT-01',
      code: 'KPI-SOFT-01',
      name: 'Độ ổn định & hỗ trợ hệ thống TOS (Terminal Operating System)',
      category: 'SOFTWARE',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 15,
      target: 99.5,
      actual: 99.85,
      assignedRole: 'ROLE_SOFTWARE',
      updatedBy: 'Lê Hoàng Nam (Soft Lead)',
      updatedAt: '2026-08-16 11:20',
      notes: 'Hệ thống TOS hoạt động liên tục, xử lý hơn 120,000 TEU trong tháng'
    },
    {
      id: 'REC-08-05',
      periodId: 'P-2026-M08',
      templateId: 'T-SOFT-02',
      code: 'KPI-SOFT-02',
      name: 'Độ ổn định ERP, Hải quan 1 cửa & Hóa đơn điện tử',
      category: 'SOFTWARE',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 10,
      target: 99.0,
      actual: 98.5,
      assignedRole: 'ROLE_SOFTWARE',
      updatedBy: 'Lê Hoàng Nam (Soft Lead)',
      updatedAt: '2026-08-14 09:30',
      notes: 'Gặp sự cố gián đoạn kết nối cổng Hải quan trong 3 giờ ngày 08/08 (đã khắc phục)'
    },
    {
      id: 'REC-08-06',
      periodId: 'P-2026-M08',
      templateId: 'T-SOFT-03',
      code: 'KPI-SOFT-03',
      name: 'Tỷ lệ hoàn thành đúng hạn tính năng API & nâng cấp nội bộ',
      category: 'SOFTWARE',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 10,
      target: 90.0,
      actual: 95.0,
      assignedRole: 'ROLE_SOFTWARE',
      updatedBy: 'Lê Hoàng Nam (Soft Lead)',
      updatedAt: '2026-08-16 17:00',
      notes: 'Hoàn thành bàn giao API tra cứu Container cho đối tác vận tải Hàng hải'
    },
    {
      id: 'REC-08-07',
      periodId: 'P-2026-M08',
      templateId: 'T-SEC-01',
      code: 'KPI-SEC-01',
      name: 'Tỷ lệ diễn tập sao lưu khôi phục dữ liệu (Backup drills)',
      category: 'SECURITY',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 10,
      target: 100.0,
      actual: 100.0,
      assignedRole: 'ROLE_SECURITY',
      updatedBy: 'Phạm Minh Tuấn (Sec Specialist)',
      updatedAt: '2026-08-11 15:10',
      notes: 'Diễn tập phục hồi dữ liệu cơ sở dữ liệu TOS từ băng từ phụ thành công'
    },
    {
      id: 'REC-08-08',
      periodId: 'P-2026-M08',
      templateId: 'T-SEC-02',
      code: 'KPI-SEC-02',
      name: 'Số sự cố vi phạm an ninh thông tin mạng Cảng Sài Gòn',
      category: 'SECURITY',
      unit: 'COUNT',
      unitLabel: 'Sự cố',
      direction: 'INVERSE',
      weight: 5,
      target: 0,
      actual: 0,
      assignedRole: 'ROLE_SECURITY',
      updatedBy: 'Phạm Minh Tuấn (Sec Specialist)',
      updatedAt: '2026-08-16 08:00',
      notes: 'Không ghi nhận sự cố An toàn thông tin nguy hại nào'
    },
    {
      id: 'REC-08-09',
      periodId: 'P-2026-M08',
      templateId: 'T-SEC-03',
      code: 'KPI-SEC-03',
      name: 'Thời gian khắc phục lỗ hổng bảo mật MTTR',
      category: 'SECURITY',
      unit: 'HOURS',
      unitLabel: 'Giờ',
      direction: 'INVERSE',
      weight: 5,
      target: 4.0,
      actual: 2.8,
      assignedRole: 'ROLE_SECURITY',
      updatedBy: 'Phạm Minh Tuấn (Sec Specialist)',
      updatedAt: '2026-08-13 14:20',
      notes: 'Vá 3 lỗ hổng CVE mức trung bình trên Web Portal Cảng'
    },
    {
      id: 'REC-08-10',
      periodId: 'P-2026-M08',
      templateId: 'T-HELP-01',
      code: 'KPI-HELP-01',
      name: 'Điểm chất lượng SLA xử lý Ticket hỗ trợ các phòng ban Cảng',
      category: 'HELPDESK',
      unit: 'SCORE',
      unitLabel: 'Điểm',
      direction: 'DIRECT',
      weight: 10,
      target: 95.0,
      actual: 97.2,
      assignedRole: 'ROLE_HELPDESK',
      updatedBy: 'Nguyễn Thị Thu (Helpdesk Lead)',
      updatedAt: '2026-08-16 16:30',
      notes: 'Giải quyết 185 ticket hỗ trợ người dùng, điểm hài lòng bình quân 4.87/5'
    },
    {
      id: 'REC-08-11',
      periodId: 'P-2026-M08',
      templateId: 'T-HELP-02',
      code: 'KPI-HELP-02',
      name: 'Tỷ lệ cán bộ cảng hoàn thành đào tạo ATTT & CĐS',
      category: 'HELPDESK',
      unit: 'PERCENTAGE',
      unitLabel: '%',
      direction: 'DIRECT',
      weight: 5,
      target: 85.0,
      actual: 88.5,
      assignedRole: 'ROLE_HELPDESK',
      updatedBy: 'Nguyễn Thị Thu (Helpdesk Lead)',
      updatedAt: '2026-08-14 11:00',
      notes: 'Tổ chức thành công 2 lớp tập huấn chữ ký số và phòng chống Phishing'
    }
  ],

  // THÁNG 07/2026 (Kỳ trước)
  'P-2026-M07': [
    {
      id: 'REC-07-01', periodId: 'P-2026-M07', templateId: 'T-INF-01', code: 'KPI-INF-01', name: 'Tỷ lệ Uptime hệ thống mạng Cảng & Server', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.8, actual: 99.75, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh (Infra Lead)', updatedAt: '2026-07-31 17:00', notes: 'Gián đoạn mạng nhánh bãi Tân Thuận 20 phút do sự cố sấm sét'
    },
    {
      id: 'REC-07-02', periodId: 'P-2026-M07', templateId: 'T-INF-02', code: 'KPI-INF-02', name: 'Thời gian xử lý sự cố Camera bãi & thiết bị đầu cuối', category: 'INFRA', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 10, target: 2.0, actual: 2.4, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh (Infra Lead)', updatedAt: '2026-07-30 15:00', notes: 'Cảnh báo: Thời gian khắc phục camera bãi container bị trễ hạn do thiếu linh kiện dự phòng'
    },
    {
      id: 'REC-07-03', periodId: 'P-2026-M07', templateId: 'T-INF-03', code: 'KPI-INF-03', name: 'Tỷ lệ hoàn thành bảo trì định kỳ hạ tầng Server Cảng', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 98.0, actual: 95.0, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh (Infra Lead)', updatedAt: '2026-07-28 16:00', notes: 'Bảo trì đạt 95%, hoãn 1 máy chủ do đang chạy đợt cao điểm giao nhận'
    },
    {
      id: 'REC-07-04', periodId: 'P-2026-M07', templateId: 'T-SOFT-01', code: 'KPI-SOFT-01', name: 'Độ ổn định & hỗ trợ hệ thống TOS (Terminal Operating System)', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.5, actual: 99.6, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam (Soft Lead)', updatedAt: '2026-07-31 16:30', notes: 'Đảm bảo hoạt động ổn định trong suốt đợt tàu lớn cập bến'
    },
    {
      id: 'REC-07-05', periodId: 'P-2026-M07', templateId: 'T-SOFT-02', code: 'KPI-SOFT-02', name: 'Độ ổn định ERP, Hải quan 1 cửa & Hóa đơn điện tử', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 99.0, actual: 99.2, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam (Soft Lead)', updatedAt: '2026-07-31 14:00', notes: 'Hóa đơn điện tử và hệ thống Hải quan vận hành mượt mà'
    },
    {
      id: 'REC-07-06', periodId: 'P-2026-M07', templateId: 'T-SOFT-03', code: 'KPI-SOFT-03', name: 'Tỷ lệ hoàn thành đúng hạn tính năng API & nâng cấp nội bộ', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 90.0, actual: 85.0, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam (Soft Lead)', updatedAt: '2026-07-29 11:00', notes: 'Module eDO trễ 3 ngày so với kế hoạch ban đầu'
    },
    {
      id: 'REC-07-07', periodId: 'P-2026-M07', templateId: 'T-SEC-01', code: 'KPI-SEC-01', name: 'Tỷ lệ diễn tập sao lưu khôi phục dữ liệu (Backup drills)', category: 'SECURITY', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 100.0, actual: 100.0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn (Sec Specialist)', updatedAt: '2026-07-25 10:00', notes: 'Diễn tập hoàn thành 100%'
    },
    {
      id: 'REC-07-08', periodId: 'P-2026-M07', templateId: 'T-SEC-02', code: 'KPI-SEC-02', name: 'Số sự cố vi phạm an ninh thông tin mạng Cảng Sài Gòn', category: 'SECURITY', unit: 'COUNT', unitLabel: 'Sự cố', direction: 'INVERSE', weight: 5, target: 0, actual: 1, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn (Sec Specialist)', updatedAt: '2026-07-20 09:00', notes: 'Phát hiện 1 máy tính phòng Kế toán bị nhiễm Trojan qua email, đã cách ly xử lý trong 30 phút'
    },
    {
      id: 'REC-07-09', periodId: 'P-2026-M07', templateId: 'T-SEC-03', code: 'KPI-SEC-03', name: 'Thời gian khắc phục lỗ hổng bảo mật MTTR', category: 'SECURITY', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 5, target: 4.0, actual: 3.2, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn (Sec Specialist)', updatedAt: '2026-07-22 14:00', notes: 'Xử lý lỗ hổng SSL 0-day đúng thời hạn'
    },
    {
      id: 'REC-07-10', periodId: 'P-2026-M07', templateId: 'T-HELP-01', code: 'KPI-HELP-01', name: 'Điểm chất lượng SLA xử lý Ticket hỗ trợ các phòng ban Cảng', category: 'HELPDESK', unit: 'SCORE', unitLabel: 'Điểm', direction: 'DIRECT', weight: 10, target: 95.0, actual: 94.5, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu (Helpdesk Lead)', updatedAt: '2026-07-31 16:00', notes: 'Xử lý 162 ticket, đạt 94.5 điểm SLA'
    },
    {
      id: 'REC-07-11', periodId: 'P-2026-M07', templateId: 'T-HELP-02', code: 'KPI-HELP-02', name: 'Tỷ lệ cán bộ cảng hoàn thành đào tạo ATTT & CĐS', category: 'HELPDESK', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 85.0, actual: 80.0, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu (Helpdesk Lead)', updatedAt: '2026-07-28 10:00', notes: 'Khóa đào tạo đợt 2 có một số cán bộ kho bãi bận ca trực nên hoãn tham gia'
    }
  ],

  // THÁNG 06/2026
  'P-2026-M06': [
    { id: 'REC-06-01', periodId: 'P-2026-M06', templateId: 'T-INF-01', code: 'KPI-INF-01', name: 'Tỷ lệ Uptime hệ thống mạng Cảng & Server', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.8, actual: 99.88, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 17:00', notes: 'Đạt target' },
    { id: 'REC-06-02', periodId: 'P-2026-M06', templateId: 'T-INF-02', code: 'KPI-INF-02', name: 'Thời gian xử lý sự cố Camera bãi & thiết bị đầu cuối', category: 'INFRA', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 10, target: 2.0, actual: 1.8, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 17:00', notes: 'Đạt' },
    { id: 'REC-06-03', periodId: 'P-2026-M06', templateId: 'T-INF-03', code: 'KPI-INF-03', name: 'Tỷ lệ hoàn thành bảo trì định kỳ hạ tầng Server Cảng', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 98.0, actual: 98.5, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 17:00', notes: 'Bảo trì tốt' },
    { id: 'REC-06-04', periodId: 'P-2026-M06', templateId: 'T-SOFT-01', code: 'KPI-SOFT-01', name: 'Độ ổn định & hỗ trợ hệ thống TOS (Terminal Operating System)', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.5, actual: 99.7, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 17:00', notes: 'Vận hành ổn định' },
    { id: 'REC-06-05', periodId: 'P-2026-M06', templateId: 'T-SOFT-02', code: 'KPI-SOFT-02', name: 'Độ ổn định ERP, Hải quan 1 cửa & Hóa đơn điện tử', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 99.0, actual: 99.1, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 17:00', notes: 'Đạt' },
    { id: 'REC-06-06', periodId: 'P-2026-M06', templateId: 'T-SOFT-03', code: 'KPI-SOFT-03', name: 'Tỷ lệ hoàn thành đúng hạn tính năng API & nâng cấp nội bộ', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 90.0, actual: 92.0, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 17:00', notes: 'Hoàn thành tính năng' },
    { id: 'REC-06-07', periodId: 'P-2026-M06', templateId: 'T-SEC-01', code: 'KPI-SEC-01', name: 'Tỷ lệ diễn tập sao lưu khôi phục dữ liệu (Backup drills)', category: 'SECURITY', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 100.0, actual: 100.0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 17:00', notes: 'Đạt 100%' },
    { id: 'REC-06-08', periodId: 'P-2026-M06', templateId: 'T-SEC-02', code: 'KPI-SEC-02', name: 'Số sự cố vi phạm an ninh thông tin mạng Cảng Sài Gòn', category: 'SECURITY', unit: 'COUNT', unitLabel: 'Sự cố', direction: 'INVERSE', weight: 5, target: 0, actual: 0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 17:00', notes: 'An toàn' },
    { id: 'REC-06-09', periodId: 'P-2026-M06', templateId: 'T-SEC-03', code: 'KPI-SEC-03', name: 'Thời gian khắc phục lỗ hổng bảo mật MTTR', category: 'SECURITY', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 5, target: 4.0, actual: 3.0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 17:00', notes: 'Tốt' },
    { id: 'REC-06-10', periodId: 'P-2026-M06', templateId: 'T-HELP-01', code: 'KPI-HELP-01', name: 'Điểm chất lượng SLA xử lý Ticket hỗ trợ các phòng ban Cảng', category: 'HELPDESK', unit: 'SCORE', unitLabel: 'Điểm', direction: 'DIRECT', weight: 10, target: 95.0, actual: 96.0, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu', updatedAt: '2026-06-30 17:00', notes: 'Tốt' },
    { id: 'REC-06-11', periodId: 'P-2026-M06', templateId: 'T-HELP-02', code: 'KPI-HELP-02', name: 'Tỷ lệ cán bộ cảng hoàn thành đào tạo ATTT & CĐS', category: 'HELPDESK', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 85.0, actual: 86.0, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu', updatedAt: '2026-06-30 17:00', notes: 'Đạt' }
  ],

  // QUÝ 2/2026
  'P-2026-Q2': [
    { id: 'REC-Q2-01', periodId: 'P-2026-Q2', templateId: 'T-INF-01', code: 'KPI-INF-01', name: 'Tỷ lệ Uptime hệ thống mạng Cảng & Server', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.8, actual: 99.85, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 18:00', notes: 'Đạt kế hoạch quý' },
    { id: 'REC-Q2-02', periodId: 'P-2026-Q2', templateId: 'T-INF-02', code: 'KPI-INF-02', name: 'Thời gian xử lý sự cố Camera bãi & thiết bị đầu cuối', category: 'INFRA', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 10, target: 2.0, actual: 1.9, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 18:00', notes: 'Tốt' },
    { id: 'REC-Q2-03', periodId: 'P-2026-Q2', templateId: 'T-INF-03', code: 'KPI-INF-03', name: 'Tỷ lệ hoàn thành bảo trì định kỳ hạ tầng Server Cảng', category: 'INFRA', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 98.0, actual: 98.0, assignedRole: 'ROLE_INFRA', updatedBy: 'Trần Văn Mạnh', updatedAt: '2026-06-30 18:00', notes: 'Đạt' },
    { id: 'REC-Q2-04', periodId: 'P-2026-Q2', templateId: 'T-SOFT-01', code: 'KPI-SOFT-01', name: 'Độ ổn định & hỗ trợ hệ thống TOS (Terminal Operating System)', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 15, target: 99.5, actual: 99.75, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 18:00', notes: 'Xuất sắc' },
    { id: 'REC-Q2-05', periodId: 'P-2026-Q2', templateId: 'T-SOFT-02', code: 'KPI-SOFT-02', name: 'Độ ổn định ERP, Hải quan 1 cửa & Hóa đơn điện tử', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 99.0, actual: 99.3, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 18:00', notes: 'Đạt' },
    { id: 'REC-Q2-06', periodId: 'P-2026-Q2', templateId: 'T-SOFT-03', code: 'KPI-SOFT-03', name: 'Tỷ lệ hoàn thành đúng hạn tính năng API & nâng cấp nội bộ', category: 'SOFTWARE', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 90.0, actual: 93.5, assignedRole: 'ROLE_SOFTWARE', updatedBy: 'Lê Hoàng Nam', updatedAt: '2026-06-30 18:00', notes: 'Hoàn thành đúng cam kết' },
    { id: 'REC-Q2-07', periodId: 'P-2026-Q2', templateId: 'T-SEC-01', code: 'KPI-SEC-01', name: 'Tỷ lệ diễn tập sao lưu khôi phục dữ liệu (Backup drills)', category: 'SECURITY', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 10, target: 100.0, actual: 100.0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 18:00', notes: '100% thành công' },
    { id: 'REC-Q2-08', periodId: 'P-2026-Q2', templateId: 'T-SEC-02', code: 'KPI-SEC-02', name: 'Số sự cố vi phạm an ninh thông tin mạng Cảng Sài Gòn', category: 'SECURITY', unit: 'COUNT', unitLabel: 'Sự cố', direction: 'INVERSE', weight: 5, target: 0, actual: 0, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 18:00', notes: 'Không có sự cố' },
    { id: 'REC-Q2-09', periodId: 'P-2026-Q2', templateId: 'T-SEC-03', code: 'KPI-SEC-03', name: 'Thời gian khắc phục lỗ hổng bảo mật MTTR', category: 'SECURITY', unit: 'HOURS', unitLabel: 'Giờ', direction: 'INVERSE', weight: 5, target: 4.0, actual: 3.1, assignedRole: 'ROLE_SECURITY', updatedBy: 'Phạm Minh Tuấn', updatedAt: '2026-06-30 18:00', notes: 'Đạt' },
    { id: 'REC-Q2-10', periodId: 'P-2026-Q2', templateId: 'T-HELP-01', code: 'KPI-HELP-01', name: 'Điểm chất lượng SLA xử lý Ticket hỗ trợ các phòng ban Cảng', category: 'HELPDESK', unit: 'SCORE', unitLabel: 'Điểm', direction: 'DIRECT', weight: 10, target: 95.0, actual: 96.5, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu', updatedAt: '2026-06-30 18:00', notes: 'Xuất sắc' },
    { id: 'REC-Q2-11', periodId: 'P-2026-Q2', templateId: 'T-HELP-02', code: 'KPI-HELP-02', name: 'Tỷ lệ cán bộ cảng hoàn thành đào tạo ATTT & CĐS', category: 'HELPDESK', unit: 'PERCENTAGE', unitLabel: '%', direction: 'DIRECT', weight: 5, target: 85.0, actual: 88.0, assignedRole: 'ROLE_HELPDESK', updatedBy: 'Nguyễn Thị Thu', updatedAt: '2026-06-30 18:00', notes: 'Đạt target quý' }
  ]
};

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'LOG-001',
    kpiRecordId: 'REC-08-01',
    kpiName: 'KPI-INF-01 - Tỷ lệ Uptime hệ thống mạng Cảng',
    action: 'UPDATE',
    userName: 'Trần Văn Mạnh (Infra Lead)',
    userRole: 'Hạ tầng Mạng',
    timestamp: '2026-08-16 14:30',
    details: 'Cập nhật giá trị Thực hiện: 99.85% -> 99.92%. Ghi chú: Đã hoàn thành nâng cấp cáp quang cầu cảng 3.'
  },
  {
    id: 'LOG-002',
    kpiRecordId: 'REC-08-04',
    kpiName: 'KPI-SOFT-01 - Độ ổn định hệ thống TOS',
    action: 'UPDATE',
    userName: 'Lê Hoàng Nam (Soft Lead)',
    userRole: 'Phần mềm Cảng',
    timestamp: '2026-08-16 11:20',
    details: 'Cập nhật giá trị Thực hiện: 99.80% -> 99.85%. Ghi chú: Xử lý hơn 120,000 TEU.'
  },
  {
    id: 'LOG-003',
    kpiRecordId: 'REC-08-05',
    kpiName: 'KPI-SOFT-02 - Độ ổn định ERP & Hải quan 1 cửa',
    action: 'UPDATE',
    userName: 'Lê Hoàng Nam (Soft Lead)',
    userRole: 'Phần mềm Cảng',
    timestamp: '2026-08-14 09:30',
    details: 'Cập nhật giá trị Thực hiện: 98.5%. Ghi chú: Sự cố cổng Hải quan ngày 08/08.'
  },
  {
    id: 'LOG-004',
    kpiRecordId: 'REC-07-02',
    kpiName: 'KPI-INF-02 - Thời gian xử lý sự cố Camera bãi',
    action: 'UPDATE',
    userName: 'Trần Văn Mạnh (Infra Lead)',
    userRole: 'Hạ tầng Mạng',
    timestamp: '2026-07-30 15:00',
    details: 'Cập nhật giá trị Thực hiện: 2.4 giờ (Trễ target 2.0 giờ). Hệ thống tự động kích hoạt Cảnh báo Rủi ro.'
  },
  {
    id: 'LOG-005',
    kpiRecordId: 'P-2026-M07',
    kpiName: 'Kỳ đánh giá Tháng 07/2026',
    action: 'LOCK',
    userName: 'Trưởng phòng IT - Nguyễn Văn A',
    userRole: 'Quản trị viên',
    timestamp: '2026-08-01 08:00',
    details: 'Khóa dữ liệu kỳ Tháng 07/2026 sau khi phê duyệt bảng điểm KPI chính thức.'
  }
];
