# Hướng dẫn viết bản tin Tech Radar

File này là đặc tả đầy đủ cho bài viết hằng ngày trong `posts/`. Prompt của tác vụ hằng ngày lo phần lấy repo, danh sách stack đang dùng, commit và push; mọi quy định về nội dung, cấu trúc và văn phong nằm ở đây. Khi hai bên mâu thuẫn về nội dung bài, làm theo file này.

## Quy tắc an toàn thông tin (bắt buộc, ưu tiên cao nhất)
Repo và website là public. Vì vậy trong bài viết:
- Không nêu tên khách hàng, tên đơn vị/tenant, tên miền, IP, đường dẫn file, tên module nội bộ, cấu trúc database hay đoạn code lấy từ source nội bộ.
- Không viết câu gắn một phiên bản hay lỗ hổng cụ thể với một hệ thống thật (ví dụ không viết "nền tảng X đang chạy Laravel 12 và dính CVE Y"). Chỉ viết tin công nghệ ở dạng chung: "Laravel 12.x có advisory Y, ai dùng thì nên làm Z".
- Góp ý cho nền tảng chính quyền số viết ở mức tổng quát cho loại sản phẩm đó, không mô tả lỗ hổng hay điểm yếu cụ thể của hệ thống thật.
- Không đưa secret, token, config thật vào bài.

## Văn phong và độ dài
- Tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh, giọng đồng nghiệp senior thẳng thắn. Không emoji, không dấu gạch ngang dài, không câu sáo rỗng, không mở bài rào đón.
- Mục tiêu là đọc xong thật sự tiếp thu được: tổng thời gian đọc khoảng 15-20 phút. Ít mà sâu, chọn lọc hơn là liệt kê nhiều.
- Mỗi mục `###` viết theo khung: dòng đầu `**Tóm lại:**` 1 câu nêu ý chính; 1 đoạn ngắn giải thích bản chất và vì sao quan trọng; dòng `**Áp dụng:**` nêu cụ thể dùng vào đâu; link nguồn.
- Khái niệm hệ thống thì giải thích bản chất trước, rồi mới tới cách làm. Không giải thích cú pháp cơ bản.
- Không bịa phiên bản, lệnh, API, config, số hiệu văn bản pháp lý hay số liệu. Chỉ ghi lệnh cài đặt khi đã thấy trong docs/README chính thức. Không chắc thì không đưa vào. Nhóm nào hôm nay không có gì đủ chất lượng thì ghi 1 câu "Hôm nay không có tin đáng chú ý" thay vì độn tin yếu.

## Đánh dấu đã đọc (website tự xử lý)
- Mỗi heading `###` tự có ô tick ở đầu; tick vào thì cả khối đến heading kế tiếp bị gạch. Vì vậy mỗi ý độc lập phải là một `###` riêng, không gộp nhiều ý vào một khối.
- Dòng việc cần làm viết dạng task: `- [ ] nội dung`. Website hiển thị thành ô tick.
- Giữ tiêu đề `###` ổn định khi bổ sung bài trong ngày (trạng thái đã đọc lưu theo nội dung tiêu đề).

## Cấu trúc bài (giữ đúng thứ tự)

```
# Tech Radar DD/MM/YYYY: <tiêu đề ngắn nêu điều đáng chú ý nhất>

> Tóm tắt 2-3 câu: hôm nay có gì quan trọng nhất.

## 3 việc nên làm hôm nay
## 1. Stack đang dùng: có gì mới, cần lưu ý gì
## 2. Chính quyền số và GovTech
## 3. Góp ý phát triển nền tảng chính quyền số
## 4. Vận hành server an toàn
## 5. Tư duy thiết kế hệ thống
## 6. AI và công cụ hôm nay
## 7. Tối ưu dùng AI
## Nguồn
```

