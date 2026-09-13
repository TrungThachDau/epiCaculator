export interface Flashcard {
  id: string;
  term: string;
  enTerm: string;
  category: 'epidemiology' | 'biostat' | 'study_design' | 'surveillance';
  definition: string;
  formulaOrKey?: string;
  example: string;
  mnemonic: string;
}

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    term: 'Tỷ Lệ Hiện Mắc',
    enTerm: 'Prevalence (P)',
    category: 'epidemiology',
    definition: 'Tỷ lệ số người hiện đang mắc bệnh trên tổng số dân số tại một thời điểm hoặc khoảng thời gian xác định.',
    formulaOrKey: 'P = (Số ca mắc hiện tại / Tổng dân số) × 10ⁿ',
    example: 'Khảo sát 1.000 người dân vào ngày 1/1 có 120 người bị tăng huyết áp -> P = 12%.',
    mnemonic: '📸 Hãy nhớ: Hiện mắc giống như một BỨC ẢNH chụp nhanh tình trạng bệnh lúc này.'
  },
  {
    id: 'fc-2',
    term: 'Tỷ Suất Mới Mắc Tích Lũy',
    enTerm: 'Cumulative Incidence (CI / Risk)',
    category: 'epidemiology',
    definition: 'Tỷ lệ số ca bệnh MỚI phát sinh trong một khoảng thời gian theo dõi trên tổng quần thể có nguy cơ ở đầu kỳ.',
    formulaOrKey: 'CI = (Số ca MỚI phát sinh / Quần thể có nguy cơ ban đầu) × 10ⁿ',
    example: 'Theo dõi 500 người khỏe mạnh trong 1 năm, có 25 ca mới mắc cúm -> CI = 5%/năm.',
    mnemonic: '🎥 Hãy nhớ: Mới mắc giống như một ĐOẠN VIDEO theo dõi sự xuất hiện của các ca bệnh mới theo thời gian.'
  },
  {
    id: 'fc-3',
    term: 'Nguy Cơ Tương Đối',
    enTerm: 'Relative Risk (RR / Risk Ratio)',
    category: 'epidemiology',
    definition: 'Tỷ số giữa nguy cơ mắc bệnh ở nhóm có phơi nhiễm so với nguy cơ mắc bệnh ở nhóm không phơi nhiễm. Đặc trưng cho nghiên cứu Thuần tập (Cohort).',
    formulaOrKey: 'RR = [a / (a + b)] / [c / (c + d)]',
    example: 'RR = 3.0 nghĩa là nhóm hút thuốc có nguy cơ ung thư phổi cao gấp 3 lần nhóm không hút thuốc.',
    mnemonic: '🎯 RR = 1: Không liên quan | RR > 1: Tăng nguy cơ | RR < 1: Yếu tố bảo vệ.'
  },
  {
    id: 'fc-4',
    term: 'Tỷ Số Chênh',
    enTerm: 'Odds Ratio (OR)',
    category: 'study_design',
    definition: 'Tỷ số giữa chênh (odds) phơi nhiễm ở nhóm bệnh và chênh phơi nhiễm ở nhóm chứng. Đo lường mức độ kết hợp trong nghiên cứu Bệnh - Chứng (Case-Control).',
    formulaOrKey: 'OR = (a × d) / (b × c) [Tích chéo]',
    example: 'OR = 2.4: Người mắc bệnh có tiền sử tiếp xúc hóa chất cao gấp 2.4 lần người không mắc bệnh.',
    mnemonic: '❌ Tích chéo huyền thoại trong bảng 2x2: (a * d) chia cho (b * c).'
  },
  {
    id: 'fc-5',
    term: 'Độ Nhạy & Độ Đặc Hiệu',
    enTerm: 'Sensitivity (Se) & Specificity (Sp)',
    category: 'biostat',
    definition: 'Se: Khả năng xét nghiệm DƯƠNG TÍNH khi thực sự CÓ BỆNH. Sp: Khả năng xét nghiệm ÂM TÍNH khi thực sự KHÔNG BỆNH.',
    formulaOrKey: 'Se = a / (a + c) | Sp = d / (b + d)',
    example: 'Que test nhanh có Se = 95% phát hiện được 95 trong số 100 người bị nhiễm virus thật.',
    mnemonic: '💡 NHẠY = Bắt đúng Bệnh (TP) | ĐẶC HIỆU = Thả đúng Khỏe (TN).'
  },
  {
    id: 'fc-6',
    term: 'Hệ Số Lây Nhiễm Cơ Bản',
    enTerm: 'Basic Reproduction Number (R0)',
    category: 'surveillance',
    definition: 'Số ca nhiễm thứ phát trung bình do một ca bệnh F0 tạo ra trong một quần thể hoàn toàn chưa có miễn dịch.',
    formulaOrKey: 'R0 = β × c × d (Khả năng lây × Số tiếp xúc × Thời gian lây)',
    example: 'Sởi có R0 ≈ 12-18 (cực kỳ dễ lây), COVID-19 chủng Delta R0 ≈ 5-8.',
    mnemonic: '🔥 R0 > 1: Dịch bùng phát | R0 = 1: Dịch lưu hành ổn định | R0 < 1: Dịch tự lụi tàn.'
  },
  {
    id: 'fc-7',
    term: 'Nhiễu & Sai Số Hệ Thống',
    enTerm: 'Confounding & Bias',
    category: 'study_design',
    definition: 'Bias: Sai lệch có hệ thống trong thiết kế, chọn mẫu hoặc đo lường. Confounding: Yếu tố thứ ba liên quan cả phơi nhiễm lẫn bệnh và không nằm trên đường sinh học.',
    formulaOrKey: 'Kiểm soát: Ghép cặp (Matching), Phân tầng (Stratification), Hồi quy đa biến',
    example: 'Tuổi tác là yếu tố gây nhiễu kinh điển giữa thói quen uống cà phê và bệnh tim mạch.',
    mnemonic: '🎭 Bias là thước đo bị cong, Confounder là "kẻ thứ ba giấu mặt" làm sai lệch kết luận.'
  },
  {
    id: 'fc-8',
    term: 'Nguy Cơ Quy Trách',
    enTerm: 'Attributable Risk (AR / Risk Difference)',
    category: 'epidemiology',
    definition: 'Lượng nguy cơ mắc bệnh trong nhóm phơi nhiễm thực sự do chính yếu tố phơi nhiễm gây ra (có thể phòng tránh được nếu loại trừ phơi nhiễm).',
    formulaOrKey: 'AR = Iₑ - I₀ = [a/(a+b)] - [c/(c+d)] | AR% = (RR - 1) / RR × 100%',
    example: 'AR = 0.04 nghĩa là có 4 ca mắc trên 100 người phơi nhiễm là do trực tiếp yếu tố nguy cơ tạo nên.',
    mnemonic: '🛡️ Ý nghĩa cộng đồng: Nếu loại bỏ được thói quen xấu, ta sẽ ngăn chặn được bao nhiêu % ca bệnh!'
  }
];
