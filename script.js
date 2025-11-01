// =====================
// NGÂN HÀNG CÂU HỎI + ĐÁP ÁN
// =====================
const questions = [
  {
    question:
      "1. Hãy mở gói Hosting của bạn, sau đó thực hiện thao tác upload dữ liệu lên hosting bằng 1 FTP software mà bạn biết?",
    answer: "",
  },
  {
    question:
      "2. Qua số liệu thống kê và phân tích cho thấy, website mà bạn quản trị có lượng traffic tương đối ổn định, bỗng dưng hôm qua lượng traffic này tăng đột biến gấp 1000 lần thông thường. Hãy lý giải các nguyên nhân gây nên số liệu này?",
    answer: `Tích cực:
- Marketing tốt
- Website chứa từ khóa hoặc sản phẩm vào hot trend
Tiêu cực:
- Website bị tấn công Ddos (Tấn công từ chối dịch vụ)
- Dấu hiệu: Traffic tăng lên đột biến, người dùng thật không truy cập được.
Có thể kiểm tra bằng: xem tương tác của người dùng hoặc kiểm tra dải IP.
Các nguyên nhân khác: viral content, quảng cáo hiệu quả, sự kiện nổi bật, lỗi kỹ thuật hoặc tấn công mạng.`,
  },
  {
    question:
      "3. Hãy mở gói Hosting của bạn đang dùng, hãy cho biết dung lượng dữ liệu bạn đã lưu trữ trên gói Hosting đó?",
    answer: "",
  },
  {
    question: "4. Hãy cho biết Bandwidth (băng thông) là gì?",
    answer:
      "Băng thông: Là tổng dung lượng người dùng tải về từ hosting trong 1 tháng, đơn vị GB, MB…",
  },
  {
    question: "5. Trình bày về hệ thống DNS? (chức năng, cách hoạt động)?",
    answer: `Domain name System: Hệ thống tên miền.
Là cơ sở dữ liệu gồm địa chỉ IP và tên miền, làm nhiệm vụ phân giải tên miền thành địa chỉ IP và ngược lại.
DNS thường được cài đặt trên DNS Server.
Cách làm việc: khi người dùng gõ tên miền, DNS sẽ trả về IP tương ứng để trình duyệt truy cập website.`,
  },
  {
    question:
      "6. Hãy mở gói Hosting của bạn, cho biết số FTP account có thể sử dụng trên đó? FTP account dùng để làm gì?",
    answer:
      "FPT account là tài khoản để truy cập vào hosting giúp người quản trị có thể upload/download dữ liệu từ hosting.",
  },
  {
    question:
      "7. Trên website có nhiều bình luận tục tĩu, sai sự thật, bôi nhọ danh dự của website và đơn vị sở hữu?",
    answer: `Đề phòng trước:
- Đặt chế độ kiểm duyệt bình luận, lọc bình luận, khóa bình luận
- Đặt các luật ngăn chặn từ ngữ nhạy cảm
Xử lý khi bình luận đã đăng:
- Xóa bình luận
- Xem xét mức độ vi phạm để chặn người dùng hoặc khởi kiện`,
  },
  {
    question: "8. Phân biệt Add-on Domain và Parked-Domain?",
    answer: `- Add-on Domain: Là tên miền chính
- Parked-Domain: Là tên miền phụ trỏ vào 1 tên miền chính, dùng cho trường hợp 1 website có nhiều tên miền`,
  },
  {
    question:
      "9. Khi muốn 1 website có thể truy cập bằng 2 hoặc nhiều tên miền khác nhau làm thế nào?",
    answer: "Thì mình khai báo thêm tên miền Parked-Domain.",
  },
  {
    question: "10. So sánh VPS –Hosting với Web shared?",
    answer: `VPS cung cấp tài nguyên riêng biệt, hiệu năng cao hơn, bảo mật tốt hơn, tùy chỉnh sâu và chi phí cao hơn.
Web Shared Hosting chia sẻ tài nguyên với nhiều website khác, giá rẻ, phù hợp website nhỏ.`,
  },
  {
    question:
      "11. Làm một quản trị website, bạn có cần phải biết đến các kỹ thuật SEO không? Những kỹ thuật SEO bài viết cơ bản?",
    answer: `Từ khóa, tiêu đề, mô tả, nội dung, liên kết, tối ưu trang, phân tích và theo dõi.
Sử dụng từ khóa hợp lý, tạo nội dung giá trị, tối ưu tốc độ tải, URL thân thiện, và responsive.`,
  },
  {
    question:
      "12. Vào 1 ngày đẹp trời, sếp khiển trách bạn vì 'SẾP THẤY CÓ NGƯỜI PHẢN ÁNH, WEBSITE CỦA CÔNG TY TRUY CẬP CHẬM QUÁ!?' là người quản trị website bạn giải thích thế nào?",
    answer: `Giải thích nguyên nhân có thể do:
- Ảnh, video chưa tối ưu
- Source code nặng
- Hosting yếu hoặc băng thông thấp
- Bị tấn công
Giải pháp: tối ưu code, nén hình ảnh, dùng CDN, nâng cấp hosting, kiểm tra database.`,
  },
  {
    question: "13. Bạn hiểu thế nào về tấn công DDoS?",
    answer: `Tấn công DDoS (Distributed Denial of Service) là kiểu tấn công làm quá tải tài nguyên máy chủ khiến website không thể truy cập.
Dấu hiệu: traffic tăng đột biến, nhiều IP lạ, CPU, RAM tăng cao, lỗi 500 hoặc 503.`,
  },
  {
    question:
      "14. Sau 1 bữa nhậu say sỉn trong bữa tiệc liên hoan tại công ty, khi tỉnh dậy bạn bỗng quên mật khẩu Admin của website mà mình quản trị, có cách nào để lấy lại mật khẩu Admin?",
    answer:
      "Vào database trên Hosting, PHPMyAdmin, tìm bảng User và đổi mật khẩu Admin.",
  },
  {
    question: "15. Hãy giới thiệu 1 plugin để backup dữ liệu?",
    answer:
      "[ngandt35] Một plugin phổ biến và mạnh mẽ để sao lưu (backup) dữ liệu website WordPress là UpdraftPlus.Chức năng chính:Tạo bản sao lưu toàn bộ website bao gồm database, file, themes, plugin và uploads.Cho phép lên lịch backup tự động (theo giờ, ngày, tuần).Hỗ trợ khôi phục (restore) nhanh chỉ với 1 cú nhấp chuột.Có thể lưu trữ bản sao lưu lên dịch vụ đám mây như Google Drive, Dropbox, Amazon S3, OneDrive,…Tương thích tốt với đa số hosting và server WordPress.",
  },
  {
    question:
      "16. Thực hiện khóa bình luận trên 1 bài viết bất kỳ của Website?",
    answer: "",
  },
  {
    question: "17. Thực hiện phân quyền (admin, editor) cho mỗi loại?",
    answer: "",
  },
  {
    question: "18. Sự khác nhau giữa Admin và editor?",
    answer:
      "[ngandt35] Trong hệ thống quản trị nội dung (CMS) như WordPress, Admin và Editor là hai vai trò người dùng có quyền hạn khác nhau:Admin là người quản trị toàn bộ website, chịu trách nhiệm về kỹ thuật, bảo mật, và người dùng.Editor là người quản lý nội dung, có thể biên tập và duyệt bài, nhưng không can thiệp vào hệ thống.",
  },
  {
    question: "19. Thực hiện Backup Database dữ liệu website của bạn hiện tại?",
    answer: "",
  },
  {
    question:
      "20. Trong Google Analytic có số phiên (Session) và số người truy cập (Users). Nêu sự khác nhau của 2 thông số này?",
    answer: `Session: Là số phiên truy cập vào website trong khoảng thời gian.
User: Là người dùng duy nhất. Một người có thể tạo nhiều phiên.
=> Session là lượt truy cập, User là người duy nhất.`,
  },
  {
    question:
      "21. Hãy mở dịch vụ Hosting mà bạn đang dùng, cho biết số lượng băng thông mà bạn đã dùng trong tháng này?",
    answer: "",
  },
  {
    question: "22. Trình bày các bước để trỏ tên miền vào Hosting?",
    answer: "",
  },
  {
    question: "23. Sự khác nhau của VPS Hosting và Dedicated Server?",
    answer: `- VPS Hosting: Nhiều người dùng chung trên 1 server.
- Dedicated Server: Một người dùng duy nhất trên 1 server.`,
  },
  {
    question: "24. Trình bày các bước để đăng ký 1 tên miền?",
    answer: `- Tìm nhà cung cấp
- Kiểm tra tính khả dụng (Available)
- Thêm vào giỏ hàng và thanh toán`,
  },
  {
    question: "25. Kể tên các thông số cần quan tâm khi đăng ký 1 gói hosting?",
    answer: `FTP account, Database, Băng thông, Dung lượng, Chi phí, Chính sách bảo mật, Chính sách chăm sóc khách hàng, Ưu đãi khác.`,
  },
  {
    question:
      "26. Tại sao cần upload/download dữ liệu lên Hosting bằng tài khoản FTP account thay vì upload/download trực tiếp từ hosting?",
    answer: `- Dung lượng lớn, thao tác nhanh hơn.
- Bảo mật hơn, có thể theo dõi và kiểm soát truy cập.
- Hỗ trợ nhiều người dùng và công cụ như FileZilla.`,
  },
  {
    question:
      "27. Tại sao cần theo dõi lưu lượng người truy cập website của mình thường xuyên?",
    answer: `Để đo lường hiệu quả, tối ưu trải nghiệm, nắm xu hướng, điều chỉnh chiến lược nội dung, và đánh giá hiệu quả quảng cáo.`,
  },
  {
    question:
      "28. Tầm quan trọng của việc tăng tốc WEBSITE? Các nguyên nhân làm website chậm, cách khắc phục?",
    answer: `Tăng tốc website giúp cải thiện trải nghiệm người dùng, tăng thứ hạng SEO.
Nguyên nhân: source code chưa tối ưu, hình ảnh nặng, hosting yếu, bị tấn công.
Khắc phục: nén ảnh, tối ưu mã, nâng cấp hosting.`,
  },
  {
    question:
      "29. Giới thiệu 1 plugin hỗ trợ SEO trong WordPress mà em tâm đắc.",
    answer:
      "[ngandt35] Một plugin SEO phổ biến và hiệu quả nhất hiện nay là Yoast SEO.Hỗ trợ tối ưu hóa nội dung bài viết theo từ khóa mục tiêu (Focus Keyword).Đưa ra gợi ý cải thiện SEO: độ dài tiêu đề, meta description, mật độ từ khóa, thẻ heading, liên kết nội bộ…Tự động tạo sitemap XML giúp Google dễ dàng lập chỉ mục website.Quản lý thẻ meta, canonical, giúp tránh trùng lặp nội dung.Tích hợp xem trước hiển thị trên Google (Snippet Preview).Hỗ trợ tối ưu mạng xã hội (Open Graph Tags) để chia sẻ nội dung đẹp mắt hơn trên Facebook, Twitter.",
  },
  {
    question: "30. Khác biệt giữa shared hosting và VPS hosting là gì?",
    answer:
      "Giống câu 10 – VPS có tài nguyên riêng, shared hosting chia sẻ tài nguyên với website khác.",
  },
  {
    question: "31. Kể tên ít nhất 5 nhà cung cấp dịch vụ hosting mà bạn biết.",
    answer: "Inet, Byethost, Mắt Bão, TenTen, Interdata, Hostinger.",
  },
  {
    question: "32. Phân biệt wordpress.org và wordpress.com?",
    answer:
      "[ngandt35] Mặc dù cùng thuộc hệ sinh thái WordPress, WordPress.org và WordPress.com khác nhau về cách quản lý, chi phí và quyền kiểm soát website:WordPress.org là phiên bản tự quản lý, linh hoạt và mạnh mẽ hơn.WordPress.com là phiên bản dịch vụ trọn gói, dễ dùng nhưng hạn chế quyền tùy chỉnh.",
  },
  {
    question:
      "33. Người dùng truy cập vào web của bạn và nhận được lỗi 404? Hãy cho biết nguyên nhân và cách khắc phục?",
    answer: `Nguyên nhân: URL không tồn tại, trang bị xóa, cấu hình sai.
Khắc phục: kiểm tra liên kết, cấu trúc website, sửa lỗi cấu hình server hoặc mã nguồn.`,
  },
  {
    question:
      "34. Khi người dùng truy cập vào website của bạn mà nhận được lỗi 509, hãy cho biết nguyên nhân và cách khắc phục?",
    answer: `Khi hết băng thông, người dùng nhận lỗi HTTP 509 Bandwidth Limit Exceeded.
Cách khắc phục: nâng cấp gói dịch vụ hoặc mua thêm băng thông.`,
  },
  {
    question:
      "35. Trong quá trình chọn nhà cung cấp hosting, theo bạn nên cân nhắc những yếu tố nào để đảm bảo website hoạt động ổn định lâu dài?",
    answer:
      "Tốc độ và hiệu suất máy chủ (Server Performance):Hosting phải có tốc độ phản hồi nhanh (low latency) và thời gian uptime ≥ 99.9%.Ưu tiên các nhà cung cấp có máy chủ đặt tại khu vực gần khách truy cập chính.Bảo mật (Security):Có hỗ trợ chứng chỉ SSL miễn phí hoặc trả phí.Có tính năng tường lửa (Firewall), chống DDoS, quét mã độc (Malware Scan).Dung lượng và băng thông (Storage & Bandwidth):Dung lượng phải đủ để lưu trữ dữ liệu website.Băng thông lớn hoặc không giới hạn giúp website hoạt động mượt khi có nhiều lượt truy cập.Khả năng mở rộng (Scalability):Cho phép nâng cấp gói dễ dàng khi website phát triển (từ Shared → VPS → Dedicated).<br>Hỗ trợ kỹ thuật (Support):Có đội ngũ hỗ trợ 24/7, qua chat, email hoặc hotline.Phản hồi nhanh và hỗ trợ bằng ngôn ngữ người dùng (ví dụ: tiếng Việt).<br>Chi phí hợp lý & minh bạch:Giá cả phù hợp, không phát sinh ẩn phí.Có thể thanh toán linh hoạt theo tháng hoặc năm.<br>Backup & khôi phục dữ liệu (Backup/Restore):Có tính năng sao lưu tự động hàng ngày/tuần.Cho phép khôi phục nhanh khi website gặp sự cố.<br>Hỗ trợ công nghệ & phần mềm mới nhất:ương thích với PHP, MySQL, HTTPS, SSL, cPanel, WordPress, v.v.ập nhật liên tục để bảo mật và tối ưu hiệu suất.",
  },
  {
    question:
      "36. So sánh Traditional Hosting và Cloud Hosting, phân tích lý do tại sao nhiều nhà phát triển hiện nay chuyển sang Cloud Hosting?",
    answer:
      "[ngandt35] Traditional Hosting lưu trữ toàn bộ website trên một máy chủ vật lý duy nhất, vì vậy nếu máy chủ gặp sự cố, website sẽ ngừng hoạt động và việc mở rộng tài nguyên khá khó khăn. Ngược lại, Cloud Hosting hoạt động dựa trên nhiều máy chủ kết nối thành một hệ thống, giúp chia sẻ tài nguyên linh hoạt, tăng hiệu năng và đảm bảo website luôn hoạt động ổn định ngay cả khi một máy chủ bị lỗi.Hiện nay, nhiều nhà phát triển chuyển sang Cloud Hosting vì nó có khả năng mở rộng dễ dàng, tốc độ truy cập nhanh hơn, độ an toàn cao hơn và chỉ phải trả phí theo mức sử dụng thực tế, giúp tiết kiệm chi phí và tối ưu hiệu quả vận hành website.",
  },
  {
    question:
      "37. Tại sao không nên chạy website công khai trên máy tính cá nhân tại nhà?",
    answer:
      "[ngandt35] Không nên chạy website công khai trên máy tính cá nhân vì máy tính tại nhà không được thiết kế để hoạt động như một máy chủ web chuyên nghiệp. Đường truyền Internet thường yếu và không ổn định, dễ gây gián đoạn truy cập. Ngoài ra, máy tính cá nhân thiếu các lớp bảo mật chuyên dụng, rất dễ bị tấn công hoặc mất dữ liệu. Việc bật máy liên tục cũng khiến thiết bị nhanh hỏng, tốn điện và không đảm bảo hiệu suất khi có nhiều người truy cập cùng lúc.",
  },
  {
    question:
      "38. Trong File Manager, tại sao nên cẩn trọng khi thao tác với các file như .htaccess?",
    answer:
      "[ngandt35] File .htaccess là tệp cấu hình quan trọng của máy chủ web (đặc biệt là Apache), dùng để điều khiển cách website hoạt động — như phân quyền truy cập, chuyển hướng (redirect), bảo mật thư mục, hay tối ưu SEO. Vì vậy, chỉ cần chỉnh sai một dòng lệnh trong file này, website có thể bị lỗi truy cập, lỗi 403 hoặc 500 Internal Server Error. Do đó, khi thao tác với file .htaccess, cần sao lưu trước khi chỉnh sửa và chỉ thực hiện thay đổi khi hiểu rõ cú pháp và tác động của từng dòng cấu hình.",
  },
  {
    question:
      "39. Hãy giải thích khái niệm Server Response Time và lý do tại sao thông số này ảnh hưởng đến trải nghiệm người dùng.",
    answer:
      "[ngandt35] Server Response Time là khoảng thời gian máy chủ mất để phản hồi yêu cầu đầu tiên từ trình duyệt của người dùng. Nói cách khác, đó là thời gian chờ từ khi người dùng truy cập đến khi website bắt đầu tải dữ liệu. Thời gian phản hồi càng nhanh, website hiển thị càng sớm, giúp người dùng cảm thấy mượt mà và hài lòng hơn. Nếu Server Response Time chậm, trang web sẽ tải lâu, dễ khiến người dùng rời bỏ trang, làm giảm tỷ lệ tương tác và ảnh hưởng tiêu cực đến xếp hạng SEO trên Google.",
  },
  {
    question:
      "40. Theo bạn, tại sao người quản trị website cần hiểu về DNS và Registrar ngay cả khi đã dùng dịch vụ trọn gói của nhà cung cấp hosting?",
    answer:
      "[ngandt35] Người quản trị website cần hiểu về DNS và Registrar để có thể chủ động quản lý tên miền, cấu hình bản ghi (như A, CNAME, MX) và xử lý các sự cố truy cập khi cần. Dù dùng dịch vụ trọn gói, nhà cung cấp chỉ hỗ trợ ở mức kỹ thuật cơ bản; nếu không hiểu DNS, người quản trị sẽ gặp khó khăn khi trỏ tên miền, thay đổi máy chủ, cấu hình email doanh nghiệp hoặc khắc phục lỗi liên quan đến tên miền. Hiểu về DNS và Registrar giúp website hoạt động ổn định, an toàn và có khả năng xử lý sự cố nhanh chóng mà không phụ thuộc hoàn toàn vào bên cung cấp dịch vụ.",
  },
];