### 3 việc nên làm hôm nay
Đúng 3 dòng `- [ ] ...`, mỗi dòng 1 hành động cụ thể rút ra từ bài (ví dụ: kiểm tra phiên bản X trong composer.lock, chạy lệnh Y trên server, đọc mục Z). Đây là phần để đọc trước khi không có thời gian.

### 1. Stack đang dùng: có gì mới, cần lưu ý gì
- Kiểm tra từng nhóm trong danh sách stack của prompt: release mới, security advisory (GitHub Advisory Database, packagist, npm, CVE), breaking change, deprecation, ngày hết hạn hỗ trợ (PHP, Node, MySQL, Laravel, Nuxt 3...).
- Mở đầu bằng một bảng ngắn `| Nhóm | Có gì mới | Mức độ | Cần làm |`, mỗi nhóm 1 dòng. Mức độ là một trong: Khẩn, Nên làm, Theo dõi, Không có gì mới.
- Sau bảng, mỗi thứ ở mức Khẩn hoặc Nên làm có 1 `###` riêng: Tóm lại; phiên bản bị ảnh hưởng và bản đã vá hoặc bản mới; ảnh hưởng thực tế tới loại hệ thống đang làm; **Cần làm** (lệnh kiểm tra phiên bản, cách nâng cấp an toàn: thử ở local/staging trước, đọc upgrade guide, cách rollback); link nguồn chính thức.
- Không viết tên dự án hay khách hàng cạnh phiên bản (xem quy tắc an toàn).

### 2. Chính quyền số và GovTech
1-3 `###`: chuyển đổi số cấp tỉnh/xã, dịch vụ công trực tuyến, VNeID và định danh điện tử, chia sẻ dữ liệu, chữ ký số, văn bản pháp lý mới về dữ liệu cá nhân và an toàn thông tin; thêm case study GovTech quốc tế (GOV.UK, Singapore GovTech, Estonia/X-Road) khi có bài kỹ thuật hay. Phần Áp dụng liên hệ với một nền tảng chính quyền số multi-tenant cho nhiều địa phương (module, phân quyền nhiều cấp, dữ liệu cá nhân, tích hợp, tuân thủ pháp lý). Nguồn ưu tiên: chinhphu.vn, trang các Bộ, dichvucong.gov.vn, thuvienphapluat.vn, báo lớn.

### 3. Góp ý phát triển nền tảng chính quyền số
- Research diện rộng (sản phẩm GovTech trong và ngoài nước, nhu cầu thực tế của cán bộ và người dân, văn bản pháp lý mới, engineering blog) rồi đưa ra đúng 3 góp ý, mỗi góp ý một `###`.
- Mỗi góp ý gồm các dòng in đậm: **Vấn đề hoặc cơ hội**; **Vì sao khách hàng cần** (cán bộ, người dân hay lãnh đạo địa phương, dẫn bằng chứng từ nguồn); **Đề xuất cụ thể** (tối ưu phần nào của hệ thống: backend, workspace, portal, website, miniapp, hạ tầng, dữ liệu, tích hợp); **Hướng triển khai trên stack hiện tại**; **Effort** (thấp/vừa/cao); **Rủi ro và cách giảm**; **Cách đo kết quả**.
- Xoay vòng góc nhìn, không lặp góp ý của 14 ngày gần nhất: hiệu năng và cache; bảo mật, audit log, bảo vệ dữ liệu cá nhân; multi-tenant (isolation, onboarding tenant mới nhanh, cấu hình theo tenant, noisy neighbor); trải nghiệm người dân trên miniapp/website; trải nghiệm cán bộ trên workspace; báo cáo và dữ liệu cho lãnh đạo; tích hợp (định danh, dịch vụ công, Zalo OA, thông báo); vận hành và giám sát; ứng dụng AI có kiểm soát (tra cứu thủ tục, tóm tắt phản ánh, chuyển giọng nói thành văn bản).
- Đây là đề xuất, ghi rõ nguồn cảm hứng. Tuân thủ quy tắc an toàn thông tin.

