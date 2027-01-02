/* Vietnamese words for the "try it" cards on the product pages, one entry per product slug.
   Same shape as TEXT in demos.js: every list has the same number of entries as the English one.
   A text that is missing, or a list of another length, shows in English instead.
   Words in curly brackets stay as they are. Plain text only. No dashes in the copy, same as the English. */
window.I18N_DEMOS = window.I18N_DEMOS || {};
window.I18N_DEMOS.vi = {
  "winston-build-guide": {
    title: "Winston",
    tag: "hội thoại mẫu",
    label: "Hội thoại mẫu với Winston",
    more: "Việc khác",
    chat: {
      brief: ["Bản tin sáng", "Chào buổi sáng. Perth 31 độ, trời nắng.", "Hôm nay có hai việc: kiểm kho lúc 9:30, gặp kế toán lúc 14:00.", "Tin đáng chú ý: có lỗ hổng mới trong tường lửa, bạn nên cập nhật."],
      mail: ["Tóm tắt email", "Có ba email cần trả lời.", "Gấp nhất là nhà cung cấp hỏi về chuyến hàng thứ Sáu. Tôi soạn sẵn rồi:", "\"Chào Mia, giao trước 10 giờ sáng thứ Sáu là được. Raymond\""],
      send: ["Gửi đi", "Đã gửi."],
      warm: ["Viết thân thiện hơn", "\"Chào Mia, cảm ơn bạn đã hỏi nhé! Trước 10 giờ sáng thứ Sáu là vừa đẹp. Chúc bạn một tuần vui. Raymond\""],
      leave: ["Để sau", "Được. Email vẫn nằm trong hộp thư của bạn."],
      lease: ["Tìm hợp đồng thuê", "Tìm thấy rồi, nằm trong ổ đĩa ngoài.", "Hop-dong-thue-cua-hang.pdf"],
      shot: ["Chụp màn hình gửi tôi", "Trang đầu đây."],
      open: ["Mở trên máy Mac", "Xong. Tệp đang mở trên màn hình."],
      pref: ["Nhớ giúp: email viết ngắn thôi", "Đã nhớ. Từ giờ tôi sẽ viết ngắn."],
      reply: ["Trả lời Mia về thứ Sáu", "\"Chào Mia, trước 10 giờ sáng thứ Sáu nhé. Raymond\"", "Viết ngắn, đúng ý bạn."]
    },
    note: "Tin nhắn ở đây là ví dụ. Winston của bạn sẽ làm việc với email, tệp và lịch của chính bạn."
  },

  "deskmate": {
    title: "Deskmate",
    tag: "câu trả lời mẫu",
    label: "Câu hỏi mẫu cho Deskmate",
    rows: ["Trả lời", "Nguồn", "Kiểm tra xung đột", "Hiệu lực"],
    asks: [
      ["Đổi ca", "Tôi đổi ca với đồng nghiệp được không?", "Không. Quản lý cửa hàng phải duyệt trước thì việc đổi ca mới có hiệu lực.", "rostering-and-leave.md, mục 4", "không có", "rostering-and-leave.md có hiệu lực từ ngày 1 tháng 4 năm 2026"],
      ["Khách đổi ý", "Khách mua rồi đổi ý thì có bao nhiêu ngày để trả?", "30 ngày, nếu món hàng chưa mặc, còn nguyên tem mác và có chứng từ mua hàng.", "returns-and-refunds-policy-v2-0.md, mục 2", "bản cũ hơn (returns-and-refunds-policy-v1-4-FINAL.md, ngày 15 tháng 6 năm 2023) ghi 14 ngày; đã dùng bản hiện hành", "returns-and-refunds-policy-v2-0.md có hiệu lực từ ngày 1 tháng 9 năm 2025"],
      ["Tiền đầu ca", "Lúc mở cửa, mỗi quầy để sẵn bao nhiêu tiền?", "$300 cho mỗi quầy thu ngân.", "store-opening-closing.md, phần Opening", "không có", "store-opening-closing.md không ghi ngày hiệu lực, nên tôi không xác nhận được đây có phải bản hiện hành hay không"],
      ["Quỹ hưu trí", "Công ty mình dùng quỹ hưu trí nào?", "Tôi không tìm thấy điều này trong các tài liệu công ty mà tôi có. Bạn hỏi quản lý nhé."]
    ],
    note: "Bot có kèm 8 tài liệu tiếng Anh của cửa hàng giả định này để bạn thử trước. Câu trả lời ở đây đã được dịch."
  },

  "sme-security-starter-kit": {
    title: "Kiểm tra hai phút",
    tag: "4 câu hỏi",
    label: "Bài kiểm tra nhanh cho đội nhỏ",
    step: "Câu {n} trên 4",
    q: [
      "Hôm nay có người nghỉ việc. Bạn kể ra được hết các tài khoản họ còn mở được không?",
      "Một chiếc laptop bị trộm. Mọi người có biết bước đầu tiên phải làm gì không?",
      "Bạn có biết nhà cung cấp nào có thể gây thiệt hại lớn nhất cho mình không?",
      "Tháng này đội của bạn có được nhắc về bảo mật không?"
    ],
    yes: "Có",
    no: "Chưa chắc",
    end: ["Bốn câu này bạn không có khoảng trống nào. Tốt lắm.", "1 khoảng trống. Mẫu này lo phần đó:", "{n} khoảng trống. Các mẫu này lo phần đó:"],
    again: "Kiểm tra lại",
    note: "Bộ này có đủ cả bốn mẫu. Hãy bắt đầu từ khoảng trống bạn lo nhất."
  },

  "sme-security-incident-response-runbook": {
    title: "Chuyện gì vừa xảy ra?",
    tag: "việc làm trước",
    label: "Việc cần làm trước cho năm sự cố thường gặp",
    hour: "Giờ đầu tiên",
    items: [
      ["Link lừa đảo", "Có người nhấp vào link lừa đảo", "Đổi mật khẩu ngay và xác nhận MFA đang bật.", "Kiểm tra hộp thư xem có quy tắc chuyển tiếp hay lần đăng nhập nào lạ không.", "Tiếp theo trong tài liệu: báo cho cả đội."],
      ["Tệp bị khóa", "Mã độc tống tiền đã khóa tệp của bạn", "Ngắt thiết bị khỏi mạng. Đừng tắt máy nếu chưa được hướng dẫn làm vậy.", "Đừng trả tiền chuộc khi chưa hỏi ý kiến pháp lý và công ty bảo hiểm.", "Tiếp theo trong tài liệu: kiểm tra bản sao lưu."],
      ["Mất laptop", "Một chiếc laptop bị mất hoặc bị trộm", "Khóa máy hoặc xóa dữ liệu từ xa nếu được.", "Đổi mật khẩu của các tài khoản đang đăng nhập trên máy đó.", "Tiếp theo trong tài liệu: báo cảnh sát, và ghi lại trong máy có dữ liệu gì."],
      ["Mất tài khoản", "Có người khác vào được tài khoản", "Đặt lại mật khẩu và đăng xuất mọi phiên đang mở.", "Xem nhật ký hoạt động để tìm những thay đổi không phải do bạn làm.", "Tiếp theo trong tài liệu: chắc chắn kẻ xâm nhập không còn đường quay lại."],
      ["Lộ dữ liệu", "Dữ liệu khách hàng có thể đã bị lộ", "Xác định chính xác dữ liệu nào bị lộ và ảnh hưởng đến ai.", "Lưu nhật ký hệ thống lại trước khi bị ghi đè hoặc hết hạn.", "Tiếp theo trong tài liệu: bạn có thể phải báo cho ai."]
    ],
    tip: "Đánh dấu việc bạn đã làm.",
    done: "Tốt. Giờ ghi lại vào nhật ký sự cố.",
    note: "Tài liệu còn có hướng dẫn phân loại mức độ, danh sách liên hệ, nhật ký sự cố và ba biểu mẫu."
  },

  "sme-it-onboarding-offboarding-checklist": {
    title: "Ai mở được cửa nào?",
    tag: "ma trận quyền",
    label: "Mỗi vai trò mở được những cửa nào",
    doors: ["Email", "App công việc", "Hệ thống tài chính", "Quyền quản trị", "Truy cập từ xa", "Dữ liệu khách"],
    state: { yes: "Mở", full: "Toàn quyền", view: "Chỉ xem", some: "Giới hạn", no: "Đóng" },
    roles: ["Nhân viên", "Quản lý", "Tài chính", "Nhà thầu"],
    start: "{role}: {n} trên 6 cửa đang mở.",
    leave: "Ngày làm cuối của Sam",
    leaving: "Hôm nay Sam nghỉ việc. Chạm vào từng cửa đang mở để đóng lại. Còn {n}.",
    done: "Đã đóng hết. Nhật ký xác nhận đã có tên Sam.",
    note: "Đây là các vai trò có sẵn trong mẫu. Bạn đổi lại cho khớp với đội của mình."
  },

  "sme-vendor-risk-assessment-matrix": {
    title: "Chấm một nhà cung cấp",
    tag: "cách chấm thật",
    label: "Chấm điểm một nhà cung cấp theo cách của sổ tính",
    names: ["Độ nhạy của dữ liệu", "Mức quan trọng", "Quyền vào hệ thống", "Ràng buộc pháp lý"],
    means: [
      ["Không chạm vào dữ liệu của bạn", "Chỉ có thông tin công khai hoặc liên hệ cơ bản", "Thông tin nội bộ như báo giá và kế hoạch", "Thông tin cá nhân của khách hàng hoặc nhân viên", "Dữ liệu tài chính, sức khỏe, giấy tờ tùy thân hoặc mật khẩu"],
      ["Không ảnh hưởng gì, dễ xoay cách khác", "Hơi bất tiện trong một hai ngày", "Công việc chậm đi thấy rõ", "Một hoạt động chính dừng lại, xoay cách khác rất tốn", "Cả doanh nghiệp dừng lại trong vài giờ"],
      ["Không vào hệ thống hay cơ sở của bạn", "Chỉ vào được một hệ thống ít rủi ro", "Vào được vài hệ thống công việc", "Vào được nhiều hệ thống hoặc thiết bị", "Có quyền quản trị trên các hệ thống chính"],
      ["Không có dữ liệu mật hay dữ liệu luật quản lý", "Nghĩa vụ nhỏ, ví dụ một danh sách liên hệ cơ bản", "Có nghĩa vụ về dữ liệu cá nhân hoặc bảo mật", "Có quy định đáng kể về quyền riêng tư hoặc tài chính", "Nếu lộ dữ liệu thì bắt buộc phải báo cáo"]
    ],
    tip: "Chạm vào các con số để tự chấm.",
    vendors: ["Kế toán trực tuyến", "Hỗ trợ IT", "Dọn văn phòng"],
    tiers: ["Thấp", "Trung bình", "Cao", "Nghiêm trọng"],
    todo: ["Chỉ cần kiểm tra cơ bản, không cần bảng câu hỏi.", "Gửi bảng câu hỏi và xem lại câu trả lời.", "Gửi bảng câu hỏi và yêu cầu bằng chứng.", "Bảng câu hỏi, bằng chứng và kế hoạch ngừng hợp tác."],
    note: "Sổ tính làm việc này cho tối đa 30 nhà cung cấp, rồi chấm mỗi nơi qua 30 câu hỏi bảo mật."
  },

  "sme-security-awareness-poster-pack": {
    title: "Poster của tháng",
    label: "12 poster, mỗi tháng một poster",
    names: ["Nghĩ trước khi nhấp", "Mỗi tài khoản một mật khẩu", "Chỉ mật khẩu là chưa đủ", "Khóa máy trước khi rời chỗ", "Cập nhật. Khởi động lại. Lặp lại.", "Xác minh trước khi trả tiền", "Nghĩ trước khi dán", "Giữ dữ liệu như giữ tiền mặt", "Wi-Fi an toàn, làm việc an toàn", "Chỉ cắm thứ bạn tin được", "Giữ an toàn chỗ làm việc", "Thấy gì lạ? Hãy lên tiếng"],
    prev: "Poster trước",
    next: "Poster sau",
    note: "12 poster tiếng Anh, in được trên giấy A4 hoặc US Letter và chỉnh sửa được trong PowerPoint."
  },

  "sme-ai-usage-policy-tool-vetting-kit": {
    title: "Đưa vào AI được không?",
    tag: "bảng màu",
    label: "Chọn màu cho từng loại thông tin",
    colours: [["Xanh lá", "Công khai"], ["Vàng", "Nội bộ"], ["Đỏ", "Bảo mật"], ["Không bao giờ", "Cấm hẳn"]],
    items: ["Bảng giá công khai", "Bản nháp một quy trình nội bộ", "Tên và số điện thoại của khách", "Mật khẩu Wi-Fi văn phòng", "Ghi chú cuộc họp không có thông tin cá nhân", "Hợp đồng với nhà cung cấp"],
    tip: "Thông tin này màu gì?",
    rules: ["ai xem cũng được.", "không phải bí mật, nhưng không dành cho người ngoài.", "nếu lộ ra sẽ gây thiệt hại hoặc khó xử.", "thứ mở được tài khoản, hệ thống hoặc tiền bạc. Không đưa vào công cụ AI nào cả."],
    right: "Đúng rồi. {c}: {r}",
    wrong: "Chưa đúng. {c}: {r}",
    next: "Tiếp",
    end: "Đúng {n} trên 6",
    after: "Chính sách có bảng màu đầy đủ, và bạn đổi được các ví dụ cho hợp với doanh nghiệp của mình.",
    again: "Chơi lại",
    note: "Bộ này có 27 quy tắc, 6 câu hỏi cổng cho mọi công cụ mới, và biểu mẫu để triển khai."
  },

  "sme-essential-eight-quick-start-kit": {
    title: "Bạn đang ở mức nào?",
    tag: "Essential Eight",
    label: "Tám biện pháp quyết định mức của bạn như thế nào",
    names: ["Xác thực đa yếu tố", "Sao lưu đều đặn", "Vá lỗi hệ điều hành", "Vá lỗi ứng dụng", "Hạn chế quyền quản trị", "Hạn chế macro Office", "Siết cài đặt ứng dụng", "Kiểm soát ứng dụng"],
    level: "Mức {n}",
    overall: "Tổng thể",
    rule: "Mức tổng thể là mức thấp nhất trong tám.",
    first: "Lấp khoảng trống này trước: {x}.",
    l1: "Mức 1 là nơi ASD gợi ý doanh nghiệp nhỏ nên bắt đầu.",
    l2: "Mức 2 là mức cao nhất trong bộ này.",
    tip: "Chạm vào một dòng để nâng lên.",
    reset: "Làm lại",
    all: "Đưa hết lên Mức 1",
    note: "Sổ tính tính mức của bạn từ 71 mục kiểm tra bằng ngôn ngữ dễ hiểu."
  },

  "math-kingdom": {
    title: "Math Kingdom",
    tag: "trận ngắn",
    label: "Một trận ngắn trong Math Kingdom",
    modes: ["Cộng trừ", "Bảng nhân"],
    tip: "Giải xong thì bắn.",
    fire: "Bắn",
    del: "Xóa",
    hit: "Bắn trúng! Còn {n} phát nữa.",
    miss: "Chưa đúng. {q} = {a}",
    win: "Bạn đã cứu lâu đài!",
    lose: "Rồng vào lâu đài mất rồi.",
    again: "Chơi lại",
    note: "Trò chơi đầy đủ có ba thế giới, rồng trùm và toán đố."
  },

  "kokos-quest": {
    title: "Koko's Quest",
    tag: "3 cánh cửa",
    label: "Ba cánh cửa trong Koko's Quest",
    tiers: ["6 đến 8 tuổi", "8 đến 10 tuổi", "10 đến 12 tuổi"],
    tip: "Trả lời đúng để mở cửa.",
    open: "Cửa mở rồi!",
    wrong: "Chưa đúng. Thử lại nhé.",
    end: "Ba cánh cửa, ba quả chuối. Koko qua rồi!",
    again: "Chơi lại",
    note: "Câu hỏi bằng tiếng Anh. Trò chơi đầy đủ còn có chạy, nhảy và tránh gai nhọn."
  },

  "robot-bit": {
    title: "Robot Bit",
    tag: "màn đầu tiên",
    label: "Màn đầu tiên của Robot Bit",
    tip: "Xếp thẻ để Bit đi lấy hết pin, rồi bấm Chạy.",
    ops: ["Tiến", "Rẽ trái", "Rẽ phải"],
    slot: "Thẻ {n}: {op}. Chạm để bỏ ra.",
    run: "Chạy",
    clear: "Xóa hết",
    empty: "Chạm vào một thẻ bên dưới để thêm trước đã.",
    fall: "Thẻ {n} đưa Bit ra khỏi đường. Sửa rồi chạy lại nhé.",
    left: "Hết thẻ rồi mà vẫn còn pin.",
    win: "Lấy đủ hai viên pin! Bạn dùng {n} thẻ.",
    best: "Không thể ngắn hơn được nữa.",
    shorter: "Thử với {n} thẻ xem?",
    note: "Trò chơi đầy đủ có 24 màn, và có gợi ý cho lúc bí."
  }
};