// =====================
// CHỨC NĂNG HIỂN THỊ
// =====================
const questionDisplay = document.getElementById("questionDisplay");
const inputNumber = document.getElementById("questionNumber");
const showButton = document.getElementById("showQuestion");
const randomButton = document.getElementById("randomQuestions");

// Hiển thị câu hỏi theo số thứ tự
showButton.addEventListener("click", () => {
  const num = parseInt(inputNumber.value);
  if (num >= 1 && num <= questions.length) {
    renderQuestions([questions[num - 1]]);
  } else {
    questionDisplay.innerHTML = `<p>Vui lòng nhập số từ 1 đến 40.</p>`;
  }
});

// Random 3 câu hỏi
randomButton.addEventListener("click", () => {
  const randomQs = getRandomQuestions(3);
  renderQuestions(randomQs);
});

// Hàm random câu hỏi
function getRandomQuestions(count) {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Hàm render câu hỏi
function renderQuestions(qs) {
  questionDisplay.innerHTML = "";
  qs.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "question-card";
    card.innerHTML = `
      <h3>${item.question}</h3>
      <button class="showAnswerBtn">Hiện đáp án</button>
      <div class="answer">${
        item.answer ? item.answer : "<i>(Chưa có đáp án)</i>"
      }</div>
    `;
    questionDisplay.appendChild(card);
  });

  // Thêm sự kiện hiện/ẩn đáp án
  document.querySelectorAll(".showAnswerBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ans = btn.nextElementSibling;
      ans.style.display = ans.style.display === "block" ? "none" : "block";
      btn.textContent =
        ans.style.display === "block" ? "Ẩn đáp án" : "Hiện đáp án";
    });
  });
}