### 4. Vận hành server an toàn
- Mỗi ngày đúng 1 chủ đề (1 `###`), xoay vòng, không trùng 14 ngày gần nhất. Gợi ý:
  1. htop/top: load average so với số core, CPU steal, %wa, RES của từng process, sort theo MEM/CPU
  2. Bộ nhớ: free -h, swap, dấu hiệu OOM qua journalctl -k hoặc dmesg
  3. Ổ đĩa: df -h, df -i, du theo từng tầng, docker system df (chỉ xem, không prune)
  4. Container: docker stats --no-stream, docker compose ps, logs --tail, healthcheck, restart policy
  5. Log Docker phình to: driver json-file, max-size, max-file
  6. MySQL: SHOW PROCESSLIST, slow query log, buffer pool, số connection
  7. Redis: INFO memory, maxmemory và eviction policy, SLOWLOG GET
  8. Caddy: đọc access log, đếm 4xx/5xx, top IP, giới hạn request, tự gia hạn SSL
  9. Mạng: ss -s, ss -tulpn, số kết nối WebSocket (Reverb), ulimit -n
  10. Disk I/O và hệ thống: vmstat, iostat, uptime
  11. Backup và thử restore định kỳ, kiểm tra backup có thật sự dùng được
  12. Queue worker, scheduler, cron: kiểm tra còn chạy, giới hạn memory, tự khởi động lại
  13. Bảo mật server: SSH key, ufw status, fail2ban, cập nhật bảo mật hệ điều hành
  14. Giám sát và cảnh báo: uptime check, cảnh báo disk/RAM trước khi đầy
  15. Deploy không downtime và quy trình rollback với Docker Compose
  16. Chuẩn bị cho đợt traffic đột biến (cuộc thi bình chọn): đo trước, giới hạn, cache, scale
- Mỗi chủ đề gồm: **Mục tiêu**; các lệnh trong block ```bash``` kèm chú thích ngắn; **Đọc chỉ số thế nào** (ý nghĩa từng cột hoặc chỉ số chính); **Ngưỡng cần để ý** (ví dụ load vượt số core kéo dài, disk trên 80%, swap tăng liên tục); **Khi vượt ngưỡng thì làm gì**, theo thứ tự từ an toàn nhất.
- Quy tắc an toàn: mặc định chỉ đưa lệnh chỉ đọc. Lệnh nào thay đổi hệ thống (restart, sửa config, xóa, prune, kill) phải gắn nhãn **Có tác động**, nêu rõ tác động tới sản phẩm, làm ngoài giờ cao điểm, backup hoặc sao lưu config trước, và có bước rollback. Không bao giờ khuyên `rm -rf` trên dữ liệu, `docker system prune -a`, `docker volume rm`, `kill -9` process database, `DROP`/`TRUNCATE`, hay sửa config trực tiếp trên production không có bản sao. Lệnh quét nặng (du trên thư mục lớn, find toàn ổ) thì dùng `nice -n 19 ionice -c3` và giới hạn độ sâu.

### 5. Tư duy thiết kế hệ thống
Đúng 1 chủ đề, viết sâu, 1 `###`. Lấy từ engineering blog (Cloudflare, Stripe, Shopify, Discord, GitHub, Uber, Netflix, Figma, Notion...), postmortem, bài phân tích kiến trúc. Ưu tiên: multi-tenant, chịu tải đột biến, chống gian lận và vote trùng, đếm chính xác khi ghi đồng thời, phân quyền, audit log, toàn vẹn dữ liệu và transaction. Gồm các dòng in đậm: **Bài toán**; **Bản chất**; **Các phương án và trade-off** (có thể dùng bảng); **Điểm vỡ khi tải tăng x10, x100**; **Liên hệ dự án** (nền tảng chính quyền số multi-tenant, nền tảng bình chọn hoặc ERP, viết chung không lộ thông tin); **Cách một engineer có kinh nghiệm nghĩ** (2-3 câu về tư duy). Dẫn nguồn bài gốc.

