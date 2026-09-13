export interface QuizQuestion {
  id: string;
  category: 'epidemiology' | 'study_design' | 'biostat' | 'public_health';
  categoryName: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip?: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'epi-1',
    category: 'epidemiology',
    categoryName: 'Dịch Tễ Học Cơ Bản',
    question: 'Chỉ số nào sau đây đo lường số ca mắc MỚI phát sinh trong một khoảng thời gian xác định trên quần thể có nguy cơ?',
    options: [
      'Tỷ lệ hiện mắc (Prevalence)',
      'Tỷ suất mới mắc tích lũy (Cumulative Incidence)',
      'Tỷ lệ tử vong thô (Crude Death Rate)',
      'Tỷ lệ tấn công thứ phát (Secondary Attack Rate)'
    ],
    correctIndex: 1,
    explanation: 'Tỷ suất mới mắc tích lũy (Cumulative Incidence / Risk) phản ánh xác suất một cá thể trong quần thể có nguy cơ sẽ phát triển bệnh mới trong một khoảng thời gian nhất định.',
    tip: '💡 Ghi nhớ: Mới mắc (Incidence) = Ca MỚI; Hiện mắc (Prevalence) = Ca CŨ + MỚI tại 1 thời điểm/thời kỳ.'
  },
  {
    id: 'epi-2',
    category: 'study_design',
    categoryName: 'Thiết Kế Nghiên Cứu',
    question: 'Thiết kế nghiên cứu nào phù hợp nhất và tiết kiệm chi phí nhất để nghiên cứu các bệnh HIẾM?',
    options: [
      'Nghiên cứu thuần tập tiến cứu (Prospective Cohort)',
      'Nghiên cứu bệnh - chứng (Case - Control study)',
      'Nghiên cứu thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT)',
      'Nghiên cứu cắt ngang (Cross-sectional study)'
    ],
    correctIndex: 1,
    explanation: 'Nghiên cứu Bệnh - Chứng bắt đầu từ nhóm người ĐÃ MẮC BỆNH (Case) và nhóm KHÔNG MẮC BỆNH (Control), sau đó hồi cứu lại tiền sử phơi nhiễm, nên cực kỳ tối ưu cho bệnh hiếm.',
    tip: '💡 Bệnh hiếm -> Chọn Bệnh - Chứng (Case-Control). Phơi nhiễm hiếm -> Chọn Thuần tập (Cohort).'
  },
  {
    id: 'epi-3',
    category: 'epidemiology',
    categoryName: 'Số Đo Kết Hợp',
    question: 'Trong nghiên cứu thuần tập, kết quả tính được RR = 2.5 (95% CI: 1.8 - 3.4). Diễn giải nào sau đây là chuẩn xác nhất?',
    options: [
      'Nhóm phơi nhiễm có nguy cơ mắc bệnh gấp 2.5 lần so với nhóm không phơi nhiễm (có ý nghĩa thống kê p < 0.05).',
      'Yếu tố phơi nhiễm là yếu tố bảo vệ làm giảm nguy cơ mắc bệnh.',
      'Không có mối liên quan giữa phơi nhiễm và bệnh vì khoảng tin cậy chứa giá trị 1.',
      'Tỷ số chênh mắc bệnh ở nhóm có bệnh cao gấp 2.5 lần nhóm không bệnh.'
    ],
    correctIndex: 0,
    explanation: 'RR = 2.5 > 1 và khoảng tin cậy 95% (1.8 - 3.4) không chứa giá trị 1.0, chứng tỏ yếu tố phơi nhiễm làm tăng nguy cơ mắc bệnh gấp 2.5 lần một cách có ý nghĩa thống kê.',
    tip: '💡 Với RR và OR: > 1 là tăng nguy cơ, < 1 là yếu tố bảo vệ. Khoảng tin cậy 95% không chứa 1 nghĩa là có ý nghĩa thống kê!'
  },
  {
    id: 'epi-4',
    category: 'biostat',
    categoryName: 'Trắc Nghiệm Chẩn Đoán',
    question: 'Khả năng một xét nghiệm cho kết quả DƯƠNG TÍNH ở những người THỰC SỰ CÓ BỆNH được gọi là gì?',
    options: [
      'Độ đặc hiệu (Specificity)',
      'Độ nhạy (Sensitivity)',
      'Giá trị tiên đoán dương (PPV)',
      'Giá trị tiên đoán âm (NPV)'
    ],
    correctIndex: 1,
    explanation: 'Độ nhạy (Sensitivity) = a / (a + c) là tỷ lệ phát hiện dương tính đúng trên tổng số người thực sự mắc bệnh (True Positive Rate).',
    tip: '💡 Nhạy = Bắt đúng người Bệnh (Sens = TP / All Diseased).'
  },
  {
    id: 'epi-5',
    category: 'public_health',
    categoryName: 'Y Học Dự Phòng & Dịch Tễ',
    question: 'Miễn dịch cộng đồng (Herd Immunity) đạt được hiệu quả bảo vệ tốt nhất khi nào?',
    options: [
      'Tất cả mọi người trong cộng đồng đều đã từng mắc bệnh và khỏi.',
      'Tỷ lệ người có kháng thể bảo vệ trong quần thể vượt qua ngưỡng miễn dịch cộng đồng (HIT = 1 - 1/R0).',
      'Không còn bất kỳ ca bệnh nào trên thế giới.',
      'Sử dụng kháng sinh dự phòng định kỳ cho toàn bộ dân số.'
    ],
    correctIndex: 1,
    explanation: 'Ngưỡng miễn dịch cộng đồng (Herd Immunity Threshold - HIT) được tính theo công thức: HIT = 1 - 1/R0. Khi tỷ lệ người có miễn dịch vượt ngưỡng này, chuỗi lây truyền sẽ tự suy giảm.',
    tip: '💡 R0 càng cao thì tỷ lệ dân số cần tiêm chủng để đạt miễn dịch cộng đồng càng lớn.'
  },
  {
    id: 'epi-6',
    category: 'biostat',
    categoryName: 'Thống Kê Y Học',
    question: 'Khi so sánh tỷ lệ mắc bệnh sốt xuất huyết giữa 2 phường độc lập (biến định tính nhị giá), kiểm định thống kê nào thường được ưu tiên sử dụng?',
    options: [
      'Kiểm định Student t-test cho 2 mẫu độc lập',
      'Kiểm định Chi-bình phương (Chi-square test)',
      'Kiểm định ANOVA một yếu tố',
      'Hệ số tương quan Pearson'
    ],
    correctIndex: 1,
    explanation: 'Kiểm định Chi-bình phương (Chi-square test of independence) được dùng để so sánh tỷ lệ giữa các nhóm phân loại (biến định tính).',
    tip: '💡 So sánh 2 trung bình -> t-test; So sánh 2 tỷ lệ -> Chi-square!'
  },
  {
    id: 'epi-7',
    category: 'study_design',
    categoryName: 'Thiết Kế Nghiên Cứu',
    question: 'Hạn chế lớn nhất của nghiên cứu Cắt ngang (Cross-sectional study) khi tìm nguyên nhân bệnh là gì?',
    options: [
      'Chi phí quá đắt đỏ và thời gian kéo dài nhiều năm',
      'Không thể xác định mối quan hệ nhân quả theo thời gian (Quan hệ trước - sau)',
      'Dễ bị mất dấu đối tượng nghiên cứu (Loss to follow-up)',
      'Chỉ áp dụng được cho bệnh hiếm'
    ],
    correctIndex: 1,
    explanation: 'Nghiên cứu cắt ngang thu thập thông tin phơi nhiễm và bệnh tại CÙNG MỘT THỜI ĐIỂM (như chụp một bức ảnh), nên không thể khẳng định phơi nhiễm xảy ra trước bệnh hay sau bệnh (con gà hay quả trứng có trước).',
    tip: '💡 Cắt ngang = Đánh giá hiện mắc + Gợi ý giả thuyết, khó kết luận quan hệ nhân quả chắc chắn.'
  },
  {
    id: 'epi-8',
    category: 'public_health',
    categoryName: 'Dự Phòng Y Tế',
    question: 'Tiêm chủng vắc xin sởi cho trẻ 9 tháng tuổi và tuyên truyền vệ sinh môi trường thuộc cấp độ dự phòng nào?',
    options: [
      'Dự phòng cấp 1 (Primary Prevention)',
      'Dự phòng cấp 2 (Secondary Prevention)',
      'Dự phòng cấp 3 (Tertiary Prevention)',
      'Dự phòng cấp 4 (Quaternary Prevention)'
    ],
    correctIndex: 0,
    explanation: 'Dự phòng cấp 1 nhằm ngăn ngừa sự xuất hiện của bệnh ở người khỏe mạnh (tiêm chủng, nâng cao sức khỏe, bảo hộ lao động). Dự phòng cấp 2 là phát hiện sớm và điều trị kịp thời (sàng lọc). Dự phòng cấp 3 là phục hồi chức năng, giảm biến chứng.',
    tip: '💡 Cấp 1: Chặn trước khi có bệnh | Cấp 2: Sàng lọc phát hiện sớm | Cấp 3: Phục hồi, giảm tàn phế.'
  }
];