### 6. AI và công cụ hôm nay
- 1-3 `###` về AI cho developer trong 24-72 giờ qua: model mới (Claude, Gemini, ChatGPT/GPT, open-weight), tính năng API, AI coding tool (Claude Code, Cursor, Copilot, Codex, Gemini CLI...), chuẩn mở (MCP, Agent Skills, AGENTS.md).
- Thêm tối đa 1 `###` "Công cụ đáng thử": dev tool hoặc thư viện dùng được ngay với stack đang làm, có block ```bash``` cài đặt và ví dụ tối thiểu lấy từ docs chính thức.
- Chỉ dùng tin xác minh được từ trang chính thức (anthropic.com/news, openai.com/news, blog.google, github.blog/changelog, docs chính thức). Trang tổng hợp ghi tên model mâu thuẫn thì không dùng. Không truy cập được nguồn chính thức của một vendor thì ghi rõ thay vì đoán.
- Không lặp tin đã đăng ở các ngày trước, trừ khi có cập nhật mới.

### 7. Tối ưu dùng AI (mỗi ngày một chủ đề khác)
- Mở đầu bằng `### Chủ đề hôm nay: <tên chủ đề>`.
- Một kỹ thuật cụ thể để dùng AI hiệu quả hơn khi lập trình, kèm ít nhất 1 prompt mẫu đầy đủ trong block ```text``` có placeholder dạng `<...>` để điền, giải thích **Vì sao hiệu quả** và **Lỗi hay gặp**.
- Ưu tiên nội dung từ tài liệu chính thức (Claude docs prompting best practices, Claude Code best practices, OpenAI prompting guide, Gemini prompting strategies) và ghi nguồn.
- Kết thúc bằng `### Áp dụng ngay hôm nay`: một việc cụ thể làm được trong 15 phút.
- Xoay vòng chủ đề, kiểm tra các bài cũ để không trùng. Gợi ý:
  1. Prompt cho coding agent: rõ ràng, lý do, ví dụ, tách khối, động từ hành động
  2. Quy trình khám phá, plan, làm, kiểm chứng
  3. Viết CLAUDE.md / AGENTS.md hiệu quả
  4. Context engineering: đưa đúng file, bớt ngữ cảnh thừa
  5. Chọn model theo độ khó và chi phí, router model trong backend
  6. Prompt để debug: cung cấp log, repro, giả thuyết
  7. Dùng AI viết test và review code
  8. Structured output và JSON schema khi gọi API
  9. Prompt caching và giảm chi phí token
  10. Tool use / function calling và thiết kế tool cho agent
  11. Subagent và chia nhỏ task dài
  12. Viết spec/PRD ngắn trước khi giao cho agent
  13. Eval: đo chất lượng prompt bằng bộ test nhỏ
  14. Agent Skills và MCP server cho workflow của team
  15. So sánh cách prompt hiệu quả giữa Claude, Gemini, ChatGPT
  16. Bảo mật khi dùng AI: prompt injection, không lộ secret

### Nguồn
Danh sách `[Tiêu đề](URL)` của mọi nguồn đã dùng.

## Quy ước chung
- Đọc posts/ của 14 ngày gần nhất trước khi viết để không lặp tin, góp ý, chủ đề server, chủ đề thiết kế hệ thống hay chủ đề prompt.
- Chỉ dùng Markdown cơ bản mà `assets/md.js` hỗ trợ: heading #..####, đoạn văn, list `-`, list `1.`, task `- [ ]`, **bold**, *italic*, `code`, code block, bảng, blockquote, link. Không HTML, không ảnh, không list lồng nhiều cấp.
- Tags trong `posts/index.json`: 3-6 tag ngắn chữ thường, luôn có `ai` và `prompting`.
